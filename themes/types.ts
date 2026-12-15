import type { ComponentType } from "react";
import type { Portfolio } from "@/content/types";
import type { Locale } from "@/lib/i18n/locale";

/** Props yang diterima SETIAP tema. Tema tidak boleh import data sendiri. */
export type ThemeProps = {
  /** Data sesuai bahasa halaman. Teks UI tema diambil lewat useCopy(). */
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
  tagline: Record<Locale, string>;
  /** Kalimat pendek tentang pengalaman tema */
  description: Record<Locale, string>;
  /** "ready" = sudah jadi, "wip" = masih placeholder */
  status: "ready" | "wip";
  /** Cara utama berinteraksi, tampil di character select */
  controls: Record<Locale, string>;
  /**
   * Posisi tombol "Ganti tema" supaya tidak menabrak UI tema.
   * "none" = tema punya cara ganti tema sendiri (mis. Start menu XP).
   */
  switcher: "bottom-right" | "top-right" | "none";
  /**
   * True kalau isi tema baru muncul setelah interaksi (jendela XP, command
   * Terminal), jadi HTML dari server hampir kosong. Halaman tema ini
   * ditambah ringkasan teks sr-only supaya tetap terbaca mesin pencari.
   */
  crawlSummary?: boolean;
  /** Warna untuk kartu pilihan tema & switcher */
  preview: {
    background: string;
    foreground: string;
    accent: string;
  };
};
