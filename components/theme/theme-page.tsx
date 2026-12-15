import type { Metadata } from "next";
import { getPortfolio } from "@/content";
import CrawlSummary from "@/components/seo/crawl-summary";
import ThemeSwitcher from "@/components/theme/theme-switcher";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/locale";
import RememberTheme from "@/lib/theme/remember-theme";
import ThemeRenderer from "@/themes/theme-renderer";
import { getTheme, themeHref, type ThemeId } from "@/themes/registry";
import { SEO, pageMetadata } from "@/lib/seo/site";

/**
 * Isi halaman /portfolio/[theme] dan /id/portfolio/[theme].
 * Rutenya cuma menentukan bahasa, sisanya sama.
 */
export function themePageMetadata(themeId: ThemeId, locale: Locale): Metadata {
  const theme = getTheme(themeId);
  const copy = SEO[locale];
  return pageMetadata({
    locale,
    paths: { en: themeHref(themeId, "en"), id: themeHref(themeId, "id") },
    title: copy.themeTitle(theme.name),
    description: copy.themeDescription(theme.tagline[locale]),
  });
}

const ThemePage = ({
  themeId,
  locale,
}: {
  themeId: ThemeId;
  locale: Locale;
}) => {
  const theme = getTheme(themeId);
  return (
    <LocaleProvider locale={locale}>
      {theme.crawlSummary && (
        <CrawlSummary locale={locale} withHeading={false} />
      )}
      <RememberTheme themeId={themeId} />
      <ThemeRenderer themeId={themeId} data={getPortfolio(locale)} />
      {theme.switcher !== "none" && (
        <ThemeSwitcher
          currentTheme={themeId}
          position={
            theme.switcher === "top-right" ? "top-right" : "bottom-right"
          }
        />
      )}
    </LocaleProvider>
  );
};

export default ThemePage;
