"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Label kecil gaya katalog: "#01 WEB", "// alias" */
export const Label = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`font-[family-name:var(--mv-mono)] text-[11px] uppercase tracking-[0.08em] text-[#86d9ec] ${className}`}>
    {children}
  </p>
);

/** Judul section besar dengan hitungan kecil di pojok, mis. Work⁰⁵. Cetak meleset magenta/cyan. */
export const SectionTitle = ({ children, count }: { children: ReactNode; count?: number }) => (
  <Reveal>
    <h2 className="mv-split flex items-start gap-3 font-[family-name:var(--mv-display)] text-[clamp(52px,8vw,96px)] font-extralight leading-[0.95] tracking-[-0.035em] text-[#ececf6]">
      {children}
      {count !== undefined && (
        <span className="mt-[0.35em] font-[family-name:var(--mv-mono)] text-[12px] [text-shadow:none] font-normal tracking-normal text-[#1ee8ff]">
          {String(count).padStart(2, "0")}
        </span>
      )}
    </h2>
  </Reveal>
);

/** Muncul pelan dari bawah saat masuk layar. Mati otomatis kalau reduced motion. */
export const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10% 0px" }}
    transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

/** Garis-garis cahaya memancar, sama seperti di art. Dipakai sebagai sampul project tanpa screenshot. */
export const Rays = ({ count = 120, className = "" }: { count?: number; className?: string }) => {
  const lines = Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    // Panjang acak tapi stabil (tanpa Math.random supaya SSR = client)
    const length = 0.55 + (((index * 37) % 23) / 23) * 0.45;
    return {
      x2: (50 + Math.cos(angle) * 70 * length).toFixed(2),
      y2: (50 + Math.sin(angle) * 70 * length).toFixed(2),
    };
  });
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {lines.map((line, index) => (
        <line key={index} x1="50" y1="50" x2={line.x2} y2={line.y2} stroke="currentColor" strokeWidth="0.12" />
      ))}
      <circle cx="50" cy="50" r="13" fill="currentColor" opacity="0.9" />
    </svg>
  );
};

/**
 * Screenshot project dicetak duotone magenta→cyan dengan bingkai cetak meleset.
 * Hover = warna asli muncul.
 */
export const Printed = ({ src, alt, sizes }: { src: string; alt: string; sizes: string }) => (
  <div className="mv-misprint relative aspect-[4/3] overflow-hidden bg-[linear-gradient(135deg,#ff2bd6_0%,#8a3cff_50%,#1ee8ff_100%)]">
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover grayscale brightness-[0.72] contrast-[1.35] mix-blend-luminosity group-hover:brightness-100 group-hover:contrast-100 transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0 group-hover:mix-blend-normal"
    />
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
      style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(7,4,15,0.85) 0 1px, transparent 1px 3px)" }}
    />
  </div>
);

/** Butiran halus di atas seluruh halaman supaya warna flat tidak terasa digital */
export const Grain = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 z-[60] opacity-[0.07] mix-blend-overlay"
    style={{
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    }}
  />
);
