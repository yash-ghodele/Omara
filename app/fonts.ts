import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";

export const lato = localFont({
  src: [
    {
      path: "../public/fonts/Lato-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Lato-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Lato-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/Lato-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["italic", "normal"],
  variable: "--font-display",
  display: "swap",
});
