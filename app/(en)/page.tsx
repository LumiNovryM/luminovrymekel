import type { Metadata } from "next";
import Entry from "@/components/entry/entry";
import CrawlSummary from "@/components/seo/crawl-summary";
import { getPortfolio } from "@/content";
import { SEO, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  paths: { en: "/" },
  absoluteTitle: SEO.en.title,
  description: SEO.en.description,
});

/**
 * Halaman pertama: pilih bahasa -> intro sinematik (bisa di-skip) -> character select.
 * CrawlSummary = versi teks dari halaman ini untuk mesin pencari & screen reader.
 */
const Home = () => {
  return (
    <>
      <CrawlSummary locale="en" />
      <Entry profiles={{ en: getPortfolio("en").profile, id: getPortfolio("id").profile }} />
    </>
  );
};

export default Home;
