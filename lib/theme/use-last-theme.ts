"use client";

import { useSyncExternalStore } from "react";
import type { ThemeId } from "@/themes/registry";
import { readLastTheme } from "./storage";

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

/**
 * Tema terakhir dari localStorage, aman untuk SSR
 * (server selalu dapat null, client baca setelah hydrate).
 */
export function useLastTheme(): ThemeId | null {
  return useSyncExternalStore(subscribe, readLastTheme, () => null);
}
