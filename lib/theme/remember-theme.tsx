"use client";

import { useEffect } from "react";
import type { ThemeId } from "@/themes/registry";
import { saveLastTheme } from "./storage";

/**
 * Simpan tema yang sedang dibuka sebagai "pilihan terakhir".
 * Ditaruh di halaman tema, jadi link langsung (mis. /portfolio/terminal)
 * juga ikut diingat.
 */
const RememberTheme = ({ themeId }: { themeId: ThemeId }) => {
  useEffect(() => {
    saveLastTheme(themeId);
  }, [themeId]);

  return null;
};

export default RememberTheme;
