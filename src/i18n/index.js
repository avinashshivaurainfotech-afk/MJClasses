// English is the source language: every lookup key is the English text itself.
// Marathi lives in mr.js, which is only downloaded when someone chooses it.
import { useSyncExternalStore } from 'react';
import { readSaved, save } from '../lib/store.js';

const STORAGE_KEY = 'mjclasses-lang';

let lang = 'en';
let dictionary = null;
const listeners = new Set();

const normalize = (text) =>
  text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();

export const getLang = () => lang;

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Called once in App.jsx, which re-renders every page when the language changes. */
export function useLang() {
  return useSyncExternalStore(subscribe, getLang);
}

export function formatNumber(value, options) {
  return new Intl.NumberFormat(lang === 'mr' ? 'mr-IN-u-nu-deva' : 'en-IN', options).format(value);
}

/** Translate `text`, then fill in {placeholders} from `values`. */
export function t(text, values = {}) {
  const translated = lang === 'mr' ? dictionary?.get(normalize(text)) : text;
  if (import.meta.env.DEV && translated === undefined) console.warn('No Marathi in src/i18n/mr.js for:', text);
  return (translated ?? text).replace(/\{(\w+)\}/g, (match, key) => {
    const value = values[key];
    return typeof value === 'number' ? formatNumber(value) : (value ?? match);
  });
}

export async function setLang(next) {
  if (next === 'mr' && !dictionary) {
    const { default: entries } = await import('./mr.js');
    dictionary = new Map(Object.entries(entries).map(([key, value]) => [normalize(key), value]));
  }
  lang = next;
  save(STORAGE_KEY, next);
  document.documentElement.lang = next;
  listeners.forEach((listener) => listener());
}

/** Restore the saved language before the first render, so Marathi never flashes English. */
export async function initLang() {
  if (readSaved(STORAGE_KEY) !== 'mr') return;
  try {
    await setLang('mr');
  } catch {
    // The Marathi file could not be downloaded; the site still opens in English.
  }
}
