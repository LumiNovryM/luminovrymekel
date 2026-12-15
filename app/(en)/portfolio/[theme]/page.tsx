import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThemePage, { themePageMetadata } from "@/components/theme/theme-page";
import { THEME_IDS, isThemeId } from "@/themes/registry";

// Hanya tema yang terdaftar yang valid; sisanya 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return THEME_IDS.map((theme) => ({ theme }));
}

export async function generateMetadata(props: PageProps<"/portfolio/[theme]">): Promise<Metadata> {
  const { theme } = await props.params;
  if (!isThemeId(theme)) return {};
  return themePageMetadata(theme, "en");
}

/** Versi Inggris (default). Versi Indonesia ada di /id/portfolio/[theme]. */
const ThemePageEn = async (props: PageProps<"/portfolio/[theme]">) => {
  const { theme } = await props.params;
  if (!isThemeId(theme)) notFound();
  return <ThemePage themeId={theme} locale="en" />;
};

export default ThemePageEn;
