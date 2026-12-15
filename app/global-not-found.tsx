import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { SITE_URL } from "@/lib/seo/site";
import "./globals.css";

/**
 * 404 untuk seluruh situs. Wajib ada karena situs punya dua root layout
 * (Inggris dan Indonesia), jadi tidak ada satu layout yang membungkus 404.
 */
const display = Inter_Tight({
  variable: "--font-inter-tight",
  weight: ["300", "500"],
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "404 · Lumi Novri Meckel",
  description: "This page does not exist. Halaman ini tidak ada.",
  robots: { index: false, follow: true },
};

const GlobalNotFound = () => (
  <html
    lang="en"
    className={`${display.variable} ${mono.variable} h-full antialiased`}
  >
    <body className="flex min-h-full flex-col items-center justify-center gap-6 bg-[#06052a] px-6 text-center font-[family-name:var(--font-inter-tight)] text-[#ececf6]">
      <p className="font-[family-name:var(--font-mono-code)] text-sm tracking-[0.2em] text-[#8d8cb8]">
        {"// 404"}
      </p>
      <h1 className="text-4xl font-light uppercase tracking-tight sm:text-6xl">
        Lost in the dunes
      </h1>
      <p className="max-w-md text-[#8d8cb8]">
        This page does not exist. Halaman ini tidak ada.
      </p>
      <div className="flex flex-wrap justify-center gap-3 text-sm">
        <Link
          href="/"
          className="bg-[#2a22ff] px-5 py-2.5 font-medium uppercase tracking-wider text-white hover:bg-[#3d36ff]"
        >
          Home
        </Link>
        <Link
          href="/simple"
          className="border border-[#ececf6]/30 px-5 py-2.5 font-medium uppercase tracking-wider hover:border-[#ececf6]"
        >
          Resume
        </Link>
        <Link
          href="/id/simple"
          className="border border-[#ececf6]/30 px-5 py-2.5 font-medium uppercase tracking-wider hover:border-[#ececf6]"
        >
          Versi Indonesia
        </Link>
      </div>
    </body>
  </html>
);

export default GlobalNotFound;
