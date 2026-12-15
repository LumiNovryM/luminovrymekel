import type { MetadataRoute } from "next";
import { LOCALES, type Locale } from "@/lib/i18n/locale";
import { absoluteUrl, ogImagePath } from "@/lib/seo/site";
import { THEMES, simpleHref, themeHref, type ThemeId } from "@/themes/registry";

/** Tanggal build = tanggal terakhir isi situs berubah (situsnya statis). */
const LAST_MODIFIED = new Date();

/** Tema favorit dapat prioritas sedikit lebih tinggi. */
const THEME_PRIORITY: Partial<Record<ThemeId, number>> = { dune: 0.8 };

function localized(
  hrefFor: (locale: Locale) => string,
  priority: number,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, absoluteUrl(hrefFor(locale))]),
  );
  return LOCALES.map((locale) => ({
    url: absoluteUrl(hrefFor(locale)),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority,
    alternates: { languages },
  }));
}

/** /sitemap.xml: semua halaman yang boleh diindeks, lengkap dengan hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl(ogImagePath("en"))],
    },
    ...localized(simpleHref, 0.9),
    ...THEMES.flatMap((theme) =>
      localized(
        (locale) => themeHref(theme.id, locale),
        THEME_PRIORITY[theme.id] ?? 0.6,
      ),
    ),
  ];
}
