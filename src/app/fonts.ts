import { Cairo, Geist, Plus_Jakarta_Sans } from "next/font/google";

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  // Only the Arabic locale uses Cairo; don't make English visitors preload its files.
  preload: false,
});

export const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const fontVariables = `${geistSans.variable} ${cairo.variable} ${plusJakarta.variable}`;
