import type { Metadata } from "next";
import { getPortfolio } from "@/content";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locale";

/**
 * Semua pengaturan SEO di satu tempat: alamat situs, judul, deskripsi,
 * keyword, dan helper metadata per halaman.
 *
 * Kalau nanti pakai domain sendiri, cukup isi NEXT_PUBLIC_SITE_URL
 * di Vercel (mis. https://luminovrymekel.com). Canonical, sitemap,
 * robots, OpenGraph, dan JSON-LD otomatis ikut.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://luminovrymekel.vercel.app"
).replace(/\/+$/, "");

/** URL lengkap dari path, mis. "/simple" -> "https://.../simple". */
export function absoluteUrl(path = "/") {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Gambar preview link per bahasa, dibuat di app/og/[file]/route.tsx. */
export function ogImagePath(locale: Locale) {
  return `/og/${locale}.png`;
}

export const OG_IMAGE_ALT: Record<Locale, string> = {
  en: "Lumi Novri Meckel · freelance web developer & .NET consultant, Depok, Indonesia",
  id: "Lumi Novri Meckel · developer freelance & konsultan .NET, Depok, Indonesia",
};

function ogImages(locale: Locale) {
  return [
    {
      url: ogImagePath(locale),
      width: 1200,
      height: 630,
      alt: OG_IMAGE_ALT[locale],
      type: "image/png",
    },
  ];
}

/** Kode bahasa OpenGraph. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  id: "id_ID",
};

type SeoCopy = {
  /** Judul halaman utama, tampil apa adanya (tanpa template). */
  title: string;
  /** Akhiran judul halaman lain: "%s · <siteName>". */
  siteName: string;
  /** Deskripsi utama, maks ~160 karakter supaya tidak dipotong Google. */
  description: string;
  /** Deskripsi versi simpel / resume. */
  resumeTitle: string;
  resumeDescription: string;
  /** Judul halaman tema, mis. "Dune theme". */
  themeTitle: (themeName: string) => string;
  themeDescription: (themeTagline: string) => string;
  /** Nama "bisnis" untuk JSON-LD ProfessionalService. */
  serviceName: string;
  keywords: string[];
};

const NAME = getPortfolio(DEFAULT_LOCALE).profile.name;

export const SEO: Record<Locale, SeoCopy> = {
  en: {
    title: `${NAME} · Freelance Web Developer & .NET Consultant`,
    siteName: NAME,
    description:
      "Freelance web developer and .NET consultant in Depok, Indonesia. Websites, web scraping, Stata data work, QGIS maps, AI agents and database tuning.",
    resumeTitle: "Resume & freelance services",
    resumeDescription:
      "Resume of Lumi Novri Meckel, software consultant and .NET developer in Depok, Indonesia. Freelance web apps, scraping, data, GIS maps, AI agents and UI/3D.",
    themeTitle: (themeName) => `Portfolio · ${themeName} theme`,
    themeDescription: (tagline) =>
      `${tagline} The portfolio of Lumi Novri Meckel, freelance web developer and .NET consultant in Depok, Indonesia.`,
    serviceName: `${NAME} · Freelance software & data services`,
    keywords: [
      "Lumi Novri Meckel",
      "freelance web developer Indonesia",
      "freelance web developer Depok",
      ".NET developer",
      "ASP.NET Core developer",
      "Next.js developer",
      "software consultant",
      "web scraping service",
      "Python web scraping",
      "Stata data analysis",
      "QGIS map maker",
      "AI agent developer",
      "database tuning SQL Server",
      "UI/UX designer",
      "Blender 3D mockup",
      "hire freelance developer Indonesia",
    ],
  },
  id: {
    title: `${NAME} · Jasa Pembuatan Website & Developer Freelance Depok`,
    siteName: NAME,
    description:
      "Developer freelance di Depok: jasa pembuatan website & web app, web scraping, olah data Stata/Excel, peta QGIS, AI agent, joki tugas, desain UI/3D, dan database.",
    resumeTitle: "CV & layanan freelance",
    resumeDescription:
      "CV Lumi Novri Meckel, software consultant dan developer .NET di Depok. Terima jasa website, scraping, olah data, peta GIS, AI agent, joki tugas, dan UI/3D.",
    themeTitle: (themeName) => `Portfolio · tema ${themeName}`,
    themeDescription: (tagline) =>
      `${tagline} Portfolio Lumi Novri Meckel, developer freelance dan konsultan .NET di Depok, Indonesia.`,
    serviceName: `${NAME} · Jasa software & data freelance`,
    keywords: [
      "Lumi Novri Meckel",
      "jasa pembuatan website",
      "jasa pembuatan website Depok",
      "jasa web developer freelance",
      "developer freelance Indonesia",
      "jasa web scraping",
      "jasa olah data Stata",
      "jasa olah data Excel",
      "jasa pembuatan peta QGIS",
      "jasa peta GIS",
      "jasa AI agent chatbot",
      "joki tugas pemrograman",
      "joki tugas dokumen Word Excel",
      "jasa desain UI/UX",
      "jasa render 3D Blender",
      "jasa tuning database",
      "developer .NET",
    ],
  },
};

