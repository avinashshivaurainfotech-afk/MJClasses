import { business } from './config/site.js';

export const whatsappLink = (message) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

/** Open WhatsApp in a new tab, or in this one if the browser blocks the tab. */
export function openWhatsApp(message) {
  const url = whatsappLink(message);
  const opened = window.open(url, '_blank');
  if (opened) opened.opener = null;
  else window.location.href = url;
}

export const SANSKAR_MESSAGE =
  'Hello MJ Classes, I would like to know more about Sanskar Classes for my child. Please share the age group, days, timings and fees.';

// script.js runs as a classic script, so it reaches the link helper through this.
window.mjWhatsappLink = whatsappLink;
