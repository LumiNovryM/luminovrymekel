import { VT323 } from "next/font/google";

/** Font bitmap ala terminal VT, hanya diunduh saat tema Terminal dibuka */
export const vt = VT323({
  variable: "--font-vt",
  weight: "400",
  subsets: ["latin"],
});
