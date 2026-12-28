import type { AppLocale } from "@/i18n/routing";
import { postsBatch01 } from "@/lib/blog/posts-01";
import { postsBatch02 } from "@/lib/blog/posts-02";
import { postsBatch03 } from "@/lib/blog/posts-03";
import { postsBatch04 } from "@/lib/blog/posts-04";
import { postsBatch05 } from "@/lib/blog/posts-05";

/**
 * Blog articles. Paragraphs, bullets, steps, table cells, takeaways and FAQ
 * answers may hold inline links written as [label](/path): internal paths
 * without the locale prefix (the article page adds it), or https URLs.
 */
export type BlogPostTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type BlogPostSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  /** Numbered steps, rendered as an ordered list after the paragraphs. */
  steps?: string[];
  table?: BlogPostTable;
};

export type BlogPostContent = {
  /** The H1, in the buyer's own words. */
  title: string;
  /** Optional <title> text (query first, ≤ 50 characters); " | QwickSite" is appended. */
  seoTitle?: string;
  description: string;
  /** Answer-first opening: the direct answer in the first two sentences. */
  introduction: string;
  /** 3–5 self-contained facts shown in a summary box under the introduction. */
  keyTakeaways?: string[];
  sections: BlogPostSection[];
  faqs?: Array<{ question: string; answer: string }>;
  /** Search phrases the article targets; emitted as BlogPosting keywords. */
  keywords?: string[];
};

export type BlogCategory =
  | "social-selling"
  | "payments-operations"
  | "build-design"
  | "pricing-choosing"
  | "growth-marketing"
  | "services";

export type BlogPost = {
  slug: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  authorUrl?: string;
  category?: BlogCategory;
  /** Slugs of related articles, shown as "Read next" links. */
  relatedSlugs?: string[];
  /**
   * Set while the article describes a feature that is not live for merchants
   * yet. Held articles are left out of every route, the sitemap and llms.txt.
   */
  hold?: { reason: string };
  content: Record<AppLocale, BlogPostContent>;
};

