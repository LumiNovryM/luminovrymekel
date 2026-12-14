import type { Metadata } from "next";
import { getPortfolio } from "@/content";
import ThemeSwitcher from "@/components/theme/theme-switcher";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/locale";
import RememberTheme from "@/lib/theme/remember-theme";
import ThemeRenderer from "@/themes/theme-renderer";
import { getTheme, type ThemeId } from "@/themes/registry";

/**
 * Isi halaman /portfolio/[theme] dan /id/portfolio/[theme].
 * Rutenya cuma menentukan bahasa, sisanya sama.
 */
export function themePageMetadata(themeId: ThemeId, locale: Locale): Metadata {
  const data = getPortfolio(locale);
  return {
    title: `${data.profile.name} · ${getTheme(themeId).name}`,
    description: data.profile.tagline,
    alternates: {
      languages: {
        en: `/portfolio/${themeId}`,
        id: `/id/portfolio/${themeId}`,
      },
    },
  };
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
