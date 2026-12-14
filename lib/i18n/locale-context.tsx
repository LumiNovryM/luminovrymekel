"use client";

import { createContext, useContext, useEffect } from "react";
import { DEFAULT_LOCALE, saveLocale, type Locale } from "./locale";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/**
 * Bahasa halaman yang sedang dibuka. Dipasang di halaman tema dan
 * versi simpel; komponen di dalamnya cukup panggil useLocale().
 * Sekalian mengingat bahasa ini dan menyetel <html lang>.
 */
export const LocaleProvider = ({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) => {
  useEffect(() => {
    saveLocale(locale);
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
};

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/**
 * Ambil teks UI sesuai bahasa aktif dari kamus { en: {...}, id: {...} }.
 * Tiap tema punya kamusnya sendiri di copy.ts.
 */
export function useCopy<T>(dictionary: Record<Locale, T>): T {
  return dictionary[useContext(LocaleContext)];
}
