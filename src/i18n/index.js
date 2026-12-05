import { fi } from './fi.js';
import { sv } from './sv.js';
import { en } from './en.js';

export const locales = ['fi', 'sv', 'en'];
export const defaultLocale = 'fi';

const dictionaries = { fi, sv, en };

export function useTranslations(lang) {
  return dictionaries[lang] ?? dictionaries[defaultLocale];
}

/** Interpolates {placeholders} in a string with values from `vars`. */
export function t(str, vars = {}) {
  if (typeof str !== 'string') return str;
  return str.replace(/\{(\w+)\}/g, (_, key) => (key in vars ? String(vars[key]) : `{${key}}`));
}

/** Builds the URL prefix for a locale: '' for fi (default), '/sv', '/en'. */
export function localePrefix(lang) {
  return lang === defaultLocale ? '' : `/${lang}`;
}

/** Builds a path for a given locale, e.g. localePath('sv', '/turku') -> '/sv/turku' */
export function localePath(lang, path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const prefix = localePrefix(lang);
  // No trailing slash on locale homes (/sv, /en): matches trailingSlash:
  // 'never' in astro.config.mjs, so links and canonicals never hit a redirect.
  if (clean === '/') return prefix === '' ? '/' : prefix;
  return `${prefix}${clean}`;
}