const originalPosts: BlogPost[] = [
  {
    slug: "how-to-sell-online-in-egypt",
    image: "/images/qwicksite-ecommerce-platform-product-grid.webp",
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    authorName: "QwickSite Team",
    category: "pricing-choosing",
    content: {
      en: {
        title: "How to sell online in Egypt",
        description:
          "A practical guide to launching an online store in Egypt: catalog, cash on delivery, Arabic storefront, shipping, and a free plan to start.",
        introduction:
          "Selling online in Egypt works best when the store matches how local shoppers already buy: Arabic or bilingual pages, cash on delivery, WhatsApp questions, and a checkout that does not assume every customer pays by card.",
        sections: [
          {
            title: "Start with a store, not only a brochure site",
            paragraphs: [
              "A website that only lists a phone number still leaves the order in chat. An ecommerce website builder in Egypt should give you product pages, a cart, checkout, and order management in one place.",
              "QwickSite is built for that workflow. You can generate a storefront from a short description, then edit products, pages, and branding without writing code.",
            ],
            bullets: [
              "Product catalog with variants and inventory",
              "Cart, checkout, and order tracking",
              "Arabic and English storefront content",
            ],
          },
          {
            title: "Offer the payment methods Egyptian shoppers expect",
            paragraphs: [
              "Cash on delivery is still a default for many first orders. Stores can also take InstaPay, bank transfer, and mobile wallets, plus payment-slip upload when the customer pays outside the card flow.",
              "Publish the payment and delivery rules on the store so shoppers know what happens after they place an order.",
            ],
          },
          {
            title: "Make WhatsApp part of the buying path",
            paragraphs: [
              "Many Egyptian customers still ask about size, delivery, or availability on WhatsApp or Instagram before they buy. Keep those conversations connected to the catalog instead of sending people to a disconnected chat.",
            ],
          },
          {
            title: "Launch on a free plan, then add a custom domain",
            paragraphs: [
              "You can start on the free plan with no credit card. Paid plans add a custom domain and more advanced store features. Current prices are listed on the QwickSite pricing page.",
            ],
          },
        ],
        faqs: [
          {
            question: "Do I need a developer to sell online in Egypt?",
            answer:
              "No. QwickSite generates the storefront and lets you edit pages, products, and checkout settings in a visual builder.",
          },
          {
            question: "Can the store take cash on delivery?",
            answer:
              "Yes. Stores in Egypt can take cash on delivery, InstaPay, bank transfer, and mobile wallets.",
          },
        ],
      },
      ar: {
        title: "كيف تبيع عبر الإنترنت في مصر",
        description:
          "دليل عملي لإطلاق متجر إلكتروني في مصر: المنتجات، الدفع عند الاستلام، واجهة عربية، الشحن، وخطة مجانية للبدء.",
        introduction:
          "البيع عبر الإنترنت في مصر ينجح عندما يطابق المتجر طريقة شراء العملاء محلياً: صفحات عربية أو ثنائية اللغة، دفع عند الاستلام، أسئلة واتساب، ودفع لا يفترض أن كل عميل يدفع بالبطاقة.",
        sections: [
          {
            title: "ابدأ بمتجر وليس بموقع تعريفي فقط",
            paragraphs: [
              "الموقع الذي يعرض رقم هاتف فقط يترك الطلب داخل المحادثة. منشئ المتاجر الإلكترونية في مصر يجب أن يمنحك صفحات منتجات وسلة ودفعاً وإدارة طلبات في مكان واحد.",
              "QwickSite مبني لهذا المسار. يمكنك إنشاء واجهة المتجر من وصف قصير، ثم تعديل المنتجات والصفحات والهوية دون كتابة كود.",
            ],
            bullets: [
              "فهرس منتجات مع متغيرات ومخزون",
              "سلة ودفع وتتبع الطلبات",
              "محتوى واجهة بالعربية والإنجليزية",
            ],
          },
          {
            title: "وفّر طرق الدفع التي يتوقعها المتسوق في مصر",
            paragraphs: [
              "الدفع عند الاستلام ما زال الخيار الافتراضي لكثير من الطلبات الأولى. يمكن للمتجر أيضاً قبول InstaPay والتحويل البنكي والمحافظ الإلكترونية، مع رفع إيصال الدفع عندما يدفع العميل خارج مسار البطاقة.",
              "انشر قواعد الدفع والتوصيل على المتجر حتى يعرف المتسوق ما يحدث بعد تأكيد الطلب.",
            ],
          },
          {
            title: "اجعل واتساب جزءاً من مسار الشراء",
            paragraphs: [
              "كثير من العملاء في مصر يسألون عن المقاس أو التوصيل أو التوفر عبر واتساب أو إنستغرام قبل الشراء. اربط هذه المحادثات بالمنتجات بدل إرسال الناس إلى دردشة منفصلة.",
            ],
          },
          {
            title: "أطلق على الخطة المجانية ثم أضف نطاقاً مخصصاً",
            paragraphs: [
              "يمكنك البدء بالخطة المجانية دون بطاقة ائتمان. الخطط المدفوعة تضيف نطاقاً مخصصاً ومزايا متجر أوسع. الأسعار الحالية موجودة في صفحة أسعار QwickSite.",
            ],
          },
        ],
        faqs: [
          {
            question: "هل أحتاج مطوراً للبيع عبر الإنترنت في مصر؟",
            answer:
              "لا. ينشئ QwickSite واجهة المتجر ويتيح لك تعديل الصفحات والمنتجات وإعدادات الدفع في محرر بصري.",
          },
          {
            question: "هل يمكن للمتجر قبول الدفع عند الاستلام؟",
            answer:
              "نعم. يمكن للمتاجر في مصر قبول الدفع عند الاستلام وInstaPay والتحويل البنكي والمحافظ الإلكترونية.",
          },
        ],
      },
    },
  },
  {
    slug: "arabic-online-store-rtl",
    image: "/images/qwicksite-ai-website-builder-dashboard.webp",
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    authorName: "QwickSite Team",
    category: "build-design",
    content: {
      en: {
        title: "Arabic online store and RTL website builder",
        description:
          "How to launch an Arabic online store with right-to-left layout, bilingual pages, and checkout that still works for English-speaking shoppers.",
        introduction:
          "An Arabic website builder has to do more than translate labels. The layout, navigation, product pages, and checkout all need to read correctly from right to left, while still supporting English when the business sells to both audiences.",
        sections: [
          {
            title: "RTL is a layout requirement, not a theme toggle",
            paragraphs: [
              "Arabic storefronts need mirrored navigation, readable product titles, and forms that follow the reading direction. If the builder only flips the text, checkout and account pages still feel broken.",
              "QwickSite supports Arabic-first RTL layout and English in the same product, so a merchant can publish the language mix their customers actually use.",
            ],
          },
          {
            title: "Keep product content bilingual where it helps sales",
            paragraphs: [
              "Many Egypt and MENA stores sell in Arabic first and keep English for tourists, expats, or wholesale buyers. Write product names, shipping notes, and return rules in the language the shopper will use at checkout.",
            ],
            bullets: [
              "Arabic product and policy pages",
              "English pages when the catalog needs them",
              "The same cart and order flow in both languages",
            ],
          },
          {
            title: "Pair the Arabic store with local checkout",
            paragraphs: [
              "Language is only half of the buying experience. Egyptian shoppers also look for cash on delivery, local wallets, and a WhatsApp contact path. An Arabic website builder that ignores those steps still loses orders.",
            ],
          },
        ],
        faqs: [
          {
            question: "Can QwickSite publish an Arabic storefront?",
            answer:
              "Yes. QwickSite supports Arabic right-to-left layout and English storefronts, and merchants can edit both without code.",
          },
        ],
      },
      ar: {
        title: "متجر إلكتروني عربي ومنشئ مواقع يدعم الاتجاه من اليمين",
        description:
          "كيف تطلق متجراً عربياً بتخطيط من اليمين إلى اليسار وصفحات ثنائية اللغة ودفع يعمل أيضاً للمتسوقين الناطقين بالإنجليزية.",
        introduction:
          "منشئ المواقع العربية يجب أن يفعل أكثر من ترجمة العناوين. التخطيط والقوائم وصفحات المنتجات والدفع كلها تحتاج أن تُقرأ بشكل صحيح من اليمين إلى اليسار، مع دعم الإنجليزية عندما يبيع النشاط للجمهورين.",
        sections: [
          {
            title: "الاتجاه من اليمين متطلب تخطيط وليس زراً في القالب",
            paragraphs: [
              "واجهات المتاجر العربية تحتاج قوائم معكوسة وعناوين منتجات واضحة ونماذج تتبع اتجاه القراءة. إذا اكتفى المنشئ بقلب النص، تبقى صفحات الدفع والحساب غير مريحة.",
              "يدعم QwickSite تخطيطاً عربياً من اليمين إلى اليسار والإنجليزية في المنتج نفسه، حتى ينشر التاجر مزيج اللغة الذي يستخدمه عملاؤه فعلاً.",
            ],
          },
          {
            title: "اجعل محتوى المنتجات ثنائي اللغة حيث يساعد البيع",
            paragraphs: [
              "كثير من متاجر مصر والمنطقة تبيع بالعربية أولاً وتبقي الإنجليزية للسياح أو المقيمين أو مشتري الجملة. اكتب أسماء المنتجات وملاحظات الشحن وقواعد الإرجاع باللغة التي سيستخدمها المتسوق عند الدفع.",
            ],
            bullets: [
              "صفحات منتجات وسياسات بالعربية",
              "صفحات إنجليزية عندما يحتاجها الفهرس",
              "نفس مسار السلة والطلب في اللغتين",
            ],
          },
          {
            title: "اربط المتجر العربي بالدفع المحلي",
            paragraphs: [
              "اللغة نصف تجربة الشراء فقط. المتسوق في مصر يبحث أيضاً عن الدفع عند الاستلام والمحافظ المحلية ومسار تواصل عبر واتساب. منشئ المواقع العربية الذي يتجاهل هذه الخطوات يخسر طلبات.",
            ],
          },
        ],
        faqs: [
          {
            question: "هل يمكن لـ QwickSite نشر واجهة متجر عربية؟",
            answer:
              "نعم. يدعم QwickSite التخطيط العربي من اليمين إلى اليسار وواجهات المتاجر الإنجليزية، ويمكن للتاجر تعديل الاثنين دون كود.",
          },
        ],
      },
    },
  },
  {
    slug: "cash-on-delivery-online-store-egypt",
    image: "/images/qwicksite-online-store-checkout-example.webp",
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    authorName: "QwickSite Team",
    category: "payments-operations",
    content: {
      en: {
        title: "Cash on delivery for online stores in Egypt",
        description:
          "How Egyptian online stores can offer cash on delivery alongside InstaPay, bank transfer, and wallets without losing order tracking.",
        introduction:
          "Cash on delivery remains one of the most requested checkout options for online stores in Egypt. The store still needs a clear order record, delivery details, and a way to handle customers who prefer to pay first.",
        sections: [
          {
            title: "Keep COD inside the same checkout",
            paragraphs: [
              "If cash on delivery lives only in WhatsApp, the merchant loses a reliable order list. QwickSite checkout can take cash on delivery together with InstaPay, bank transfer, and mobile wallets, so every order lands in the same dashboard.",
            ],
            bullets: [
              "Cash on delivery for Egypt orders",
              "InstaPay, bank transfer, and mobile wallets",
              "Payment-slip upload and guest checkout with order tracking",
            ],
          },
          {
            title: "Collect the delivery details the courier needs",
            paragraphs: [
              "COD orders fail when the address or phone number is incomplete. Ask for the city, area, and a reachable phone number at checkout, and keep shipping rules visible before the customer confirms.",
            ],
          },
          {
            title: "Use the free plan to test the checkout",
            paragraphs: [
              "Launch the store, place a test order, and confirm that COD, transfer, and wallet options appear the way your customers expect. Upgrade when you need a custom domain or higher plan limits.",
            ],
          },
        ],
        faqs: [
          {
            question: "Does QwickSite support cash on delivery in Egypt?",
            answer:
              "Yes. Stores in Egypt can take cash on delivery, InstaPay, bank transfer, and mobile wallets.",
          },
        ],
      },
      ar: {
        title: "الدفع عند الاستلام للمتاجر الإلكترونية في مصر",
        description:
          "كيف تعرض المتاجر الإلكترونية في مصر الدفع عند الاستلام مع InstaPay والتحويل البنكي والمحافظ دون فقدان تتبع الطلبات.",
        introduction:
          "الدفع عند الاستلام ما زال من أكثر خيارات الدفع طلباً للمتاجر الإلكترونية في مصر. ويظل المتجر بحاجة إلى سجل طلب واضح وبيانات توصيل وطريقة للعملاء الذين يفضلون الدفع مسبقاً.",
        sections: [
          {
            title: "أبقِ الدفع عند الاستلام داخل نفس مسار الدفع",
            paragraphs: [
              "إذا عاش الدفع عند الاستلام داخل واتساب فقط، يفقد التاجر قائمة طلبات يمكن الاعتماد عليها. يمكن لدفع QwickSite قبول الدفع عند الاستلام مع InstaPay والتحويل البنكي والمحافظ، حتى يصل كل طلب إلى لوحة واحدة.",
            ],
            bullets: [
              "الدفع عند الاستلام لطلبات مصر",
              "InstaPay والتحويل البنكي والمحافظ الإلكترونية",
              "رفع إيصال الدفع ودفع الزوار مع تتبع الطلب",
            ],
          },
          {
            title: "اجمع بيانات التوصيل التي يحتاجها المندوب",
            paragraphs: [
              "تفشل طلبات الدفع عند الاستلام عندما يكون العنوان أو رقم الهاتف ناقصاً. اطلب المدينة والمنطقة ورقماً يمكن الوصول إليه عند الدفع، وأظهر قواعد الشحن قبل تأكيد العميل.",
            ],
          },
          {
            title: "استخدم الخطة المجانية لاختبار الدفع",
            paragraphs: [
              "أطلق المتجر، وأنشئ طلباً تجريبياً، وتأكد أن خيارات الدفع عند الاستلام والتحويل والمحافظ تظهر كما يتوقع عملاؤك. رقِّ الخطة عندما تحتاج نطاقاً مخصصاً أو حدوداً أعلى.",
            ],
          },
        ],
        faqs: [
          {
            question: "هل يدعم QwickSite الدفع عند الاستلام في مصر؟",
            answer:
              "نعم. يمكن للمتاجر في مصر قبول الدفع عند الاستلام وInstaPay والتحويل البنكي والمحافظ الإلكترونية.",
          },
        ],
      },
    },
  },
];

