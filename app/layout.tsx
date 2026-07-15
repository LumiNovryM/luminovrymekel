import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal"],
});

export const metadata: Metadata = {
  title: "Lumi Novri Meckel",
  description: "Portfolio Profile Lumi Novri Meckel",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      
      <body className="min-h-full flex flex-col -mt-20">{children}</body>
    </html>
  )
}

export default RootLayout;