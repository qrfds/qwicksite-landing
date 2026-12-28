import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { RichText, stripInlineLinks } from "@/components/blog/RichText";
import { getBlogPost, getLiveBlogPosts, getRelatedBlogPosts } from "@/lib/blog-posts";
import {
  absoluteUrl,
  createBlogPostingSchema,
  createBreadcrumbSchema,
  createFaqSchema,
  createPageMetadata,
  createWebPageSchema,
  localizedPath,
} from "@/lib/seo";

// Scheduled articles go live when the page regenerates (hourly).
export const revalidate = 3600;

function resolveLocale(locale: string): AppLocale {
  return locale === "ar" ? "ar" : "en";
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getLiveBlogPosts().map((post) => ({ locale, articleSlug: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; articleSlug: string }>;
}): Promise<Metadata> {
  const { locale, articleSlug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const localeKey = resolveLocale(locale);
  const post = getBlogPost(articleSlug);
  if (!post) {
    return {};
  }

  const content = post.content[localeKey];
  return createPageMetadata({
    locale: localeKey,
    path: `/blog/${articleSlug}`,
    title: `${content.seoTitle || content.title} | QwickSite`,
    description: stripInlineLinks(content.description),
    image: post.image,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; articleSlug: string }>;
}) {
  const { locale, articleSlug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const localeKey = resolveLocale(locale);
  setRequestLocale(localeKey);
  const post = getBlogPost(articleSlug);
  if (!post) {
    notFound();
  }

  const content = post.content[localeKey];
  const related = getRelatedBlogPosts(post);
  const isArabic = localeKey === "ar";
  const formatDate = (value: string) =>
    new Intl.DateTimeFormat(localeKey, { dateStyle: "long" }).format(new Date(value));
  const wordCount = [
    content.introduction,
    ...(content.keyTakeaways ?? []),
    ...content.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      ...(section.steps ?? []),
      ...(section.table?.rows.flat() ?? []),
    ]),
    ...(content.faqs ?? []).flatMap((faq) => [faq.question, faq.answer]),
  ]
    .map(stripInlineLinks)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  const path = `/blog/${articleSlug}`;
  const url = absoluteUrl(localizedPath(localeKey, path));
  const breadcrumbs = [
    { name: localeKey === "ar" ? "الرئيسية" : "Home", path: "/" },
    { name: localeKey === "ar" ? "المدونة" : "Blog", path: "/blog" },
    { name: content.title, path },
  ];

  return (
    <div className="min-h-screen">
      <JsonLd
        id={`qwicksite-blog-${articleSlug}-schema`}
        data={[
          createWebPageSchema({
            locale: localeKey,
            path,
            title: content.title,
            description: stripInlineLinks(content.description),
            breadcrumbId: `${url}#breadcrumb`,
          }),
          createBreadcrumbSchema(localeKey, path, breadcrumbs),
          createBlogPostingSchema({
            locale: localeKey,
            slug: articleSlug,
            title: content.title,
            description: stripInlineLinks(content.description),
            image: post.image,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            authorName: post.authorName,
            authorUrl: post.authorUrl,
            keywords: content.keywords,
            articleSection: post.category,
            wordCount,
          }),
          content.faqs?.length
            ? createFaqSchema(
                content.faqs.map((faq) => ({
                  question: faq.question,
                  answer: stripInlineLinks(faq.answer),
                })),
              )
            : null,
        ]}
      />
      <Header />
      <Breadcrumbs items={breadcrumbs} />
      <main id="main-content" className="pb-16 pt-8">
        <article className="container max-w-4xl">
          <header className="mb-10 text-center">
            <p className="text-sm text-muted-foreground">
              <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
              {post.dateModified !== post.datePublished ? (
                <>
                  {" · "}
                  {isArabic ? "آخر تحديث" : "Updated"}{" "}
                  <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time>
                </>
              ) : null}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold md:text-6xl">{content.title}</h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg text-muted-foreground">
              {stripInlineLinks(content.description)}
            </p>
          </header>
          <div className="space-y-8">
            <p className="rounded-2xl border border-primary/20 bg-primary/5 p-6 text-lg leading-relaxed">
              <RichText text={content.introduction} />
            </p>
            {content.keyTakeaways?.length ? (
              <section
                aria-labelledby="key-takeaways"
                className="rounded-2xl border border-border/60 bg-card/50 p-6"
              >
                <h2 id="key-takeaways" className="text-xl font-semibold">
                  {isArabic ? "الخلاصة" : "Key takeaways"}
                </h2>
                <ul className="mt-4 list-disc space-y-2 ps-5 leading-relaxed">
                  {content.keyTakeaways.map((item, index) => (
                    <li key={`takeaway-${index}`}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {content.sections.map((section, sectionIndex) => (
              <section key={`section-${sectionIndex}`}>
                <h2 className="text-2xl font-semibold md:text-3xl">{section.title}</h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={`p-${index}`} className="leading-relaxed text-muted-foreground">
                      <RichText text={paragraph} />
                    </p>
                  ))}
                </div>
                {section.steps?.length ? (
                  <ol className="mt-5 list-decimal space-y-2 ps-6 text-muted-foreground">
                    {section.steps.map((step, index) => (
                      <li key={`step-${index}`} className="leading-relaxed">
                        <RichText text={step} />
                      </li>
                    ))}
                  </ol>
                ) : null}
                {section.bullets?.length ? (
                  <ul className="mt-5 list-disc space-y-2 ps-5 text-muted-foreground">
                    {section.bullets.map((bullet, index) => (
                      <li key={`bullet-${index}`} className="leading-relaxed">
                        <RichText text={bullet} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="mt-6 overflow-x-auto rounded-xl border border-border/60">
                    <table className="w-full border-collapse text-start text-sm">
                      {section.table.caption ? (
                        <caption className="px-4 pt-3 text-start text-sm text-muted-foreground">
                          {section.table.caption}
                        </caption>
                      ) : null}
                      <thead>
                        <tr className="border-b border-border/60 bg-muted/40">
                          {section.table.headers.map((header, index) => (
                            <th key={`h-${index}`} scope="col" className="px-4 py-3 text-start font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={`row-${rowIndex}`} className="border-b border-border/40 last:border-0">
                            {row.map((cell, cellIndex) =>
                              cellIndex === 0 ? (
                                <th key={`cell-${cellIndex}`} scope="row" className="px-4 py-3 text-start font-medium">
                                  <RichText text={cell} />
                                </th>
                              ) : (
                                <td key={`cell-${cellIndex}`} className="px-4 py-3 text-muted-foreground">
                                  <RichText text={cell} />
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}
            {content.faqs?.length ? (
              <section>
                <h2 className="text-2xl font-semibold md:text-3xl">
                  {isArabic ? "الأسئلة الشائعة" : "Frequently asked questions"}
                </h2>
                <div className="mt-5 space-y-4">
                  {content.faqs.map((faq, index) => (
                    <details key={`faq-${index}`} className="rounded-xl border border-border/60 p-4">
                      <summary className="cursor-pointer font-medium">{faq.question}</summary>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        <RichText text={faq.answer} />
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
          {related.length ? (
            <nav aria-labelledby="read-next" className="mt-12">
              <h2 id="read-next" className="text-xl font-semibold">
                {isArabic ? "اقرأ أيضاً" : "Read next"}
              </h2>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="block h-full rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:border-primary/50"
                    >
                      <span className="font-semibold">{item.content[localeKey].title}</span>
                      <span className="mt-2 block text-sm text-muted-foreground">
                        {stripInlineLinks(item.content[localeKey].description)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <aside className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <h2 className="text-xl font-semibold">
              {localeKey === "ar" ? "روابط QwickSite الأساسية" : "Essential QwickSite links"}
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild variant="outline"><Link href="/">QwickSite</Link></Button>
              <Button asChild variant="outline"><Link href="/pricing">QwickSite Ecommerce Platform</Link></Button>
              <Button asChild variant="outline"><Link href="/features">QwickSite AI Website Builder</Link></Button>
              <Button asChild variant="outline"><Link href="/about">{localeKey === "ar" ? "عن QwickSite" : "About QwickSite"}</Link></Button>
              <Button asChild variant="outline"><Link href="/contact">{localeKey === "ar" ? "تواصل مع QwickSite" : "Contact QwickSite"}</Link></Button>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </div>
  );
}
