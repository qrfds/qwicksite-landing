import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import WebMcpProvider from "@/components/LazyWebMcpProvider";
import DocumentShell from "@/components/layout/DocumentShell";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const allMessages = (await import(`../../locales/${locale}.json`)).default;
  // Ship only the namespaces client components read (useTranslations in "use client" files);
  // server components get the full catalog through getTranslations. Add a namespace here when a
  // new client component starts translating.
  const messages = {
    common: allMessages.common,
    header: allMessages.header,
    pricingPage: allMessages.pricingPage,
    pricingCalculator: allMessages.pricingCalculator,
    home: {
      testimonials: allMessages.home.testimonials,
    },
  };
  const isArabic = locale === "ar";

  return (
    <DocumentShell locale={locale}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <WebMcpProvider />
        <section lang={locale} dir={isArabic ? "rtl" : "ltr"} className={isArabic ? "font-[var(--font-cairo)]" : ""}>
          {children}
        </section>
      </NextIntlClientProvider>
    </DocumentShell>
  );
}
