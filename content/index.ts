import type { Locale } from "@/lib/i18n/locale";
import { portfolio } from "./portfolio";
import { portfolioId } from "./portfolio.id";
import type { Portfolio } from "./types";

/** Data portfolio sesuai bahasa. */
export function getPortfolio(locale: Locale): Portfolio {
  return locale === "id" ? portfolioId : portfolio;
}
