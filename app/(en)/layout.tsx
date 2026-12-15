import type { Metadata, Viewport } from "next";
import RootDocument from "@/components/document/root-document";
import { baseMetadata } from "@/lib/seo/site";

export const metadata: Metadata = baseMetadata("en");

export const viewport: Viewport = {
  themeColor: "#06052a",
};

/** Root layout versi Inggris: /, /simple, /portfolio/[theme]. */
const EnglishLayout = ({ children }: { children: React.ReactNode }) => (
  <RootDocument locale="en">{children}</RootDocument>
);

export default EnglishLayout;
