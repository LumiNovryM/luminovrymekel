"use client";

import Link from "next/link";
import { useLastTheme } from "@/lib/theme/use-last-theme";
import {
  SIMPLE_VIEW_HREF,
  THEMES,
  getTheme,
  themeHref,
} from "@/themes/registry";

/**
 * Pemilih tema versi dasar (tahap 1).
 * Di tahap 2 ini diganti intro sinematik + character select,
 * tapi logikanya (THEMES, themeHref, useLastTheme) tetap sama.
 */
const ThemePicker = () => {
  const lastTheme = useLastTheme();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-neutral-950 px-6 py-16 text-neutral-100">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
          Lumi Novri Meckel
        </p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Pilih tema</h1>
        <p className="mt-2 text-neutral-400">
          Isinya sama, pengalamannya beda. Bisa diganti kapan saja.
        </p>
      </header>

      {lastTheme && (
        <Link
          href={themeHref(lastTheme)}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-neutral-200"
        >
          Lanjut ke tema terakhir: {getTheme(lastTheme).name}
        </Link>
      )}

      <ul className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
        {THEMES.map((theme) => (
          <li key={theme.id}>
            <Link
              href={themeHref(theme.id)}
              className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 p-5 transition-colors hover:border-white/40 focus-visible:border-white focus-visible:outline-none"
              style={{
                background: theme.preview.background,
                color: theme.preview.foreground,
              }}
            >
              <span
                aria-hidden
                className="h-1.5 w-10 rounded-full"
                style={{ background: theme.preview.accent }}
              />
              <span className="text-xl font-bold">
                {theme.name}
                {theme.status === "wip" && (
                  <span className="ml-2 align-middle text-[10px] font-medium opacity-70">
                    (WIP)
                  </span>
                )}
              </span>
              <span className="text-sm opacity-80">{theme.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={SIMPLE_VIEW_HREF}
        className="text-sm text-neutral-400 underline underline-offset-4 hover:text-white"
      >
        Buru-buru? Lihat versi simpel
      </Link>
    </main>
  );
};

export default ThemePicker;
