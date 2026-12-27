import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  generator: "Powered By QRFDS",
  title: {
    default: "Ecommerce Website Builder in Egypt | QwickSite",
    template: "%s",
  },
  description:
    "QwickSite is an ecommerce website builder in Egypt and MENA. Launch an Arabic or English online store with cash on delivery, WhatsApp selling, and a free plan.",
  applicationName: "QwickSite",
  keywords: [
    "QwickSite",
    "ecommerce website builder Egypt",
    "website builder Egypt",
    "AI website builder",
    "ecommerce platform",
    "online store builder",
    "Arabic website builder",
    "Egypt",
    "MENA",
  ],
  authors: [{ name: "QwickSite Team", url: "/humans.txt" }],
  creator: "QwickSite",
  publisher: "QwickSite",
  openGraph: {
    type: "website",
    siteName: "QwickSite",
    url: SITE_URL,
  },
  verification:
    process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
      ? {
          ...(process.env.GOOGLE_SITE_VERIFICATION
            ? { google: process.env.GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(process.env.BING_SITE_VERIFICATION
            ? {
                other: {
                  "msvalidate.01": process.env.BING_SITE_VERIFICATION,
                },
              }
            : {}),
        }
      : undefined,
  icons: {
    icon: "/qwicksite.ico",
    shortcut: "/qwicksite.ico",
    apple: "/apple-touch-icon.png",
  },
};

// The <html> shell lives in app/[locale]/layout.tsx (and app/not-found.tsx), where the locale comes from
// the route params. Reading it here with getLocale() forced every page into per-request rendering
// (Cache-Control: no-store), so no page could be prerendered or cached at the edge.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
