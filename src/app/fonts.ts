import localFont from "next/font/local";

/** Text and titles: one variable file for every weight. */
export const sans = localFont({
  src: "./fonts/onest-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-onest",
  display: "swap",
});

/** Slogan and page headlines only. */
export const display = localFont({
  src: "./fonts/fraunces-display-latin.woff2",
  weight: "460",
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
