"use client";

import type { ThemeProps } from "@/themes/types";
import { display, mono, sans } from "./fonts";
import Header from "./header";
import Hero from "./hero";
import { Grain } from "./parts";
import "./multiverse.css";
import {
  Arsenal,
  Contact,
  Dossier,
  Footer,
  Freelance,
  Issues,
  Record,
  Services,
  Work,
} from "./sections";

/**
 * Tema Multiverse: struktur editorial yang sama tajamnya dengan Dune,
 * diwarnai neon magenta/cyan/merah, halftone, dan cetak meleset (RGB split).
 * Semua art dibuat sendiri (SVG noise), tanpa karakter atau logo milik pihak lain.
 */
const MultiverseTheme = ({ data }: ThemeProps) => (
  <div
    className={`${display.variable} ${sans.variable} ${mono.variable} min-h-dvh bg-[#07040f] font-[family-name:var(--mv-sans)] text-[#ececf6] selection:bg-[#ff2bd6] selection:text-[#07040f]`}
  >
    <Header />
    <main>
      <Hero data={data} />
      <Dossier data={data} />
      <Services data={data} />
      <Freelance data={data} />
      <Issues data={data} />
      <Work data={data} />
      <Record data={data} />
      <Arsenal data={data} />
      <Contact data={data} />
    </main>
    <Footer data={data} themeId="multiverse" />
    <Grain />
  </div>
);

export default MultiverseTheme;
