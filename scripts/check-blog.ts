/**
 * Content checks for blog batches in src/lib/blog/posts-*.ts.
 * Run: node --experimental-strip-types scripts/check-blog.ts [batch-file ...]
 * Exits 1 when an article breaks a rule; warnings do not fail.
 */
import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

type Content = {
  title: string;
  seoTitle?: string;
  description: string;
  introduction: string;
  keyTakeaways?: string[];
  sections: Array<{
    title: string;
    paragraphs: string[];
    bullets?: string[];
    steps?: string[];
    table?: { caption?: string; headers: string[]; rows: string[][] };
  }>;
  faqs?: Array<{ question: string; answer: string }>;
  keywords?: string[];
};
type Post = {
  slug: string;
  image: string;
  datePublished: string;
  dateModified: string;
  category?: string;
  relatedSlugs?: string[];
  hold?: { reason: string };
  content: { en: Content; ar: Content };
};

const root = resolve(import.meta.dirname, "..");
const blogDir = join(root, "src/lib/blog");
const args = process.argv.slice(2);
const files = args.length
  ? args.map((file) => resolve(file))
  : readdirSync(blogDir)
      .filter((name) => /^posts-\d+\.ts$/.test(name))
      .map((name) => join(blogDir, name));

const pagePaths = [
  "/",
  "/pricing",
  "/features",
  "/support",
  "/partners",
  "/blog",
  "/templates",
  "/examples",
  "/what-is-qwicksite",
  "/about",
  "/ai-website-builder-egypt",
  "/ai-website-builder-saudi-arabia",
  "/ai-website-builder-uae",
  "/ecommerce-platform-egypt",
  "/ecommerce-platform-mena",
  "/arabic-website-builder",
  "/qwicksite-vs-shopify",
  "/qwicksite-vs-wix",
  "/qwicksite-vs-wordpress",
  "/qwicksite-vs-zid",
  "/qwicksite-vs-salla",
  "/ai-store-builder",
  "/online-store-builder-egypt",
  "/booking-website-builder",
  "/salon-booking-website",
  "/clinic-appointment-website",
  "/coach-consultant-booking-website",
  "/restaurant-digital-menu-website",
  "/online-store-builder-saudi-arabia",
  "/online-store-builder-uae",
  "/sell-on-instagram-and-whatsapp",
  "/contact",
  "/help-center",
  "/refund",
];
const existingPosts = [
  "how-to-sell-online-in-egypt",
  "arabic-online-store-rtl",
  "cash-on-delivery-online-store-egypt",
];
const plannedSlugs = [
  "instagram-orders-without-replying-to-every-message", "move-instagram-shop-to-website",
  "sell-on-instagram-or-own-store", "track-instagram-orders-without-excel",
  "instagram-dm-automation-safe", "instagram-dm-auto-reply-checkout-link",
  "whatsapp-ordering-for-small-shops", "link-in-bio-online-store",
  "import-instagram-posts-as-products", "add-products-from-whatsapp",
  "tiktok-shop-vs-own-website-egypt", "handmade-brand-website-without-developer",
  "instapay-wallet-payments-online-store", "reduce-cash-on-delivery-returns",
  "shipping-rates-by-governorate-egypt", "vat-tax-settings-online-store-egypt",
  "card-payments-online-store-egypt", "manage-online-store-orders",
  "discount-codes-online-store", "product-variants-sizes-colors",
  "import-products-from-excel", "abandoned-cart-recovery-emails",
  "ai-website-builder-in-30-seconds", "describe-your-business-for-ai-website-builder",
  "choose-website-theme", "edit-website-without-code", "mobile-friendly-online-store",
  "restore-previous-website-version", "connect-custom-domain-online-store",
  "product-photos-for-online-store", "bilingual-arabic-english-store",
  "manage-multiple-client-websites", "ecommerce-website-cost-egypt", "free-online-store-egypt",
  "online-store-billed-in-egyptian-pounds", "choose-ecommerce-platform-egypt",
  "shopify-alternative-egypt", "reliable-ecommerce-platform-egypt",
  "sell-to-gulf-customers-from-egypt", "online-store-launch-checklist", "online-store-seo-egypt",
  "get-your-store-recommended-by-ai", "blog-for-online-store", "meta-pixel-google-analytics-store",
  "utm-links-for-social-traffic", "ab-testing-online-store", "ai-shop-assistant-for-merchants",
  "online-store-team-roles", "custom-order-form", "booking-website-for-services",
];
const heldSlugs = [
  "instagram-dm-automation-safe",
  "instagram-dm-auto-reply-checkout-link",
  "import-instagram-posts-as-products",
  "add-products-from-whatsapp",
];
const categories = [
  "social-selling",
  "payments-operations",
  "build-design",
  "pricing-choosing",
  "growth-marketing",
  "services",
];
const linkTargets = new Set([
  ...pagePaths,
  ...existingPosts.map((slug) => `/blog/${slug}`),
  ...plannedSlugs.filter((slug) => !heldSlugs.includes(slug)).map((slug) => `/blog/${slug}`),
]);

