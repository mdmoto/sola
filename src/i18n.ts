import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import zh from "./locales/zh";
import en from "./locales/en";
import th from "./locales/th";
import ja from "./locales/ja";

const SUPPORTED_LANGS = ["th", "en", "zh"] as const;
type SupportedLang = (typeof SUPPORTED_LANGS)[number];

export const LANG_STORAGE_KEY = "colasola_lang_v2";

function normalizeLang(raw: string | null | undefined): SupportedLang | null {
  if (!raw) return null;
  const lower = raw.toLowerCase();
  const base = lower.split("-")[0] ?? lower;
  return (SUPPORTED_LANGS as readonly string[]).includes(base) ? (base as SupportedLang) : null;
}

/**
 * Default strictly to Thai ("th") for first-time visitors on Thailand People's Solar campaign,
 * while respecting explicit user selection saved via the top-right 3-language switcher.
 */
function getInitialLanguage(): SupportedLang {
  try {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const urlLang = normalizeLang(params.get("lang"));
      if (urlLang) return urlLang;
    }
    const saved = normalizeLang(localStorage.getItem(LANG_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // ignore storage errors
  }

  return "th";
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      th,
      en,
      zh,
      ja
    },
    lng: getInitialLanguage(),
    fallbackLng: 'th',
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;
