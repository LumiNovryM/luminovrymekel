import type { Metadata, Viewport } from "next";
import RootDocument from "@/components/document/root-document";
import { baseMetadata } from "@/lib/seo/site";

export const metadata: Metadata = baseMetadata("id");

export const viewport: Viewport = {
  themeColor: "#06052a",
};

/** Root layout versi Indonesia: semua halaman di bawah /id. */
const IndonesianLayout = ({ children }: { children: React.ReactNode }) => (
  <RootDocument locale="id">{children}</RootDocument>
);

export default IndonesianLayout;
