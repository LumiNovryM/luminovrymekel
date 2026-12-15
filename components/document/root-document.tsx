import { Inter, Inter_Tight, JetBrains_Mono, Noto_Sans } from "next/font/google";
import MotionProvider from "@/lib/motion/motion-provider";
import type { Locale } from "@/lib/i18n/locale";
import JsonLd from "@/lib/seo/json-ld";
import "@/app/globals.css";

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

const noto = Noto_Sans({
  variable: "--font-notosans",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  weight: ["200", "300", "600", "700"],
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  weight: ["400", "700"],
  subsets: ["latin"],
  preload: false,
});

/**
 * Kerangka <html> yang dipakai dua root layout:
 * app/(en)/layout.tsx (lang="en") dan app/(id)/layout.tsx (lang="id").
 * Dipisah begitu supaya halaman /id/... benar-benar dikirim dengan
 * lang="id" dari server, bukan cuma diganti lewat JavaScript.
 */
const RootDocument = ({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) => {
  return (
    <html
      lang={locale}
      className={`${inter.variable} ${noto.variable} ${interTight.variable} ${mono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd locale={locale} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
};

export default RootDocument;
