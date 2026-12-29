import { TEXTS } from './texts.js';

export const LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'pl', name: 'Polski' },
  { id: 'uk', name: 'Українська' },
  { id: 'ru', name: 'Русский' }
];

let language = 'en';
let plurals = new Intl.PluralRules('en');

export function getLanguage() {
  return language;
}

export function setLanguage(id) {
  language = TEXTS[id] ? id : 'en';
  plurals = new Intl.PluralRules(language);
  document.documentElement.lang = language;
}

// The main process puts the language into the page address: the saved one, or the one Windows uses
export function getStartLanguage() {
  const fromAddress = new URLSearchParams(location.search).get('lang');
  const wanted = fromAddress ? [fromAddress] : navigator.languages.map((l) => l.slice(0, 2));
  return wanted.find((id) => TEXTS[id]) || 'en';
}

// t('streak', { n: 3 }) → "3 days". A text with plural forms is an object and is chosen by n
export function t(key, vars = {}) {
  let text = TEXTS[language][key] ?? TEXTS.en[key] ?? key;
  if (typeof text === 'object') text = text[plurals.select(vars.n)] ?? text.other;
  return text.replace(/\{(\w+)\}/g, (_, name) => String(vars[name]));
}

// Fill in everything written in index.html
export function applyTexts() {
  document.title = t('appTitle');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-tooltip]').forEach((el) => {
    el.dataset.tooltip = t(el.dataset.i18nTooltip);
    el.setAttribute('aria-label', el.dataset.tooltip);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
    el.setAttribute('aria-label', el.title);
  });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nLabel)); });
}