// Claims the product or the owner does not support.
const banned: Array<[RegExp, string]> = [
  [/24\s*(hours|ساعة)|في يوم واحد|خلال يوم|in a day|within a day|same day/i, "build-time claim other than 30 seconds"],
  [/free forever|مجاني للأبد|مجانا للأبد|مجاناً للأبد/i, "\"free forever\""],
  [/24\/7|٢٤\/٧|على مدار الساعة/i, "24/7 claim"],
  [/thousands of|آلاف (التجار|العملاء|المتاجر)/i, "unverifiable scale claim"],
  [/guarantee|نضمن|مضمون/i, "guarantee"],
  [/bundle|cart deal|wishlist|back[- ]in[- ]stock|loyalty|size guide|fit finder|dropship|aliexpress|affiliate|launchpad|customer account/i, "feature behind a launch flag"],
  [/باقات المنتجات|قائمة الأمنيات|برنامج الولاء|نقاط الولاء|دليل المقاسات|دروبشيبينج|دروب شيبينج|برنامج الشركاء|الأفلييت|حسابات العملاء/i, "feature behind a launch flag"],
  [/whatsapp (bot|automation|auto[- ]?repl)|بوت واتساب|رد آلي على واتساب|رد تلقائي على واتساب/i, "WhatsApp automation"],
  [/order food online|online food ordering|طلب الأكل أونلاين|طلب الطعام أونلاين/i, "online food ordering"],
  [/\b\d{1,3}\s?%/, "percentage figure (check it is sourced)"],
];
const bannedUnlessHeld: Array<[RegExp, string]> = [
  [/(auto(matic(ally)?)?[- ]?(reply|replies|respond)|ai (reply|replies)).{0,40}(dm|instagram|message)/i, "Instagram DM automation"],
  [/(رد|ردود) (آلي|تلقائي).{0,30}(انستجرام|إنستغرام|الرسائل)/, "Instagram DM automation"],
];

const errors: string[] = [];
const warnings: string[] = [];
const seen = new Set<string>();

function words(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .split(/\s+/)
    .filter(Boolean).length;
}

function texts(content: Content) {
  const all: string[] = [content.title, content.description, content.introduction];
  all.push(...(content.keyTakeaways ?? []));
  for (const section of content.sections) {
    all.push(section.title, ...section.paragraphs, ...(section.bullets ?? []), ...(section.steps ?? []));
    if (section.table) {
      all.push(section.table.caption ?? "", ...section.table.headers, ...section.table.rows.flat());
    }
  }
  for (const faq of content.faqs ?? []) all.push(faq.question, faq.answer);
  return all;
}

