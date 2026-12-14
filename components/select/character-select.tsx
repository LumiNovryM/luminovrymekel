"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLastTheme } from "@/lib/theme/use-last-theme";
import { saveLastTheme } from "@/lib/theme/storage";
import {
  SIMPLE_VIEW_HREF,
  THEMES,
  themeHref,
  type ThemeId,
} from "@/themes/registry";
import ThemePortrait from "./theme-portrait";

/**
 * Character select: pilih tema seperti memilih petarung.
 * Keyboard: ←/→/↑/↓ atau angka 1-9 untuk pilih, Enter untuk masuk.
 */
const CharacterSelect = ({ name }: { name: string }) => {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const lastTheme = useLastTheme();
  const [focusId, setFocusId] = useState<ThemeId | null>(null);
  const [chosen, setChosen] = useState<ThemeId | null>(null);

  const activeId: ThemeId = focusId ?? lastTheme ?? THEMES[0].id;
  const active = THEMES.find((theme) => theme.id === activeId) ?? THEMES[0];
  const activeIndex = THEMES.findIndex((theme) => theme.id === activeId);

  // Prefetch tema yang sedang disorot supaya masuknya instan
  useEffect(() => {
    router.prefetch(themeHref(activeId));
  }, [activeId, router]);

  const choose = useCallback(
    (id: ThemeId) => {
      if (chosen) return;
      setChosen(id);
      saveLastTheme(id);
      window.setTimeout(() => router.push(themeHref(id)), reduceMotion ? 0 : 650);
    },
    [chosen, reduceMotion, router],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest("a")) {
        if (event.key === "Enter") return; // biarkan link fokus jalan normal
      }
      const step = (delta: number) => {
        const next = (activeIndex + delta + THEMES.length) % THEMES.length;
        setFocusId(THEMES[next].id);
        event.preventDefault();
      };
      if (event.key === "ArrowDown" || event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") step(-1);
      else if (event.key === "Enter") {
        event.preventDefault();
        choose(activeId);
      } else if (/^[1-9]$/.test(event.key)) {
        const theme = THEMES[Number(event.key) - 1];
        if (theme) setFocusId(theme.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, activeIndex, choose]);

  return (
    <main className="relative grid min-h-dvh grid-rows-[minmax(46dvh,1fr)_auto] bg-[#0b0b0e] text-[#f2eee8] lg:grid-cols-[minmax(0,1.6fr)_minmax(340px,1fr)] lg:grid-rows-1">
      {/* Panggung: ilustrasi tema yang disorot */}
      <section aria-live="polite" className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={active.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: chosen ? 1.12 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: chosen ? 0.65 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <ThemePortrait id={active.id} />
          </motion.div>
        </AnimatePresence>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-[max(5vw,20px)]">
          <h2 className="font-[family-name:var(--font-inter-tight)] text-[clamp(40px,7vw,96px)] font-semibold leading-[0.95] tracking-[-0.03em]">
            {active.name}
          </h2>
          <p className="max-w-xl text-[17px] text-white/85">{active.tagline}</p>
          <p className="text-sm text-white/60">
            Kontrol: {active.controls}
            {lastTheme === active.id && " · terakhir dipakai"}
          </p>
        </div>
      </section>

      {/* Roster */}
      <aside className="flex flex-col gap-6 border-t border-white/10 p-[max(5vw,20px)] lg:border-l lg:border-t-0 lg:p-10">
        <header>
          <p className="text-sm text-white/55">{name}</p>
          <h1 className="mt-1 font-[family-name:var(--font-inter-tight)] text-[32px] font-semibold leading-tight tracking-[-0.02em]">
            Pilih tema
          </h1>
          <p className="mt-2 text-[15px] text-white/60">
            Isinya sama di semua tema. Bisa diganti kapan saja lewat tombol di pojok.
          </p>
        </header>

        <ul className="flex flex-col gap-3" role="listbox" aria-label="Tema">
          {THEMES.map((theme, index) => {
            const isActive = theme.id === activeId;
            return (
              <li key={theme.id} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onMouseEnter={() => setFocusId(theme.id)}
                  onFocus={() => setFocusId(theme.id)}
                  onClick={() => choose(theme.id)}
                  className={`group grid w-full grid-cols-[88px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl p-2 text-left outline-none transition-colors ${
                    isActive ? "bg-white/[0.08] ring-1 ring-white/50" : "hover:bg-white/[0.04]"
                  } focus-visible:ring-2 focus-visible:ring-white`}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-lg">
                    <ThemePortrait id={theme.id} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-semibold">{theme.name}</span>
                    <span className="block truncate text-sm text-white/55">{theme.description}</span>
                  </span>
                  <kbd className="hidden rounded border border-white/20 px-2 py-0.5 font-mono text-xs text-white/60 sm:block">
                    {index + 1}
                  </kbd>
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => choose(activeId)}
          className="min-h-12 rounded-xl bg-[#f2eee8] text-[17px] font-semibold text-black transition-transform hover:bg-white active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Masuk ke {active.name}
        </button>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-sm text-white/55">
          <p className="hidden sm:block">↑ ↓ pilih · Enter masuk</p>
          <Link href={SIMPLE_VIEW_HREF} className="underline underline-offset-4 hover:text-white">
            Buru-buru? Versi simpel
          </Link>
        </div>
      </aside>

      {/* Kilatan warna tema saat dipilih */}
      <AnimatePresence>
        {chosen && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-40"
            style={{ background: THEMES.find((theme) => theme.id === chosen)?.preview.background }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default CharacterSelect;
