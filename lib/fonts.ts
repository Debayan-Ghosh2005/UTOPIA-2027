import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-euphoria",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-dm",
  display: "swap",
});

export const SKIN_FONT_CLASSES = [bricolage.variable, dmSans.variable].join(" ");
