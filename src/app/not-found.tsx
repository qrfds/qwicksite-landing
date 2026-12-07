import type { Metadata } from "next";
import DocumentShell from "@/components/layout/DocumentShell";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

export const metadata: Metadata = {
  title: "Page Not Found | QwickSite",
  robots: { index: false, follow: true },
};

// Rendered for URLs outside app/[locale] (and unknown locales). The root layout passes children
// through, so this page brings its own <html>/<body> shell.
export default function NotFound() {
  return (
    <DocumentShell locale="en">
      <NotFoundContent />
    </DocumentShell>
  );
}
