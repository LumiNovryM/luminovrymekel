import { getPortfolio } from "@/content";
import type { Locale } from "@/lib/i18n/locale";
import { THEMES, simpleHref, themeHref } from "@/themes/registry";

const COPY = {
  en: {
    services: "Freelance services",
    themes: "Choose how to view the portfolio",
    simple: "Simple version: resume and services",
    theme: "theme",
  },
  id: {
    services: "Layanan freelance",
    themes: "Pilih cara melihat portfolio",
    simple: "Versi simpel: CV dan layanan",
    theme: "tema",
  },
} satisfies Record<Locale, Record<string, string>>;

/**
 * Ringkasan teks untuk halaman pertama (/).
 *
 * Halaman pertama isinya intro sinematik yang dirender di browser, jadi
 * HTML awalnya hampir kosong. Ringkasan ini dirender di server, disembunyikan
 * secara visual (sr-only) tapi tetap terbaca screen reader dan mesin pencari.
 * Isinya sama dengan yang tampil di intro dan character select, bukan teks
 * tersembunyi khusus SEO, plus link ke semua halaman yang bisa diindeks.
 * Dipakai juga di tema yang isinya baru muncul setelah interaksi
 * (Windows XP, Terminal), lihat crawlSummary di themes/registry.ts.
 */
const CrawlSummary = ({
  locale,
  withHeading = true,
}: {
  locale: Locale;
  /** False kalau halaman sudah punya <h1> sendiri (halaman tema). */
  withHeading?: boolean;
}) => {
  const { profile, services } = getPortfolio(locale);
  const t = COPY[locale];
  return (
    <div className="sr-only">
      {withHeading && (
        <h1>
          {profile.name} · {profile.role}
        </h1>
      )}
      <p>{profile.tagline}</p>
      <p>{profile.summary}</p>
      <p>
        {profile.location} · {profile.availability}
      </p>
      <h2>{t.services}</h2>
      <ul>
        {services.map((service) => (
          <li key={service.id}>
            <strong>{service.title}</strong>: {service.description}
          </li>
        ))}
      </ul>
      <h2>{t.themes}</h2>
      <nav>
        <ul>
          <li>
            <a href={simpleHref(locale)}>{t.simple}</a>
          </li>
          {THEMES.map((theme) => (
            <li key={theme.id}>
              <a href={themeHref(theme.id, locale)}>
                {theme.name} {t.theme}: {theme.tagline[locale]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default CrawlSummary;
