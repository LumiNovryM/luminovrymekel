"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/i18n/locale";

/**
 * Layar pertama sebelum intro: pilih bahasa.
 * Gayanya ikut intro (hitam, tipis, garis rambut) supaya terasa satu adegan.
 * Keyboard: ↑/↓ atau 1/2 untuk sorot, Enter untuk pilih.
 */

const HINT: Record<Locale, string> = {
  en: "The whole portfolio follows this choice",
  id: "Seluruh portfolio ikut pilihan ini",
};

const LanguagePicker = ({
  name,
  initial,
  onPick,
}: {
  name: string;
  initial: Locale;
  onPick: (locale: Locale) => void;
}) => {
  const reduceMotion = useReducedMotion();
  const [focus, setFocus] = useState<Locale>(initial);
  const [picked, setPicked] = useState<Locale | null>(null);

  const pick = (locale: Locale) => {
    if (picked) return;
    setPicked(locale);
    window.setTimeout(() => onPick(locale), reduceMotion ? 0 : 420);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (picked) return;
      const index = LOCALES.indexOf(focus);
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        setFocus(LOCALES[(index + 1) % LOCALES.length]);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        setFocus(LOCALES[(index - 1 + LOCALES.length) % LOCALES.length]);
      } else if (event.key === "1" || event.key === "2") {
        setFocus(LOCALES[Number(event.key) - 1]);
      } else if (
        event.key === "Enter" &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        pick(focus);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay,
            ease: [0.2, 0.8, 0.2, 1] as const,
          },
        };

  return (
    <motion.main
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-black px-[max(6vw,20px)] py-[max(5vh,24px)] text-[#f2eee8] select-none"
      animate={{ opacity: picked ? 0 : 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.p
        {...fade(0.1)}
        className="flex justify-between font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] text-white/45"
      >
        <span>{name}</span>
        <span>00 / Language</span>
      </motion.p>

      <section aria-labelledby="language-title" className="w-full max-w-4xl">
        <motion.h1
          id="language-title"
          {...fade(0.2)}
          className="font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] text-white/55"
        >
          Choose language <span className="text-white/30">·</span> Pilih bahasa
        </motion.h1>

        <ul
          className="mt-6 border-t border-white/15"
          role="listbox"
          aria-labelledby="language-title"
        >
          {LOCALES.map((locale, index) => {
            const active = locale === focus;
            return (
              <motion.li
                key={locale}
                {...fade(0.3 + index * 0.1)}
                role="option"
                aria-selected={active}
                className="border-b border-white/15"
              >
                <button
                  type="button"
                  lang={locale}
                  onMouseEnter={() => setFocus(locale)}
                  onFocus={() => setFocus(locale)}
                  onClick={() => pick(locale)}
                  className="group relative grid w-full grid-cols-[48px_minmax(0,1fr)_auto] items-baseline gap-4 py-5 text-left outline-none focus-visible:bg-white/[0.05] sm:py-7"
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-px bg-[#f2eee8] transition-opacity ${active ? "opacity-100" : "opacity-0"}`}
                  />
                  <span
                    className={`pl-3 font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      active ? "text-white" : "text-white/35"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={`font-[family-name:var(--font-inter-tight)] text-[clamp(34px,7vw,92px)] font-extralight leading-[0.95] tracking-[-0.045em] transition-colors ${
                      active ? "text-[#f2eee8]" : "text-white/35"
                    }`}
                  >
                    {LOCALE_NAMES[locale]}
                  </span>
                  <span
                    aria-hidden
                    className={`pr-2 text-[clamp(20px,3vw,36px)] font-extralight transition-all ${
                      active
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-2 opacity-0"
                    }`}
                  >
                    →
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>

        <motion.p
          {...fade(0.55)}
          lang={focus}
          className="mt-5 text-[15px] text-white/50"
        >
          {HINT[focus]}
        </motion.p>
      </section>

      <motion.p
        {...fade(0.6)}
        className="hidden font-[family-name:var(--font-mono-code)] text-[11px] uppercase tracking-[0.12em] text-white/35 sm:block"
      >
        ↑ ↓ · Enter
      </motion.p>
    </motion.main>
  );
};

export default LanguagePicker;
