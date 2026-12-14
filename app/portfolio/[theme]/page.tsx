import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio } from "@/content/portfolio";
import ThemeSwitcher from "@/components/theme/theme-switcher";
import RememberTheme from "@/lib/theme/remember-theme";
import ThemeRenderer from "@/themes/theme-renderer";
import { THEME_IDS, getTheme, isThemeId } from "@/themes/registry";

// Hanya tema yang terdaftar yang valid; sisanya 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return THEME_IDS.map((theme) => ({ theme }));
}

export async function generateMetadata(
  props: PageProps<"/portfolio/[theme]">,
): Promise<Metadata> {
  const { theme } = await props.params;
  if (!isThemeId(theme)) return {};
  return {
    title: `${portfolio.profile.name} · ${getTheme(theme).name}`,
  };
}

const ThemePage = async (props: PageProps<"/portfolio/[theme]">) => {
  const { theme } = await props.params;
  if (!isThemeId(theme)) notFound();

  return (
    <>
      <RememberTheme themeId={theme} />
      <ThemeRenderer themeId={theme} data={portfolio} />
      {getTheme(theme).switcher !== "none" && (
        <ThemeSwitcher currentTheme={theme} position={getTheme(theme).switcher === "top-right" ? "top-right" : "bottom-right"} />
      )}
    </>
  );
};

export default ThemePage;
