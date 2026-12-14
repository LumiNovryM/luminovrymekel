/**
 * Bahasa situs. Inggris di URL tanpa awalan (/portfolio/dune),
 * Indonesia di bawah /id (/id/portfolio/dune), jadi tiap bahasa
 * tetap dirender statis dan link-nya bisa dibagikan.
 */

export const LOCALES = ["en", "id"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
};

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (LOCALES as readonly string[]).includes(value)
  );
}

/** Awalan path untuk bahasa ini: "" untuk Inggris, "/id" untuk Indonesia. */
export function localePrefix(locale: Locale) {
  return locale === DEFAULT_LOCALE ? "" : `/${locale}`;
}

/** Bahasa lawan, untuk tombol ganti bahasa. */
export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "id" : "en";
}

const STORAGE_KEY = "portfolio:locale";

/** Bahasa yang terakhir dipilih pengunjung. Null kalau belum pernah / SSR. */
export function readSavedLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function saveLocale(locale: Locale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // localStorage diblokir: pilihan bahasa cuma tidak diingat
  }
}
