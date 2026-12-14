"use client";

import type { ThemeProps } from "@/themes/types";
import { getTheme } from "@/themes/registry";
import ThemePlaceholder from "@/themes/_shared/theme-placeholder";

/**
 * Tema Terminal: navigasi pakai command (help, about, projects, contact).
 * Masih placeholder, dibangun di tahap berikutnya.
 */
const TerminalTheme = ({ data }: ThemeProps) => {
  return <ThemePlaceholder theme={getTheme("terminal")} data={data} />;
};

export default TerminalTheme;
