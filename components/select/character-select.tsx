"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLastTheme } from "@/lib/theme/use-last-theme";
import { saveLastTheme } from "@/lib/theme/storage";
import { LOCALES, type Locale } from "@/lib/i18n/locale";
import { THEMES, simpleHref, themeHref, type ThemeId } from "@/themes/registry";
import ThemePortrait from "./theme-portrait";

const COPY = {
  en: {
    preview: "Preview",
    lastUsed: " · last used",
    title: "Choose a theme",
    lede: "Same content in every theme, switch any time.",
    themes: "Themes",
    enter: "Enter",
    keys: "↑ ↓ choose · Enter to open",
    simple: "Simple view →",
    language: "Language",
  },
  id: {
    preview: "Preview",
    lastUsed: " · terakhir dipakai",
    title: "Pilih tema",
    lede: "Isinya sama di semua tema, dan bisa diganti kapan saja.",
    themes: "Tema",
    enter: "Masuk ke",
    keys: "↑ ↓ pilih · Enter masuk",
    simple: "Versi simpel →",
    language: "Bahasa",
  },
} satisfies Record<Locale, Record<string, string>>;

/**
 * Character select: pilih tema seperti memilih petarung.
 * Keyboard: ←/→/↑/↓ atau angka 1-9 untuk pilih, Enter untuk masuk.
 */
const CharacterSelect = ({
  name,
  locale,
  onLocaleChange,
}: {
  name: string;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}) => {
  const t = COPY[locale];
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const lastTheme = useLastTheme();
  const [focusId, setFocusId] = useState<ThemeId | null>(null);
  const [chosen, setChosen] = useState<ThemeId | null>(null);

  // Selalu mulai dari tema nomor 1; tema terakhir cuma ditandai "last used".
  const activeId: ThemeId = focusId ?? THEMES[0].id;
  const active = THEMES.find((theme) => theme.id === activeId) ?? THEMES[0];
  const activeIndex = THEMES.findIndex((theme) => theme.id === activeId);

  // Prefetch tema yang sedang disorot supaya masuknya instan
  useEffect(() => {
    router.prefetch(themeHref(activeId, locale));
  }, [activeId, locale, router]);

  const choose = useCallback(
    (id: ThemeId) => {
      if (chosen) return;
      setChosen(id);
      saveLastTheme(id);
      window.setTimeout(
        () => router.push(themeHref(id, locale)),
        reduceMotion ? 0 : 650,
      );
    },
    [chosen, locale, reduceMotion, router],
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

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <main className="relative grid min-h-dvh grid-rows-[auto_auto] bg-[#08080a] text-[#f2eee8] lg:grid-cols-[minmax(0,1.65fr)_minmax(360px,1fr)] lg:h-dvh lg:grid-rows-1">
      {/* Panggung: screenshot asli tema yang disorot, dibingkai seperti layar */}
      <section
        aria-live="polite"
        className="relative flex min-h-0 flex-col gap-6 overflow-hidden p-[max(4vw,20px)] lg:gap-10"
      >
        <p className="font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] flex justify-between text-white/50">
          <span>
            {pad(activeIndex + 1)} / {pad(THEMES.length)}
          </span>
          <span className="hidden sm:inline">{t.preview}</span>
        </p>

        <div className="relative flex min-h-0 flex-1 items-center justify-center">
          <motion.div
            className="relative aspect-[16/10] max-h-full w-full max-w-[min(100%,calc((100dvh-360px)*1.6))] overflow-hidden ring-1 ring-white/15 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            animate={{ scale: chosen ? 1.04 : 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={active.id}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <ThemePortrait
                  id={active.id}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
          >
            <h2 className="font-[family-name:var(--font-inter-tight)] text-[clamp(44px,6.5vw,104px)] font-extralight leading-[0.9] tracking-[-0.045em]">
              {active.name}
            </h2>
            <div className="lg:max-w-[42%] lg:pb-2 lg:text-right">
              <p className="text-[16px] leading-relaxed text-white/75">
                {active.tagline[locale]}
              </p>
              <p className="font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] mt-2 text-white/45">
                {active.controls[locale]}
                {lastTheme === active.id && t.lastUsed}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Roster */}
      <aside className="flex flex-col gap-8 border-t border-white/10 p-[max(5vw,20px)] lg:border-l lg:border-t-0 lg:p-10">
        <header>
          <div className="flex items-center justify-between gap-4">
            <p className="font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] text-white/45">
              {name}
            </p>
            <div
              role="group"
              aria-label={t.language}
              className="flex font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em]"
            >
              {LOCALES.map((option) => (
                <button
                  key={option}
                  type="button"
                  lang={option}
                  aria-pressed={option === locale}
                  onClick={() => onLocaleChange(option)}
                  className={`min-h-8 px-2.5 uppercase ring-1 ring-inset transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-white ${
                    option === locale
                      ? "bg-[#f2eee8] text-black ring-[#f2eee8]"
                      : "text-white/55 ring-white/15 hover:text-white"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <h1 className="mt-3 font-[family-name:var(--font-inter-tight)] text-[40px] font-extralight leading-none tracking-[-0.04em]">
            {t.title}
          </h1>
          <p className="mt-3 text-[15px] text-white/55">{t.lede}</p>
        </header>

        <ul
          className="flex flex-col border-t border-white/10"
          role="listbox"
          aria-label={t.themes}
        >
          {THEMES.map((theme, index) => {
            const isActive = theme.id === activeId;
            return (
              <li
                key={theme.id}
                role="option"
                aria-selected={isActive}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onMouseEnter={() => setFocusId(theme.id)}
                  onFocus={() => setFocusId(theme.id)}
                  onClick={() => choose(theme.id)}
                  className={`group relative grid w-full grid-cols-[28px_104px_minmax(0,1fr)] items-center gap-4 py-3 text-left outline-none transition-colors focus-visible:bg-white/[0.06] ${
                    isActive ? "bg-white/[0.05]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-px bg-white transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                  />
                  <span
                    className={`font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] pl-3 ${isActive ? "text-white" : "text-white/40"}`}
                  >
                    {pad(index + 1)}
                  </span>
                  <span
                    className={`relative block aspect-[16/10] overflow-hidden ring-1 transition-[filter] ${
                      isActive
                        ? "ring-white/40"
                        : "ring-white/10 grayscale-[0.6] group-hover:grayscale-0"
                    }`}
                  >
                    <ThemePortrait id={theme.id} sizes="208px" />
                  </span>
                  <span className="min-w-0 pr-3">
                    <span className="block font-[family-name:var(--font-inter-tight)] text-[22px] font-light leading-tight tracking-[-0.02em]">
                      {theme.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-white/50">
                      {theme.description[locale]}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => choose(activeId)}
          className="group flex min-h-13 items-center justify-between bg-[#f2eee8] px-5 py-3.5 text-[16px] font-medium text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.enter} {active.name}
          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </button>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <p className="font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] hidden text-white/40 sm:block">
            {t.keys}
          </p>
          <Link
            href={simpleHref(locale)}
            className="font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] text-white/55 underline-offset-4 hover:text-white hover:underline"
          >
            {t.simple}
          </Link>
        </div>
      </aside>

      {/* Kilatan warna tema saat dipilih */}
      <AnimatePresence>
        {chosen && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-40"
            style={{
              background: THEMES.find((theme) => theme.id === chosen)?.preview
                .background,
            }}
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
