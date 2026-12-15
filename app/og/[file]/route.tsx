import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@/lib/i18n/locale";
import { renderOgImage } from "@/lib/seo/og-image";

/**
 * Gambar preview link per bahasa: /og/en.png dan /og/id.png.
 * Dibuat sekali saat build (statis), dipakai OpenGraph, Twitter, dan JSON-LD.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ file: `${locale}.png` }));
}

export async function GET(
  _request: Request,
  context: RouteContext<"/og/[file]">,
) {
  const { file } = await context.params;
  const locale = file.replace(/\.png$/, "");
  if (!isLocale(locale)) notFound();
  return renderOgImage(locale);
}
