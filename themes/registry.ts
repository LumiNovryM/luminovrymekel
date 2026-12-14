import type { ThemeMeta } from "./types";

/**
 * Daftar tema. Urutan di sini = urutan di character select & switcher.
 *
 * Cara nambah tema baru:
 * 1. Bikin folder themes/<id>/ dengan index.tsx (default export komponen tema).
 * 2. Tambah metadata di THEMES bawah ini.
 * 3. Tambah loader di themes/theme-renderer.tsx.
 * TypeScript akan error kalau langkah 2 dan 3 tidak sinkron.
 */
export const THEMES = [
  {
    id: "sasuke",
    name: "Sasuke",
    tagline: "Sharingan, chidori, dan transisi gagak.",
    description: "Tema anime gelap dengan aksen ungu dan efek Sharingan.",
    status: "ready",
    preview: { background: "#05050d", foreground: "#ffffff", accent: "#a058e0" },
  },
  {
    id: "windows-xp",
    name: "Windows XP",
    tagline: "Boot screen, desktop, dan window yang bisa digeser.",
    description: "Portfolio sebagai desktop klasik lengkap dengan Start menu.",
    status: "wip",
    preview: { background: "#245edb", foreground: "#ffffff", accent: "#3c9a2e" },
  },
  {
    id: "terminal",
    name: "Terminal",
    tagline: "Ketik help, about, projects, contact.",
    description: "Jelajahi portfolio lewat command line.",
    status: "wip",
    preview: { background: "#0c0c0c", foreground: "#d4d4d4", accent: "#39ff14" },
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
