// English is the source language: every lookup key is the English text itself.
// Marathi lives in mr.js, which is only downloaded when someone chooses it.
import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'mjclasses-lang';
const ATTRIBUTES = ['aria-label', 'title', 'placeholder', 'alt', 'href'];
const SKIP = '[data-i18n-skip], script, style';

let lang = 'en';
let dictionary = null;
const listeners = new Set();

const normalize = (text) =>
  text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();

export const getLang = () => lang;

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useLang() {
  return useSyncExternalStore(subscribe, getLang);
}

/** Translate `text`, then fill in {placeholders} from `values`. */
export function t(text, values = {}) {
  const result = (lang === 'mr' && dictionary?.get(normalize(text))) || text;
  return result.replace(/\{(\w+)\}/g, (match, key) => {
    const value = values[key];
    return typeof value === 'number' ? formatNumber(value) : (value ?? match);
  });
}

export function formatNumber(value) {
  return new Intl.NumberFormat(lang === 'mr' ? 'mr-IN-u-nu-deva' : 'en-IN').format(value);
}

function applyDocumentLanguage() {
  document.documentElement.lang = lang;
  document.title = t('MJ Classes | Learn Today, Lead Tomorrow');
  document.querySelectorAll('[data-set-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
  });
}

export async function setLang(next) {
  if (next === 'mr' && !dictionary) {
    const { default: entries } = await import('./mr.js');
    dictionary = new Map(Object.entries(entries).map(([key, value]) => [normalize(key), value]));
  }
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // The choice still applies to this visit.
  }
  applyDocumentLanguage();
  listeners.forEach((listener) => listener());
}

/** Restore the saved language before the first render, so Marathi never flashes English. */
export async function initLang() {
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'mr') await setLang('mr');
  } catch {
    lang = 'en';
  }
}

// Page markup (site.html) and script.js write plain English into the DOM. The
// translator swaps those strings in place and remembers the originals.
const textRecords = new WeakMap();
const attributeRecords = new WeakMap();

function translateString(source) {
  const [, before, body, after] = source.match(/^(\s*)([\s\S]*?)(\s*[↗→↓]?\s*)$/);
  return body ? before + t(body) + after : source;
}

function translateHref(source) {
  if (!source.startsWith('https://wa.me/') || !source.includes('?text=')) return source;
  const [base, text] = source.split('?text=');
  return `${base}?text=${encodeURIComponent(t(decodeURIComponent(text)))}`;
}

function translateTextNode(node) {
  if (!node.nodeValue.trim() || node.parentElement?.closest(SKIP)) return;
  const record = textRecords.get(node);
  const source = record?.output === node.nodeValue ? record.source : node.nodeValue;
  const output = translateString(source);
  textRecords.set(node, { source, output });
  if (output !== node.nodeValue) node.nodeValue = output;
}

function translateAttributes(element) {
  if (element.closest(SKIP)) return;
  const records = attributeRecords.get(element) ?? {};
  ATTRIBUTES.forEach((name) => {
    const current = element.getAttribute(name);
    if (!current) return;
    const source = records[name]?.output === current ? records[name].source : current;
    const output = name === 'href' ? translateHref(source) : translateString(source);
    records[name] = { source, output };
    if (output !== current) element.setAttribute(name, output);
  });
  attributeRecords.set(element, records);
}

function translateTree(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    translateTextNode(node);
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  translateAttributes(node);
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  while (walker.nextNode()) {
    if (walker.currentNode.nodeType === Node.TEXT_NODE) translateTextNode(walker.currentNode);
    else translateAttributes(walker.currentNode);
  }
}

/** Keep everything under `root` in the current language, including content added later. */
export function startDomTranslation(root) {
  applyDocumentLanguage();
  translateTree(root);
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') mutation.addedNodes.forEach(translateTree);
      else if (mutation.type === 'characterData') translateTextNode(mutation.target);
      else translateAttributes(mutation.target);
    });
  });
  observer.observe(root, {
    childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES,
  });
  const onClick = (event) => {
    const button = event.target.closest('[data-set-lang]');
    if (button && button.dataset.setLang !== lang) setLang(button.dataset.setLang);
  };
  root.addEventListener('click', onClick);
  const unsubscribe = subscribe(() => translateTree(root));
  return () => {
    observer.disconnect();
    unsubscribe();
    root.removeEventListener('click', onClick);
  };
}

// script.js runs as a classic script, so it reaches translations through this.
window.mjI18n = { t, subscribe };
