import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

export const metadata: Metadata = {
  title: "Page Not Found | QwickSite",
  robots: { index: false, follow: true },
};

// Rendered inside app/[locale]/layout.tsx, which already provides <html>/<body>.
export default function NotFound() {
  return <NotFoundContent />;
}
