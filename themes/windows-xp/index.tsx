"use client";

import type { ThemeProps } from "@/themes/types";
import { getTheme } from "@/themes/registry";
import ThemePlaceholder from "@/themes/_shared/theme-placeholder";

/**
 * Tema Windows XP: boot screen, desktop, window bisa digeser, Start menu.
 * Masih placeholder, dibangun di tahap berikutnya.
 */
const WindowsXpTheme = ({ data }: ThemeProps) => {
  return <ThemePlaceholder theme={getTheme("windows-xp")} data={data} />;
};

export default WindowsXpTheme;