/**
 * Path yang setara di tiap bahasa. Dipakai untuk canonical dan hreflang,
 * jadi Google tahu /simple dan /id/simple adalah halaman yang sama
 * dalam bahasa berbeda.
 */
export type LocalizedPaths = Partial<Record<Locale, string>>;

type PageMetadataInput = {
  locale: Locale;
  paths: LocalizedPaths;
  /** Judul pendek, nanti jadi "<title> · <nama>" lewat template layout. */
  title?: string;
  /** Judul utuh tanpa template (untuk halaman utama). */
  absoluteTitle?: string;
  description: string;
  /** Default true. False = noindex, tetap follow link. */
  index?: boolean;
};

/**
 * Metadata lengkap satu halaman: canonical, hreflang, OpenGraph, Twitter.
 * Gambar OG diambil otomatis dari file opengraph-image di layout.
 */
export function pageMetadata({
  locale,
  paths,
  title,
  absoluteTitle,
  description,
  index = true,
}: PageMetadataInput): Metadata {
  const copy = SEO[locale];
  const canonical = paths[locale] ?? "/";
  const languages: Record<string, string> = {};
  for (const [lang, path] of Object.entries(paths)) {
    if (path) languages[lang] = path;
  }
  languages["x-default"] = paths[DEFAULT_LOCALE] ?? canonical;

  const resolvedTitle = absoluteTitle ?? `${title} · ${copy.siteName}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      siteName: copy.siteName,
      title: resolvedTitle,
      description,
      url: canonical,
      locale: OG_LOCALE[locale],
      alternateLocale: Object.keys(paths)
        .filter((lang) => lang !== locale)
        .map((lang) => OG_LOCALE[lang as Locale]),
      images: ogImages(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: ogImages(locale),
    },
    robots: index
      ? undefined
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

/**
 * Metadata dasar untuk root layout tiap bahasa. Halaman tetap
 * mengisi canonical/hreflang sendiri lewat pageMetadata().
 */
export function baseMetadata(locale: Locale): Metadata {
  const copy = SEO[locale];
  const { profile } = getPortfolio(locale);
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: copy.title, template: `%s · ${copy.siteName}` },
    description: copy.description,
    applicationName: copy.siteName,
    keywords: copy.keywords,
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    formatDetection: { telephone: false, address: false, email: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: copy.siteName,
      title: copy.title,
      description: copy.description,
      locale: OG_LOCALE[locale],
      images: ogImages(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: ogImages(locale),
    },
    verification: {
      ...(googleVerification ? { google: googleVerification } : {}),
      ...(bingVerification
        ? { other: { "msvalidate.01": bingVerification } }
        : {}),
    },
  };
}
