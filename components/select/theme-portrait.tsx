import type { ReactElement } from "react";
import Sharingan from "@/components/art/sharingan";
import type { ThemeId } from "@/themes/registry";

/**
 * Ilustrasi "karakter" tiap tema untuk intro & character select.
 * Murni SVG supaya ringan dan tidak mengunduh kode tema.
 */

const Crow = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 0 C6 -7 12 -8 18 -2 C20 -4 22 -4 24 -2 C30 -8 36 -7 42 0 C35 -2 30 0 25 3 C23 5 19 5 17 3 C12 0 7 -2 0 0 Z"
    fill="#05030a"
  />
);

const SasukePortrait = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <defs>
      <linearGradient id="sk-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#24104a" />
        <stop offset="1" stopColor="#07051a" />
      </linearGradient>
      <radialGradient id="sk-moon" r="0.5">
        <stop offset="0" stopColor="#c9a8ff" />
        <stop offset="0.7" stopColor="#8b5fd6" />
        <stop offset="1" stopColor="#8b5fd6" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="300" fill="url(#sk-sky)" />
    <circle cx="270" cy="105" r="92" fill="url(#sk-moon)" opacity="0.22" />
    <circle cx="270" cy="105" r="62" fill="#b08ae8" />
    <foreignObject x="226" y="61" width="88" height="88">
      <Sharingan spin="slow" style={{ width: "100%", height: "100%" }} />
    </foreignObject>
    <path d="M58 30 L66 52 L58 55 L72 80 L64 83 L84 118 M66 52 L80 58 M72 80 L58 98 M318 196 L330 178 L324 175 L340 156 L334 152 L352 128 M330 178 L344 186" fill="none" stroke="#d9c4ff" strokeWidth="1.4" strokeLinejoin="bevel" opacity="0.85" />
    {/* atap jauh */}
    <path d="M0 230 L40 214 L80 226 L120 206 L170 222 L210 200 L260 218 L300 204 L350 220 L400 208 L400 300 L0 300 Z" fill="#140a2e" />
    {/* atap dekat */}
    <path d="M0 252 L30 252 L52 236 L96 236 L118 252 L150 252 L150 300 L0 300 Z" fill="#0a0618" />
    <path d="M190 262 L214 262 L240 240 L300 240 L326 262 L400 262 L400 300 L190 300 Z" fill="#0a0618" />
    <rect x="150" y="270" width="40" height="30" fill="#0a0618" />
    <Crow x={60} y={96} s={1} />
    <Crow x={112} y={70} s={0.7} />
    <Crow x={150} y={120} s={0.55} />
    <Crow x={30} y={150} s={0.45} />
  </svg>
);

const XpPortrait = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <defs>
      <linearGradient id="xp-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a6fd6" />
        <stop offset="1" stopColor="#9ccbf6" />
      </linearGradient>
      <linearGradient id="xp-hill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5cbf2a" />
        <stop offset="1" stopColor="#2f7d14" />
      </linearGradient>
      <linearGradient id="xp-title" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3d8bf5" />
        <stop offset="1" stopColor="#0a4fc4" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#xp-sky)" />
    <ellipse cx="90" cy="70" rx="60" ry="14" fill="#fff" opacity="0.75" />
    <ellipse cx="120" cy="62" rx="34" ry="12" fill="#fff" opacity="0.8" />
    <ellipse cx="320" cy="48" rx="48" ry="10" fill="#fff" opacity="0.6" />
    <path d="M-20 214 C80 160 230 150 420 196 L420 300 L-20 300 Z" fill="url(#xp-hill)" />
    <path d="M-20 214 C80 160 230 150 420 196" fill="none" stroke="#8fe05a" strokeWidth="2" opacity="0.6" />
    {/* jendela */}
    <g transform="translate(150 70)">
      <rect x="4" y="6" width="180" height="120" rx="6" fill="#000" opacity="0.18" />
      <rect width="180" height="120" rx="6" fill="#ece9d8" />
      <path d="M0 6 A6 6 0 0 1 6 0 H174 A6 6 0 0 1 180 6 V22 H0 Z" fill="url(#xp-title)" />
      <rect x="160" y="5" width="13" height="13" rx="2" fill="#e04a2a" />
      <rect x="10" y="7" width="70" height="7" rx="2" fill="#fff" opacity="0.9" />
      <rect x="12" y="36" width="24" height="20" rx="2" fill="#f5c542" />
      <rect x="44" y="36" width="24" height="20" rx="2" fill="#f5c542" />
      <rect x="76" y="36" width="24" height="20" rx="2" fill="#f5c542" />
      <rect x="12" y="70" width="120" height="6" rx="2" fill="#9a9789" />
      <rect x="12" y="84" width="90" height="6" rx="2" fill="#9a9789" />
    </g>
    {/* taskbar */}
    <rect y="278" width="400" height="22" fill="#245edb" />
    <path d="M0 278 H64 A10 10 0 0 1 74 288 V300 H0 Z" fill="#3a9a2f" />
    <rect x="352" y="278" width="48" height="22" fill="#0f8ee9" />
  </svg>
);

