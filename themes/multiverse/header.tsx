"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useState } from "react";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "./copy";

const linkClass =
  "font-[family-name:var(--mv-sans)] text-[13px] font-medium uppercase tracking-[0.1em] [font-stretch:80%] text-[#e6e6f4]/85 transition-colors hover:text-white";

const Wordmark = ({ label }: { label: string }) => (
  <a
    href="#top"
    aria-label={label}
    className="block text-center font-[family-name:var(--mv-display)] text-[26px] font-light uppercase leading-[0.86] tracking-[-0.06em] text-[#f2f2fa]"
  >
    <span className="mv-split">Lumi</span>
    <br />
    <span className="mv-split">Meckel</span>
  </a>
);

const Header = () => {
  const t = useCopy(COPY);
  const LEFT = [
    { href: "#services", label: t.nav.services },
    { href: "#freelance", label: t.nav.freelance },
  ];
  const RIGHT = [
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#work", label: t.nav.work },
    { href: "#record", label: t.nav.record },
  ];
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (value) => setSolid(value > 40));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open
          ? "border-b border-white/10 bg-[#07040f]/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto grid h-[76px] max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
        <ul className="hidden items-center gap-14 md:flex">
          {LEFT.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={linkClass}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:hidden" />

        <Wordmark label={t.backToTop} />

        <div className="flex items-center justify-end gap-10">
          <ul className="hidden items-center gap-10 md:flex">
            {RIGHT.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`hidden rounded-[3px] px-3.5 py-2 font-[family-name:var(--mv-sans)] text-[13px] font-medium uppercase tracking-[0.04em] [font-stretch:80%] transition-[background-color,box-shadow,color] duration-500 md:block ${
              solid
                ? "bg-[#ff2bd6] text-[#07040f] shadow-[4px_4px_0_#1ee8ff] hover:bg-[#ff5ce0] hover:shadow-[6px_6px_0_#1ee8ff]"
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            {t.startProject}
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="dune-menu"
            className="font-[family-name:var(--mv-mono)] text-[12px] uppercase tracking-[0.08em] text-white md:hidden"
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="dune-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden px-5 md:hidden"
          >
            {[
              { href: "#dossier", label: t.nav.dossier },
              ...LEFT,
              ...RIGHT,
              { href: "#contact", label: t.nav.contact },
            ].map((item, index) => (
              <li
                key={item.href}
                className="border-t border-white/10 first:border-t-0"
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-[family-name:var(--mv-display)] text-[40px] font-extralight leading-none tracking-[-0.03em] text-[#ececf6]"
                >
                  {item.label}
                  <span className="font-[family-name:var(--mv-mono)] text-[11px] text-[#86d9ec]">
                    0{index + 1}
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
