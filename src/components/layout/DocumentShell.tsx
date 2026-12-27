import Analytics from "@/components/analytics/Analytics";
import CampaignLinks from "@/components/analytics/CampaignLinks";
import ScrollToTop from "@/components/analytics/ScrollToTop";
import { ThemeProvider } from "@/components/theme-provider";
import { fontVariables } from "@/app/fonts";

// The <html>/<body> shell shared by app/[locale]/layout.tsx and the root app/not-found.tsx.
// It takes the locale as a prop instead of reading request headers, so pages stay prerenderable.
export default function DocumentShell({
  locale,
  children,
}: Readonly<{
  locale: string;
  children: React.ReactNode;
}>) {
  const isArabic = locale === "ar";
  const skipLabel = isArabic ? "تخطي إلى المحتوى" : "Skip to content";

  return (
    <html lang={locale} dir={isArabic ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <link rel="describedby" href="/llms-full.txt" type="text/markdown" />
        <link rel="author" href="/humans.txt" type="text/plain" />
        <link rel="help" href="/ai.txt" type="text/plain" />
      </head>
      <body className={`${fontVariables} antialiased`} suppressHydrationWarning={true}>
        <a href="#main-content" className="skip-to-content">
          {skipLabel}
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="min-h-screen w-full relative">
            {/* Dark Mode Background */}
            <div
              className="absolute inset-0 z-0"
              style={{
                background: "var(--bg-dark)",
                display: "var(--dark-display, none)",
              }}
            />

            {/* Light Mode Background */}
            <div
              className="absolute inset-0 z-0"
              style={{
                background: "var(--bg-light)",
                backgroundImage: "var(--bg-light-glow)",
                filter: "blur(80px)",
                backgroundRepeat: "no-repeat",
                display: "var(--light-display, block)",
              }}
            />

            <div className="relative z-10">{children}</div>
          </div>
        </ThemeProvider>
        <Analytics />
        <CampaignLinks />
        <ScrollToTop />
      </body>
    </html>
  );
}
