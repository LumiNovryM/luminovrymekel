import type { SVGProps } from "react";

/**
 * Sharingan digambar dengan SVG (tanpa gambar), jadi tajam di semua ukuran
 * dan warnanya bisa diatur. `spin` memutar tomoe lewat CSS.
 */
const TOMOE =
  "M0 -4.6 A4.6 4.6 0 0 1 4.6 0 C4.6 5.4 0.6 9.4 -6.4 10.2 C-1.8 7.4 -1.4 3.6 -4.6 0 A4.6 4.6 0 0 1 0 -4.6 Z";

type SharinganProps = SVGProps<SVGSVGElement> & {
  spin?: "none" | "slow" | "fast";
  tomoe?: 1 | 2 | 3;
};

const Sharingan = ({ spin = "slow", tomoe = 3, className, ...props }: SharinganProps) => {
  const angles = [0, 120, 240].slice(0, tomoe);
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden className={className} {...props}>
      <defs>
        <radialGradient id="sharingan-iris" r="0.62">
          <stop offset="0" stopColor="#ff3b3b" />
          <stop offset="0.7" stopColor="#c8102e" />
          <stop offset="1" stopColor="#6d0414" />
        </radialGradient>
      </defs>
      <circle r="48" fill="#0a0507" />
      <circle r="44" fill="url(#sharingan-iris)" />
      <circle r="27" fill="none" stroke="#2a0207" strokeWidth="1.6" opacity="0.85" />
      <g
        className={
          spin === "none" ? undefined : spin === "fast" ? "sharingan-spin-fast" : "sharingan-spin"
        }
      >
        {angles.map((angle) => (
          <g key={angle} transform={`rotate(${angle}) translate(0 -27) rotate(-90)`}>
            <path d={TOMOE} fill="#120205" />
          </g>
        ))}
      </g>
      <circle r="9" fill="#120205" />
      <ellipse cx="-14" cy="-18" rx="9" ry="5" fill="#fff" opacity="0.18" transform="rotate(-30 -14 -18)" />
    </svg>
  );
};

export default Sharingan;
