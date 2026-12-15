"use client";

import type { ThemeProps } from "@/themes/types";
import { display, mono, sans } from "./fonts";
import Header from "./header";
import Hero from "./hero";
import { Grain } from "./parts";
import {
  Arsenal,
  Contact,
  Dossier,
  Footer,
  Freelance,
  CaseFiles,
  Record,
  Services,
  Work,
} from "./sections";

/**
 * Tema Dune: alter ego Saint Laurent.
 * Editorial gelap, tipografi kondensed yang tipis, art engraving biru milik sendiri.
 */
const DuneTheme = ({ data }: ThemeProps) => (
  <div
    className={`${display.variable} ${sans.variable} ${mono.variable} min-h-dvh bg-[#06052a] font-[family-name:var(--dn-sans)] text-[#ececf6] selection:bg-[#2a22ff] selection:text-white`}
  >
    <Header />
    <main>
      <Hero data={data} />
      <Dossier data={data} />
      <Services data={data} />
      <Freelance data={data} />
      <CaseFiles data={data} />
      <Work data={data} />
      <Record data={data} />
      <Arsenal data={data} />
      <Contact data={data} />
    </main>
    <Footer data={data} themeId="dune" />
    <Grain />
  </div>
);

export default DuneTheme;
