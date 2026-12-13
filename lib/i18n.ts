/** Interface languages. Arabic is the default; English is chosen with the language switch and kept in a cookie. */
export type Lang = 'ar' | 'en';
export const LANGS: readonly Lang[] = ['ar', 'en'];
export const LANG_COOKIE = 'lang';

export const isLang = (x: unknown): x is Lang => x === 'ar' || x === 'en';
export const asLang = (x: unknown): Lang => (x === 'en' ? 'en' : 'ar');
export const dirOf = (l: Lang): 'rtl' | 'ltr' => (l === 'en' ? 'ltr' : 'rtl');

/** Picks the Arabic or English version of a value. */
export const tr = (l: unknown) => <T,>(ar: T, en: T): T => (l === 'en' ? en : ar);
