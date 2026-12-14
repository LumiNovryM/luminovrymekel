import { isThemeId, type ThemeId } from "@/themes/registry";

const STORAGE_KEY = "portfolio:last-theme";

/** Ambil tema terakhir yang dipilih pengunjung. Null kalau belum pernah / SSR. */
export function readLastTheme(): ThemeId | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isThemeId(value) ? value : null;
  } catch {
    // localStorage bisa diblokir (mode private / setting browser)
    return null;
  }
}

export function saveLastTheme(id: ThemeId) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // abaikan, pilihan tema cuma tidak diingat
  }
}

export function clearLastTheme() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // abaikan
  }
}
