import { IBM_Plex_Mono, Mona_Sans, Oswald } from "next/font/google";

/**
 * Font khusus tema Multiverse. Dideklarasikan di sini (bukan di root layout)
 * supaya hanya diunduh saat tema ini dibuka.
 */
export const display = Oswald({
  variable: "--mv-display",
  weight: ["200", "300", "400"],
  subsets: ["latin"],
});

export const sans = Mona_Sans({
  variable: "--mv-sans",
  axes: ["wdth"],
  subsets: ["latin"],
});

export const mono = IBM_Plex_Mono({
  variable: "--mv-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});
