import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono, Noto_Sans } from "next/font/google";
import MotionProvider from "@/lib/motion/motion-provider";
import { portfolio } from "@/content/portfolio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

const noto = Noto_Sans({
  variable: "--font-notosans",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  weight: ["200", "300", "600", "700"],
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  weight: ["400", "700"],
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: portfolio.profile.name,
  description: `Portfolio ${portfolio.profile.name} · ${portfolio.profile.role}`,
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${noto.variable} ${interTight.variable} ${mono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
};

export default RootLayout;
