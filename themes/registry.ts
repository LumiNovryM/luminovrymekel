import type { ThemeMeta } from "./types";

/**
 * Daftar tema. Urutan di sini = urutan di character select & switcher.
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
    id: "sasuke",
    name: "Sasuke",
    tagline: "Malam di Konoha, mata Sharingan, dan kawanan gagak.",
    description: "Scroll panjang yang sinematik. Gagak membuka halaman, chidori menyala di tombol utama.",
    status: "ready",
    controls: "Scroll & klik",
    switcher: "bottom-right",
    preview: { background: "#07051a", foreground: "#f4f1ff", accent: "#a058e0" },
  },
  {
    id: "windows-xp",
    name: "Windows XP",
    tagline: "Nyalakan PC tahun 2003. Semua isi portfolio ada di desktop.",
    description: "Boot screen, ikon desktop, jendela yang bisa digeser, Start menu, dan taskbar.",
    status: "ready",
    controls: "Double-click & drag",
    switcher: "none",
    preview: { background: "#245edb", foreground: "#ffffff", accent: "#3a9a2f" },
  },
  {
    id: "terminal",
    name: "Terminal",
    tagline: "Monitor fosfor hijau tahun 80-an. Ketik help, sisanya terserah lu.",
    description: "Monitor CRT fosfor hijau: command, history, tab completion, dan command tersembunyi.",
    status: "ready",
    controls: "Keyboard",
    switcher: "none",
    preview: { background: "#031309", foreground: "#8dffaa", accent: "#c6ffcf" },
  },
  {
    id: "dune",
    name: "Dune",
    tagline: "Saint Laurent. Dingin, tajam, dan sunyi di bawah matahari.",
    description: "Editorial gelap: tipografi tipis, art engraving biru, gerak pelan.",
    status: "ready",
    controls: "Scroll",
    switcher: "bottom-right",
    preview: { background: "#06052a", foreground: "#ececf6", accent: "#2a22ff" },
  },
  {
    id: "multiverse",
    name: "Multiverse",
    tagline: "Neon magenta dan cyan ala Spider-Verse, tetap tajam dan rapi.",
    description: "Editorial gelap dengan portal neon, halftone, dan cetak meleset magenta-cyan.",
    status: "ready",
    controls: "Scroll",
    switcher: "bottom-right",
    preview: { background: "#07040f", foreground: "#f4f0ff", accent: "#ff2bd6" },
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

export function themeHref(id: ThemeId) {
  return `/portfolio/${id}`;
}

export const SIMPLE_VIEW_HREF = "/simple";

/** Kembali ke character select tanpa memutar intro lagi */
export const SELECT_HREF = "/?select";
