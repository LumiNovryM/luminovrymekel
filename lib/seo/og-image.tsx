import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPortfolio } from "@/content";
import type { Locale } from "@/lib/i18n/locale";
import { SITE_URL } from "./site";

/**
 * Gambar preview link (WhatsApp, LinkedIn, X, Threads, Google Discover).
 * Gaya tema Dune: navy dingin, tipografi tipis, label mono, art engraving biru
 * milik sendiri di sisi kanan. Font & art di-bundle di lib/seo/assets supaya
 * build tidak bergantung ke jaringan.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const NAVY = "#06052a";
const BLUE = "#2a22ff";
const INK = "#ececf6";
const MUTED = "#8d8cb8";

const COPY = {
  en: {
    label: "// FREELANCE · DEPOK, INDONESIA",
    role: "Web developer · .NET consultant",
    services: [
      "Websites & web apps",
      "Web scraping",
      "Data & Stata",
      "QGIS maps",
      "AI agents",
      "UI/UX & 3D",
    ],
  },
  id: {
    label: "// FREELANCE · DEPOK, INDONESIA",
    role: "Jasa website · konsultan .NET",
    services: [
      "Website & web app",
      "Web scraping",
      "Olah data Stata",
      "Peta QGIS",
      "AI agent",
      "UI/UX & 3D",
    ],
  },
} satisfies Record<Locale, { label: string; role: string; services: string[] }>;

const asset = (file: string) => join(process.cwd(), "lib/seo/assets", file);

export async function renderOgImage(locale: Locale) {
  const [oswaldLight, oswaldMedium, mono, art] = await Promise.all([
    readFile(asset("Oswald-Light.ttf")),
    readFile(asset("Oswald-Medium.ttf")),
    readFile(asset("JetBrainsMono-Regular.ttf")),
    readFile(asset("og-art.jpg"), "base64"),
  ]);
  const { profile } = getPortfolio(locale);
  const t = COPY[locale];
  const [firstName, ...rest] = profile.name.split(" ");
  const host = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: NAVY,
          color: INK,
          position: "relative",
        }}
      >
        {/* Art di kanan, memudar ke navy di sisi kiri. ImageResponse butuh <img> biasa. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${art}`}
          width={540}
          height={630}
          alt=""
          style={{ position: "absolute", right: 0, top: 0 }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 540,
            height: 630,
            display: "flex",
            backgroundImage: `linear-gradient(90deg, ${NAVY} 0%, rgba(6,5,42,0.55) 30%, rgba(6,5,42,0) 60%)`,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: 760,
            height: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Mono",
              fontSize: 20,
              letterSpacing: 2,
              color: MUTED,
            }}
          >
            {t.label}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Oswald",
                fontWeight: 300,
                fontSize: 104,
                lineHeight: 0.95,
                letterSpacing: -1,
                textTransform: "uppercase",
              }}
            >
              <span>{firstName}</span>
              <span>{rest.join(" ")}</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: 28,
                fontFamily: "Oswald",
                fontWeight: 500,
                fontSize: 30,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              <div
                style={{ width: 48, height: 3, background: BLUE, marginRight: 18 }}
              />
              {t.role}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontFamily: "Mono",
                fontSize: 19,
                color: INK,
                maxWidth: 640,
              }}
            >
              {t.services.map((service, index) => (
                <span key={service} style={{ display: "flex", marginBottom: 6 }}>
                  {service}
                  {index < t.services.length - 1 && (
                    <span style={{ color: BLUE, margin: "0 12px" }}>/</span>
                  )}
                </span>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontFamily: "Mono",
                fontSize: 18,
                color: MUTED,
              }}
            >
              {`// ${host}`}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Oswald", data: oswaldLight, weight: 300, style: "normal" },
        { name: "Oswald", data: oswaldMedium, weight: 500, style: "normal" },
        { name: "Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
