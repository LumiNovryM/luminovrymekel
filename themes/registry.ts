import { localePrefix, type Locale } from "@/lib/i18n/locale";
import type { ThemeMeta } from "./types";

/**
 * Daftar tema. Urutan di sini = urutan di character select, switcher, intro,
 * Start menu XP, command Terminal, dan sitemap: Dune 01, Multiverse 02,
 * Terminal 03, Windows XP 04, Sasuke 05. Character select selalu mulai
 * dengan sorotan di tema nomor 1.
 *
 * Cara nambah tema baru:
 * 1. Bikin folder themes/<id>/ dengan index.tsx (default export komponen tema).
 * 2. Tambah metadata di THEMES bawah ini.
 * 3. Tambah loader di themes/theme-renderer.tsx.
 * 4. Tambah ilustrasi preview di components/select/theme-portrait.tsx.
 * TypeScript akan error kalau langkah 2, 3, dan 4 tidak sinkron.
 */
export const THEMES = [
  {
    id: "dune",
    name: "Dune",
    tagline: {
      en: "Saint Laurent. Cold, sharp and silent under the sun.",
      id: "Saint Laurent. Dingin, tajam, dan sunyi di bawah matahari.",
    },
    description: {
      en: "Dark editorial: thin type, blue engraved art, slow motion.",
      id: "Editorial gelap: tipografi tipis, art engraving biru, gerak pelan.",
    },
    status: "ready",
    controls: { en: "Scroll", id: "Scroll" },
    switcher: "bottom-right",
    preview: {
      background: "#06052a",
      foreground: "#ececf6",
      accent: "#2a22ff",
    },
  },
  {
    id: "multiverse",
    name: "Multiverse",
    tagline: {
      en: "Spider-Verse style magenta and cyan neon, still sharp and clean.",
      id: "Neon magenta dan cyan ala Spider-Verse, tetap tajam dan rapi.",
    },
    description: {
      en: "Dark editorial with a neon portal, halftone and magenta-cyan misprints.",
      id: "Editorial gelap dengan portal neon, halftone, dan cetak meleset magenta-cyan.",
    },
    status: "ready",
    controls: { en: "Scroll", id: "Scroll" },
    switcher: "bottom-right",
    preview: {
      background: "#07040f",
      foreground: "#f4f0ff",
      accent: "#ff2bd6",
    },
  },
  {
    id: "terminal",
    name: "Terminal",
    tagline: {
      en: "A green phosphor monitor from the 80s. Type help, the rest is up to you.",
      id: "Monitor fosfor hijau tahun 80-an. Ketik help, sisanya terserah kamu.",
    },
    description: {
      en: "Green phosphor CRT: commands, history, tab completion and hidden commands.",
      id: "Monitor CRT fosfor hijau: command, history, tab completion, dan command tersembunyi.",
    },
    status: "ready",
    controls: { en: "Keyboard", id: "Keyboard" },
    switcher: "none",
    crawlSummary: true,
    preview: {
      background: "#031309",
      foreground: "#8dffaa",
      accent: "#c6ffcf",
    },
  },
  {
    id: "windows-xp",
    name: "Windows XP",
    tagline: {
      en: "Boot up a PC from 2003. The whole portfolio lives on the desktop.",
      id: "Nyalakan PC tahun 2003. Semua isi portfolio ada di desktop.",
    },
    description: {
      en: "Boot screen, desktop icons, draggable windows, Start menu and taskbar.",
      id: "Boot screen, ikon desktop, jendela yang bisa digeser, Start menu, dan taskbar.",
    },
    status: "ready",
    controls: { en: "Double-click & drag", id: "Double-click & geser" },
    switcher: "none",
    crawlSummary: true,
    preview: {
      background: "#245edb",
      foreground: "#ffffff",
      accent: "#3a9a2f",
    },
  },
  {
    id: "sasuke",
    name: "Sasuke",
    tagline: {
      en: "Night over Konoha, a Sharingan eye and a murder of crows.",
      id: "Malam di Konoha, mata Sharingan, dan kawanan gagak.",
    },
    description: {
      en: "A long cinematic scroll. Crows open the page, chidori sparks on the main button.",
      id: "Scroll panjang yang sinematik. Gagak membuka halaman, chidori menyala di tombol utama.",
    },
    status: "ready",
    controls: { en: "Scroll & click", id: "Scroll & klik" },
    switcher: "bottom-right",
    preview: {
      background: "#07051a",
      foreground: "#f4f1ff",
      accent: "#a058e0",
    },
  },
] as const satisfies readonly ThemeMeta[];

export type ThemeId = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME_ID: ThemeId = "sasuke";

export const THEME_IDS = THEMES.map((theme) => theme.id) as ThemeId[];

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as string[]).includes(value);
}

export function getTheme(id: ThemeId): ThemeMeta {
  const theme = THEMES.find((item) => item.id === id);
  if (!theme) throw new Error(`Unknown theme: ${id}`);
  return theme;
}

export function themeHref(id: ThemeId, locale: Locale) {
  return `${localePrefix(locale)}/portfolio/${id}`;
}

/** Versi simpel untuk recruiter. */
export function simpleHref(locale: Locale) {
  return `${localePrefix(locale)}/simple`;
}

/** Kembali ke character select tanpa memutar intro lagi, bahasanya ikut. */
export function selectHref(locale: Locale) {
  return `/?select&lang=${locale}`;
}
