import type { ComponentType } from "react";
import type { Portfolio } from "@/content/types";

/** Props yang diterima SETIAP tema. Tema tidak boleh import data sendiri. */
export type ThemeProps = {
  data: Portfolio;
};

/** Komponen default export dari themes/<id>/index.tsx */
export type ThemeComponent = ComponentType<ThemeProps>;

/**
 * Metadata tema. Ringan dan aman dipakai di client (picker, switcher)
 * karena TIDAK mengimpor kode tema sama sekali.
 */
export type ThemeMeta = {
  id: string;
  name: string;
  /** Satu baris, tampil di character select */
  tagline: string;
  /** Kalimat pendek tentang pengalaman tema */
  description: string;
  /** "ready" = sudah jadi, "wip" = masih placeholder */
  status: "ready" | "wip";
  /** Cara utama berinteraksi, tampil di character select */
  controls: string;
  /**
   * Posisi tombol "Ganti tema" supaya tidak menabrak UI tema.
   * "none" = tema punya cara ganti tema sendiri (mis. Start menu XP).
   */
  switcher: "bottom-right" | "top-right" | "none";
  /** Warna untuk kartu pilihan tema & switcher */
  preview: {
    background: string;
    foreground: string;
    accent: string;
  };
};
