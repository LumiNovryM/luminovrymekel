"use client";

import dynamic from "next/dynamic";
import type { Portfolio } from "@/content/types";
import type { ThemeComponent } from "./types";
import type { ThemeId } from "./registry";

/**
 * Loader per tema. next/dynamic di Client Component memecah kode tiap tema
 * ke chunk sendiri, jadi pengunjung tema Terminal tidak ikut mengunduh
 * kode/aset Sasuke (dan sebaliknya). Tema tetap di-SSR.
 *
 * Nambah tema baru = tambah satu baris di sini + metadata di registry.ts.
 */
const THEME_LOADERS: Record<ThemeId, ThemeComponent> = {
  sasuke: dynamic(() => import("./sasuke")),
  "windows-xp": dynamic(() => import("./windows-xp")),
  terminal: dynamic(() => import("./terminal")),
  dune: dynamic(() => import("./dune")),
  multiverse: dynamic(() => import("./multiverse")),
};

const ThemeRenderer = ({ themeId, data }: { themeId: ThemeId; data: Portfolio }) => {
  const Theme = THEME_LOADERS[themeId];
  return <Theme data={data} />;
};

export default ThemeRenderer;
