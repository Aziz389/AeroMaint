import { signal } from '@angular/core';
import { TextKey, TEXTS } from './texts';

export type Language = 'fr' | 'en';

const LANGUAGE_KEY = 'aeromaint.language';

/** Current language, French by default. It is a signal: every text on screen updates when it changes. */
export const language = signal<Language>(localStorage.getItem(LANGUAGE_KEY) === 'en' ? 'en' : 'fr');
document.documentElement.lang = language();

export function setLanguage(value: Language): void {
  localStorage.setItem(LANGUAGE_KEY, value);
  document.documentElement.lang = value; // tells the browser and screen readers the page language
  language.set(value);
}

/** Text for a key in the current language, with its {values} filled in. */
export function translate(key: TextKey, values: Record<string, string | number> = {}): string {
  let text: string = TEXTS[key][language()];
  for (const [name, value] of Object.entries(values)) {
    text = text.replace(`{${name}}`, String(value));
  }
  return text;
}

/** Text for a backend code: IN_PROGRESS -> "En cours". An unknown code is shown as plain words. */
export function translateCode(code: string): string {
  const key = `code.${code}`;
  if (key in TEXTS) return translate(key as TextKey);
  const text = code.replaceAll('_', ' ').toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}
