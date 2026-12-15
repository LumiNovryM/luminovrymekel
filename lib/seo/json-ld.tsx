import { getPortfolio } from "@/content";
import type { Locale } from "@/lib/i18n/locale";
import { SEO, SITE_URL, absoluteUrl, ogImagePath } from "./site";

/**
 * Structured data (schema.org) supaya Google paham siapa pemilik situs,
 * apa saja layanannya, dan akun mana yang resmi (GitHub, LinkedIn).
 *
 * Sengaja TIDAK memuat nomor telepon, alamat jalan, handle Threads,
 * atau nama klien.
 */

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#service`;

const LANGUAGE_TAG: Record<Locale, string> = { en: "en", id: "id" };

function siteGraph(locale: Locale) {
  const data = getPortfolio(locale);
  const { profile, socials, services, skills } = data;
  const copy = SEO[locale];

  const sameAs = socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href);

  const address = {
    "@type": "PostalAddress",
    addressLocality: "Depok",
    addressRegion: "Jawa Barat",
    addressCountry: "ID",
  };

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: SITE_URL,
    image: absoluteUrl(ogImagePath(locale)),
    jobTitle: profile.role,
    description: profile.summary,
    email: `mailto:${profile.email}`,
    address,
    sameAs,
    knowsLanguage: ["id", "en"],
    knowsAbout: [
      ...services.map((service) => service.title),
      ...skills.flatMap((category) =>
        category.skills.slice(0, 6).map((skill) => skill.name),
      ),
    ],
  };

  const service = {
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    name: copy.serviceName,
    description: copy.description,
    url: SITE_URL,
    image: absoluteUrl(ogImagePath(locale)),
    email: profile.email,
    address,
    founder: { "@id": PERSON_ID },
    areaServed: [
      { "@type": "City", name: "Depok" },
      { "@type": "City", name: "Jakarta" },
      { "@type": "Country", name: "Indonesia" },
      "Worldwide",
    ],
    availableLanguage: ["Indonesian", "English"],
    knowsAbout: services.flatMap((item) => item.tools),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "id" ? "Layanan freelance" : "Freelance services",
      itemListElement: services.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
          provider: { "@id": PERSON_ID },
          areaServed: "Worldwide",
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: copy.siteName,
    url: SITE_URL,
    description: copy.description,
    inLanguage: ["en", "id"],
    publisher: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  };

  return [website, person, service];
}

function toScript(data: object) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data });
  // "<" di-escape supaya teks di data tidak bisa menutup tag <script>.
  return { __html: json.replace(/</g, "\\u003c") };
}

/** Graph situs (WebSite, Person, ProfessionalService). Dipasang di root layout. */
const JsonLd = ({ locale }: { locale: Locale }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={toScript({ "@graph": siteGraph(locale) })}
  />
);

/**
 * Tandai halaman sebagai profil utama pemilik situs (dipakai di versi simpel).
 * Merujuk Person dan WebSite di graph root layout lewat @id.
 */
export const ProfilePageJsonLd = ({
  locale,
  path,
  name,
  description,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
}) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={toScript({
      "@type": "ProfilePage",
      "@id": `${absoluteUrl(path)}#page`,
      url: absoluteUrl(path),
      name,
      description,
      inLanguage: LANGUAGE_TAG[locale],
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    })}
  />
);

export default JsonLd;
