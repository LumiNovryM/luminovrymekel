"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Profile } from "@/content/types";
import type { Locale } from "@/lib/i18n/locale";
import ThemePortrait from "@/components/select/theme-portrait";
import { THEMES } from "@/themes/registry";

/**
 * Intro sinematik ±6 detik:
 * 1. garis cahaya tipis di tengah layar
 * 2. garis membuka seperti kelopak mata, nama muncul
 * 3. potongan cepat tiap tema (foreshadow "satu portfolio, banyak dunia")
 * 4. selesai -> character select
 *
 * Bisa di-skip: tombol, Esc/Enter/Spasi, atau klik di mana saja.
 * Dengan prefers-reduced-motion, intro langsung dilewati.
 */

type Phase = "line" | "open" | "cuts" | "out";

const TIMELINE: { phase: Phase; at: number }[] = [
  { phase: "line", at: 0 },
  { phase: "open", at: 700 },
  { phase: "cuts", at: 3300 },
  { phase: "out", at: 5300 },
];
const CUT_MS = 520;
const END_MS = 5900;

const SKIP_LABEL: Record<Locale, string> = {
  en: "Skip intro",
  id: "Lewati intro",
};

const Intro = ({
  profile,
  locale,
  onDone,
}: {
  profile: Profile;
  locale: Locale;
  onDone: () => void;
}) => {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("line");
  const [cut, setCut] = useState(0);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    if (reduceMotion) {
      finish();
      return;
    }
    const timers = TIMELINE.map(({ phase: next, at }) =>
      window.setTimeout(() => setPhase(next), at),
    );
    THEMES.forEach((_, index) => {
      timers.push(
        window.setTimeout(() => setCut(index), 3300 + index * CUT_MS),
      );
    });
    timers.push(window.setTimeout(finish, END_MS));
    return () => timers.forEach(window.clearTimeout);
  }, [finish, reduceMotion]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish]);

  const [first, ...rest] = profile.name.split(" ");

  return (
    <div
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden bg-black text-[#f2eee8] select-none"
      onClick={finish}
      role="presentation"
    >
      {/* 1. garis cahaya */}
      <motion.div
        aria-hidden
        className="absolute left-0 right-0 top-1/2 h-px origin-center bg-[#f2eee8]"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{
          scaleX: phase === "line" ? 1 : 1,
          opacity: phase === "line" ? 1 : 0,
        }}
        transition={{
          duration: phase === "line" ? 0.65 : 0.2,
          ease: [0.7, 0, 0.2, 1],
        }}
      />

      {/* 2. nama, di balik kelopak */}
      <AnimatePresence>
        {(phase === "open" || phase === "line") && (
          <motion.section
            key="title"
            className="absolute inset-0 flex flex-col justify-center px-[max(6vw,20px)]"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <h1 className="font-[family-name:var(--font-inter-tight)] text-[clamp(44px,11vw,168px)] font-extralight leading-[0.92] tracking-[-0.04em]">
              {[first, rest.join(" ")].map((line, lineIndex) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: phase === "open" ? "0%" : "105%" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.25 + lineIndex * 0.14,
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                  >
                    {lineIndex === 1 ? (
                      <span className="font-semibold">{line}</span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              className="mt-6 max-w-xl text-[clamp(16px,1.6vw,20px)] text-[#a9a39a]"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "open" ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              {profile.role}
              <br />
              {profile.secondaryRole}
            </motion.p>
          </motion.section>
        )}
      </AnimatePresence>

      {/* kelopak atas & bawah yang membuka */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1/2 bg-black"
        initial={{ y: 0 }}
        animate={{ y: phase === "line" ? 0 : "-100%" }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 bg-black"
        initial={{ y: 0 }}
        animate={{ y: phase === "line" ? 0 : "100%" }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
      />

      {/* 3. potongan cepat tiap tema */}
      {(phase === "cuts" || phase === "out") && (
        <div className="absolute inset-0">
          {THEMES.map((theme, index) => (
            <div
              key={theme.id}
              className="absolute inset-0"
              style={{ visibility: index === cut ? "visible" : "hidden" }}
            >
              <div className="absolute left-1/2 top-[42%] aspect-[16/10] w-[min(78vw,calc(58vh*1.6))] -translate-x-1/2 -translate-y-1/2 overflow-hidden ring-1 ring-white/15">
                <ThemePortrait id={theme.id} sizes="80vw" priority />
              </div>
              <p className="absolute bottom-[8vh] left-[max(6vw,20px)] font-[family-name:var(--font-inter-tight)] text-[clamp(44px,9vw,132px)] font-extralight leading-none tracking-[-0.045em] text-[#f2eee8]">
                {theme.name}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 4. fade ke hitam */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "out" ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          finish();
        }}
        className="absolute right-4 top-4 z-10 min-h-11 rounded-full border border-white/25 bg-black/40 px-5 text-sm text-white/80 backdrop-blur hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {SKIP_LABEL[locale]}
      </button>
    </div>
  );
};

export default Intro;