function check(post: Post, file: string) {
  const id = `${file.split("/").pop()}:${post.slug}`;
  const fail = (message: string) => errors.push(`${id}: ${message}`);
  const warn = (message: string) => warnings.push(`${id}: ${message}`);

  if (seen.has(post.slug)) fail("duplicate slug");
  seen.add(post.slug);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) fail("slug is not kebab-case");
  if (!plannedSlugs.includes(post.slug)) fail("slug is not in seo/blog-50-plan.md");
  if (!existsSync(join(root, "public", post.image))) fail(`image missing: ${post.image}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.datePublished)) fail("datePublished must be YYYY-MM-DD");
  if (!post.category || !categories.includes(post.category)) fail("category missing or unknown");
  if (heldSlugs.includes(post.slug) !== Boolean(post.hold)) fail("hold flag does not match the plan");
  for (const slug of post.relatedSlugs ?? []) {
    if (!linkTargets.has(`/blog/${slug}`)) fail(`relatedSlugs has unknown or held slug: ${slug}`);
    if (slug === post.slug) fail("relatedSlugs points to itself");
  }
  if ((post.relatedSlugs ?? []).length < 2) fail("needs at least 2 relatedSlugs");

  for (const locale of ["ar", "en"] as const) {
    const content = post.content[locale];
    if (!content) {
      fail(`${locale}: missing`);
      continue;
    }
    const tag = `${locale}:`;
    const all = texts(content);
    const body = all.join(" ");
    const count = words(body);
    const minWords = locale === "en" ? 750 : 700;
    if (count < minWords) fail(`${tag} ${count} words, want at least ${minWords}`);
    if (!content.seoTitle) fail(`${tag} seoTitle missing`);
    else if (content.seoTitle.length > 50) fail(`${tag} seoTitle is ${content.seoTitle.length} chars (max 50)`);
    if (content.title.length > 90) warn(`${tag} title is ${content.title.length} chars`);
    const descMin = locale === "en" ? 110 : 90;
    if (content.description.length < descMin || content.description.length > 165) {
      fail(`${tag} description is ${content.description.length} chars (want ${descMin}-165)`);
    }
    if (words(content.introduction) > 75) warn(`${tag} introduction has ${words(content.introduction)} words; keep the answer short`);
    const takeaways = content.keyTakeaways?.length ?? 0;
    if (takeaways < 3 || takeaways > 5) fail(`${tag} keyTakeaways count ${takeaways} (want 3-5)`);
    if (content.sections.length < 5) fail(`${tag} only ${content.sections.length} sections (want 5+)`);
    const faqs = content.faqs?.length ?? 0;
    if (faqs < 4 || faqs > 6) fail(`${tag} faqs count ${faqs} (want 4-6)`);
    if ((content.keywords?.length ?? 0) < 3) fail(`${tag} needs 3+ keywords`);

    const links = [...body.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((match) => match[2]);
    if (links.length < 3) fail(`${tag} only ${links.length} inline links (want 3+)`);
    for (const href of links) {
      if (href.startsWith("https://")) continue;
      if (!linkTargets.has(href)) fail(`${tag} link target not allowed: ${href}`);
    }
    if (!links.includes("/pricing") && /\d{3,}/.test(body) && /(EGP|USD|جنيه|دولار)/.test(body)) {
      fail(`${tag} quotes a price without linking /pricing`);
    }
    if (locale === "ar" && /[a-z]{4,}\s+[a-z]{4,}\s+[a-z]{4,}/.test(content.introduction)) {
      warn(`${tag} introduction has a run of English words`);
    }

    for (const [pattern, label] of banned) {
      const hit = all.find((text) => pattern.test(text));
      if (hit) (label.startsWith("percentage") ? warn : fail)(`${tag} ${label}: "${hit.slice(0, 90)}"`);
    }
    if (!post.hold) {
      for (const [pattern, label] of bannedUnlessHeld) {
        const hit = all.find((text) => pattern.test(text));
        if (hit) fail(`${tag} ${label} in a live article: "${hit.slice(0, 90)}"`);
      }
    }
    if (/\b(Qwicksite|Quicksite|QuickSite)\b/.test(body)) fail(`${tag} brand must be written QwickSite`);
  }
}

let total = 0;
for (const file of files) {
  const mod = await import(pathToFileURL(file).href);
  const batch = Object.values(mod).find(Array.isArray) as Post[] | undefined;
  if (!batch) {
    errors.push(`${file}: no exported array`);
    continue;
  }
  for (const post of batch) {
    total += 1;
    check(post, file);
  }
}

for (const warning of warnings) console.log(`warn  ${warning}`);
for (const error of errors) console.log(`ERROR ${error}`);
console.log(`\n${total} articles checked, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
