"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, FileText, LayoutGrid, Palette, X } from "lucide-react";
import {
  SELECT_HREF,
  SIMPLE_VIEW_HREF,
  THEMES,
  themeHref,
  type ThemeId,
} from "@/themes/registry";

/**
 * Tombol mengambang untuk ganti tema kapan saja.
 * Netral (tidak ikut gaya tema) supaya selalu gampang ditemukan.
 * Tema boleh menyembunyikan ini dan bikin switcher versinya sendiri
 * (mis. Start menu di Windows XP) dengan memakai THEMES + themeHref.
 */
const ThemeSwitcher = ({
  currentTheme,
  position = "bottom-right",
}: {
  currentTheme: ThemeId;
  position?: "bottom-right" | "top-right";
}) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={panelRef}
      className={`fixed right-3 z-[1000] flex items-end gap-2 font-sans ${
        position === "top-right" ? "top-3 flex-col-reverse" : "bottom-3 flex-col"
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="theme-switcher-panel"
            role="dialog"
            aria-label="Ganti tema"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-64 rounded-xl border border-white/10 bg-neutral-950/95 p-2 text-sm text-neutral-100 shadow-2xl backdrop-blur"
          >
            <p className="px-2 pb-2 pt-1 text-[13px] text-neutral-400">
              Ganti tema
            </p>
            <ul className="flex flex-col gap-1">
              {THEMES.map((theme) => {
                const active = theme.id === currentTheme;
                return (
                  <li key={theme.id}>
                    <Link
                      href={themeHref(theme.id)}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                    >
                      <span
                        aria-hidden
                        className="h-6 w-6 shrink-0 rounded-md border border-white/20"
                        style={{
                          background: `linear-gradient(135deg, ${theme.preview.background} 55%, ${theme.preview.accent} 55%)`,
                        }}
                      />
                      <span className="flex-1">
                        {theme.name}
                      </span>
                      {active && <Check size={16} aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="my-2 h-px bg-white/10" />
            <Link
              href={SELECT_HREF}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
            >
              <LayoutGrid size={18} aria-hidden />
              Layar pilih tema
            </Link>
            <Link
              href={SIMPLE_VIEW_HREF}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
            >
              <FileText size={18} aria-hidden />
              Versi simpel (recruiter)
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="theme-switcher-panel"
        className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-neutral-950/85 px-4 py-2 text-sm text-neutral-100 shadow-xl backdrop-blur hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {open ? <X size={16} aria-hidden /> : <Palette size={16} aria-hidden />}
        Ganti tema
      </button>
    </div>
  );
};

export default ThemeSwitcher;
