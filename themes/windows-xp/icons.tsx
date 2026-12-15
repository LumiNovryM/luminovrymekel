/**
 * Ikon bergaya XP, digambar ulang sebagai SVG (bukan aset Microsoft).
 * Satu arah cahaya: kiri atas. Tiap ikon punya bidang terang, bidang bayangan, dan outline gelap.
 */

export type IconName =
  | "about"
  | "services"
  | "experience"
  | "skills"
  | "projects"
  | "pictures"
  | "project"
  | "contact"
  | "cv"
  | "readme"
  | "recycle"
  | "themes"
  | "simple"
  | "logoff"
  | "power"
  | "info"
  | "volume"
  | "start";

const Icon = ({ name }: { name: IconName }) => {
  switch (name) {
    case "about":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="4" y="8" width="40" height="32" rx="3" fill="#2c6bd6" />
          <rect x="6" y="10" width="36" height="28" rx="2" fill="#f4f7fd" />
          <circle cx="17" cy="21" r="5" fill="#c88a5a" />
          <path d="M9 33 C9 27 25 27 25 33 Z" fill="#2c6bd6" />
          <rect x="28" y="17" width="11" height="2.5" rx="1" fill="#7f94b8" />
          <rect x="28" y="22" width="11" height="2.5" rx="1" fill="#7f94b8" />
          <rect x="28" y="27" width="8" height="2.5" rx="1" fill="#7f94b8" />
        </svg>
      );
    case "services":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M6 20 L24 8 L42 20 V40 H6 Z" fill="#e8e2c8" stroke="#8a7d50" strokeWidth="1.5" />
          <path d="M3 21 L24 6 L45 21" fill="none" stroke="#b5432a" strokeWidth="4" strokeLinejoin="round" />
          <rect x="19" y="26" width="10" height="14" fill="#3b6fd8" />
          <rect x="10" y="25" width="6" height="6" fill="#9cc8f5" stroke="#8a7d50" />
          <rect x="32" y="25" width="6" height="6" fill="#9cc8f5" stroke="#8a7d50" />
        </svg>
      );
    case "experience":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M18 12 V9 A3 3 0 0 1 21 6 H27 A3 3 0 0 1 30 9 V12" fill="none" stroke="#5a3a1a" strokeWidth="3" />
          <rect x="5" y="12" width="38" height="28" rx="4" fill="#a0612b" />
          <rect x="5" y="12" width="38" height="12" rx="4" fill="#c27b3c" />
          <rect x="5" y="22" width="38" height="3" fill="#7a4518" />
          <rect x="20" y="20" width="8" height="8" rx="1.5" fill="#f2c94c" stroke="#7a4518" />
        </svg>
      );
    case "skills":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="6" y="18" width="36" height="22" rx="3" fill="#c0392b" />
          <rect x="6" y="18" width="36" height="8" rx="3" fill="#e05545" />
          <path d="M16 18 V13 A3 3 0 0 1 19 10 H29 A3 3 0 0 1 32 13 V18" fill="none" stroke="#7b1f16" strokeWidth="3" />
          <rect x="20" y="24" width="8" height="6" rx="1" fill="#d9d9d9" stroke="#7b1f16" />
          <path d="M34 6 L42 14 L38 18 L30 10 Z" fill="#9aa4b1" />
        </svg>
      );
    case "projects":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M4 12 A2 2 0 0 1 6 10 H18 L22 14 H42 A2 2 0 0 1 44 16 V38 A2 2 0 0 1 42 40 H6 A2 2 0 0 1 4 38 Z" fill="#d9a520" />
          <path d="M4 18 H44 V38 A2 2 0 0 1 42 40 H6 A2 2 0 0 1 4 38 Z" fill="#f5c542" />
          <path d="M4 18 H44" stroke="#fde49a" strokeWidth="1.5" />
        </svg>
      );
    case "pictures":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M4 12 A2 2 0 0 1 6 10 H18 L22 14 H42 A2 2 0 0 1 44 16 V38 A2 2 0 0 1 42 40 H6 A2 2 0 0 1 4 38 Z" fill="#d9a520" />
          <path d="M4 18 H44 V38 A2 2 0 0 1 42 40 H6 A2 2 0 0 1 4 38 Z" fill="#f5c542" />
          <path d="M4 18 H44" stroke="#fde49a" strokeWidth="1.5" />
          <g transform="rotate(-8 27 29)">
            <rect x="15" y="19" width="24" height="18" fill="#fff" stroke="#8a8a8a" strokeWidth="1" />
            <rect x="17" y="21" width="20" height="13" fill="#7ec0f2" />
            <path d="M17 34 L23 26 L28 31 L31 28 L37 34 Z" fill="#3f9a3a" />
            <circle cx="32" cy="24.5" r="2" fill="#ffe066" />
          </g>
        </svg>
      );
    case "project":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="6" y="8" width="36" height="32" rx="2" fill="#fff" stroke="#7f9db9" strokeWidth="2" />
          <path d="M10 34 L19 22 L26 30 L31 25 L38 34 Z" fill="#4caf50" />
          <circle cx="31" cy="16" r="4" fill="#f5c542" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="4" y="11" width="40" height="27" rx="3" fill="#f2f2f2" stroke="#8a8a8a" strokeWidth="1.5" />
          <path d="M5 13 L24 28 L43 13" fill="none" stroke="#3b6fd8" strokeWidth="2.5" />
          <path d="M5 37 L19 24 M43 37 L29 24" stroke="#b5b5b5" strokeWidth="1.5" />
        </svg>
      );
    case "cv":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M10 4 H30 L40 14 V44 H10 Z" fill="#fff" stroke="#8a8a8a" strokeWidth="1.5" />
          <path d="M30 4 V14 H40" fill="#e6e6e6" stroke="#8a8a8a" strokeWidth="1.5" />
          <rect x="6" y="24" width="26" height="13" rx="2" fill="#d32f2f" />
          <text x="19" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="Tahoma, sans-serif">PDF</text>
        </svg>
      );
    case "readme":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="9" y="6" width="30" height="38" rx="1" fill="#fff" stroke="#7f9db9" strokeWidth="1.5" />
          <rect x="9" y="6" width="30" height="7" fill="#3b6fd8" />
          {[18, 23, 28, 33, 38].map((y) => (
            <rect key={y} x="13" y={y} width={y === 38 ? 14 : 22} height="2" fill="#8c8c8c" />
          ))}
        </svg>
      );
    case "recycle":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M11 12 H37 L34 43 H14 Z" fill="#cfe3f3" stroke="#5b7fa6" strokeWidth="1.5" />
          <ellipse cx="24" cy="12" rx="13" ry="4" fill="#e8f2fb" stroke="#5b7fa6" strokeWidth="1.5" />
          <path d="M19 22 L24 18 L29 22 M24 18 V34 M18 34 H30" fill="none" stroke="#2e8b57" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "themes":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="4" y="8" width="40" height="28" rx="2" fill="#24569d" />
          <rect x="7" y="11" width="34" height="22" fill="#5aa0e6" />
          <path d="M7 27 C16 20 28 20 41 25 V33 H7 Z" fill="#4caf2f" />
          <rect x="18" y="36" width="12" height="4" fill="#8a8a8a" />
          <rect x="12" y="40" width="24" height="3" rx="1" fill="#b5b5b5" />
        </svg>
      );
    case "simple":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M10 4 H30 L40 14 V44 H10 Z" fill="#fff" stroke="#7f9db9" strokeWidth="1.5" />
          {[18, 23, 28, 33].map((y) => (
            <rect key={y} x="15" y={y} width="20" height="2" fill="#3b6fd8" />
          ))}
        </svg>
      );
    case "logoff":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#f0a830" stroke="#fff" strokeWidth="2" />
          <circle cx="20" cy="24" r="7" fill="none" stroke="#fff" strokeWidth="3.5" />
          <path d="M27 24 H38 M34 24 V30" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case "power":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#e04a2a" stroke="#fff" strokeWidth="2" />
          <path d="M17 15 A12 12 0 1 0 31 15" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M24 10 V24" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case "info":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <circle cx="24" cy="24" r="20" fill="#2c6bd6" stroke="#fff" strokeWidth="2" />
          <circle cx="24" cy="14" r="3" fill="#fff" />
          <rect x="21" y="20" width="6" height="16" rx="2" fill="#fff" />
        </svg>
      );
    case "volume":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="M8 18 H16 L28 8 V40 L16 30 H8 Z" fill="#fff" />
          <path d="M33 16 C37 20 37 28 33 32 M37 11 C44 18 44 30 37 37" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "start":
      return (
        <svg viewBox="0 0 48 48" aria-hidden>
          <circle cx="24" cy="24" r="20" fill="#fff" />
          <path d="M16 12 V36 H33" fill="none" stroke="#2f7d24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="33" cy="15" r="4" fill="#ff7b1c" />
        </svg>
      );
  }
};

export default Icon;