/** Every article in the repository, held and scheduled ones included. */
export const allBlogPosts: BlogPost[] = [
  ...originalPosts,
  ...postsBatch01,
  ...postsBatch02,
  ...postsBatch03,
  ...postsBatch04,
  ...postsBatch05,
];

/** Today's date as YYYY-MM-DD (UTC): an article goes live at 00:00 UTC on its datePublished. */
function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

export function isBlogPostLive(post: BlogPost, day = todayUtc()) {
  return !post.hold && post.datePublished <= day;
}

/**
 * Articles live today, newest first. Evaluated on every render, so scheduled
 * articles appear when the blog routes and the sitemap regenerate (hourly,
 * `revalidate = 3600` on each), without a new deploy.
 */
export function getLiveBlogPosts(): BlogPost[] {
  const day = todayUtc();
  return allBlogPosts
    .filter((post) => isBlogPostLive(post, day))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export const BLOG_PAGE_SIZE = 9;

export function getBlogPost(slug: string) {
  return getLiveBlogPosts().find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(post: BlogPost, limit = 3) {
  const live = getLiveBlogPosts();
  const related = (post.relatedSlugs ?? [])
    .map((slug) => live.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is BlogPost => Boolean(candidate));
  if (related.length < limit && post.category) {
    for (const candidate of live) {
      if (related.length >= limit) break;
      if (candidate.slug !== post.slug && candidate.category === post.category && !related.includes(candidate)) {
        related.push(candidate);
      }
    }
  }
  return related.slice(0, limit);
}

export function getBlogPageCount() {
  return Math.max(1, Math.ceil(getLiveBlogPosts().length / BLOG_PAGE_SIZE));
}

export function getBlogPage(page: number) {
  const start = (page - 1) * BLOG_PAGE_SIZE;
  return getLiveBlogPosts().slice(start, start + BLOG_PAGE_SIZE);
}