const TerminalPortrait = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <rect width="400" height="300" fill="#0d0f12" />
    <rect x="28" y="30" width="344" height="240" rx="8" fill="#13161a" stroke="#262b31" />
    <rect x="28" y="30" width="344" height="24" rx="8" fill="#1b1f24" />
    <rect x="28" y="46" width="344" height="8" fill="#1b1f24" />
    <text x="200" y="46" textAnchor="middle" fill="#6b7570" fontSize="10" fontFamily="ui-monospace, monospace">
      lumi@portfolio: ~
    </text>
    <g fontFamily="ui-monospace, monospace" fontSize="13">
      <text x="44" y="84" fill="#8fd694">~ $ <tspan fill="#cfd6d0">whoami</tspan></text>
      <text x="44" y="104" fill="#cfd6d0">lumi novri meckel</text>
      <text x="44" y="130" fill="#8fd694">~ $ <tspan fill="#cfd6d0">ls projects/</tspan></text>
      <text x="44" y="150" fill="#7fb7e0">lacima  monster-backup  starabsen</text>
      <text x="44" y="176" fill="#8fd694">~ $ <tspan fill="#cfd6d0">cat role.txt</tspan></text>
      <text x="44" y="196" fill="#cfd6d0">software consultant, .net</text>
      <text x="44" y="222" fill="#8fd694">~ $</text>
    </g>
    <rect x="76" y="211" width="8" height="14" fill="#cfd6d0" className="caret-blink" />
  </svg>
);

const DunePortrait = () => (
  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <image href="/assets/dune/saint-laurent-thumb.webp" x="-40" y="-20" width="480" height="300" preserveAspectRatio="xMidYMid slice" />
    <rect width="400" height="300" fill="url(#dn-fade)" />
    <defs>
      <linearGradient id="dn-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.55" stopColor="#06052a" stopOpacity="0" />
        <stop offset="1" stopColor="#06052a" stopOpacity="0.85" />
      </linearGradient>
    </defs>
    <text x="200" y="272" textAnchor="middle" fill="#f4f4fb" fontSize="30" fontWeight="200" letterSpacing="-1.5" fontFamily="Oswald, 'Arial Narrow', sans-serif">
      SAINT LAURENT
    </text>
  </svg>
);

export const THEME_PORTRAITS: Record<ThemeId, () => ReactElement> = {
  sasuke: SasukePortrait,
  "windows-xp": XpPortrait,
  terminal: TerminalPortrait,
  dune: DunePortrait,
};

const ThemePortrait = ({ id }: { id: ThemeId }) => {
  const Portrait = THEME_PORTRAITS[id];
  return <Portrait />;
};

export default ThemePortrait;
