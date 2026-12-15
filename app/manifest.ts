import type { MetadataRoute } from "next";
import { getPortfolio } from "@/content";
import { SEO } from "@/lib/seo/site";

/** /manifest.webmanifest: nama dan warna situs saat disimpan ke home screen. */
export default function manifest(): MetadataRoute.Manifest {
  const { profile } = getPortfolio("en");
  return {
    name: SEO.en.title,
    short_name: profile.name,
    description: SEO.en.description,
    start_url: "/",
    display: "standalone",
    background_color: "#06052a",
    theme_color: "#06052a",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
