# Blog plan: 50 articles (Dec 2026)

Built from the 100 Qwicksite posts (feature map from `qrfds/virtual_card`), the AI search acquisition plan of 19 Dec 2026 (50 buyer questions run through Google AI Overviews, Egypt; Qwicksite named in 2 of 50 and in 0 of 11 Arabic and 0 of 11 Instagram-DM questions) and the Search Console notes in `x-log-2026-12.md` §5.

## Language

Every article has an Arabic and an English version, because the site serves each post at `/ar/blog/<slug>` and `/en/blog/<slug>` with hreflang. Arabic is written first, as its own article: the buyers this blog targets are Egyptian sellers who search in Arabic, and that is where Qwicksite is absent today (0 of 11 Arabic AI answers). Arabic is clear Modern Standard Arabic, with the Egyptian search phrase a seller would type ("ازاي", "أوردر", "لينك") in the title, a heading or an FAQ question. English covers Gulf, expat and English-searching Egyptian buyers and the AI engines that answer in English.

## Article format (SEO, AEO, GEO)

- Title = the buyer's question in their words. `seoTitle` (≤ 50 characters before " | QwickSite") puts the query first.
- The introduction answers the question in its first two sentences, so AI Overviews, ChatGPT and Perplexity can quote it.
- A "Key takeaways" box of 3–5 self-contained facts.
- H2s phrased as the sub-questions people ask; each section opens with its answer; steps as numbered lists; a fact table where a comparison helps.
- Facts only from the product code or Badr: plan prices and limits from `pricingSeed.service.ts`, "built in 30 seconds", no testimonials, invented numbers or competitor prices.
- An honest "when another option fits better" section where it applies.
- 4–6 FAQs (FAQPage schema), answers that stand alone.
- 3–6 inline internal links: a money page, `/pricing`, related posts.
- BlogPosting schema with keywords and section; Breadcrumb and WebPage schema; listed in the sitemap and `llms.txt`.

## Publishing schedule

Owner's choice (28 Dec 2026): about 10 strongest articles now, then 4 a week. Live 2026-12-28: articles 1, 2, 3, 4, 13, 23, 33, 34, 36, 37. Then 4 every Monday from 4 Jan to 1 Mar 2027; each article's date is its `datePublished`. Articles go live at 00:00 UTC on their date and the blog pages regenerate hourly, so no deploy is needed.

## Held articles

Four articles describe features that are built but not live for merchants (Instagram DM engine and Instagram import wait on Meta; WhatsApp import untested with a real phone). They are written and in the code with `hold`, which keeps them out of the site, sitemap and `llms.txt` until the feature is live.

## The 50 articles

Cluster key: S = social selling (core buyer), P = payments and operations, B = building and design, C = cost and choosing a platform, G = growth and marketing, V = services.

| # | Slug | Arabic target query | English target query | Buyer question | Cluster | Feature basis | Hold |
|---|---|---|---|---|---|---|---|
| 1 | instagram-orders-without-replying-to-every-message | ازاي العميل يطلب من انستجرام من غير ما أرد على كل رسالة | take instagram orders without replying to every DM | p38, p07, p06 | S | One-link store, checkout, orders | |
| 2 | move-instagram-shop-to-website | نقل متجر انستجرام لموقع | move instagram shop to a website with checkout | p49, p26 | S | AI builder, products, checkout | |
| 3 | sell-on-instagram-or-own-store | أبيع على انستجرام بس ولا أعمل متجر | is an online store worth it or just sell on instagram | p25 | S | Store vs social | |
| 4 | track-instagram-orders-without-excel | تنظيم أوردرات انستجرام من غير إكسل | track instagram orders without excel | p45 | S | Orders, statuses, slips | |
| 5 | instagram-dm-automation-safe | هل الرد الآلي على انستجرام يقفل الحساب | will instagram ban me for DM automation | p37 | S | DM engine (waits on Meta) | hold |
| 6 | instagram-dm-auto-reply-checkout-link | رد آلي على رسائل انستجرام بلينك دفع | auto reply instagram DMs with a checkout link | p08, p09, p18 | S | DM engine (waits on Meta) | hold |
| 7 | whatsapp-ordering-for-small-shops | نظام طلبات واتساب للمحلات الصغيرة | whatsapp ordering system for small shops in egypt | p44 | S | Store link + WhatsApp contact (no automation) | |
| 8 | link-in-bio-online-store | لينك متجر في البايو | link in bio store for instagram sellers | p26 | S | One-link store | |
| 9 | import-instagram-posts-as-products | تحويل بوستات انستجرام لمنتجات | import instagram posts into an online store | p49 | S | Instagram import (waits on Meta) | hold |
| 10 | add-products-from-whatsapp | إضافة منتجات للمتجر من واتساب | add products to your store from whatsapp | — | S | WhatsApp import (untested) | hold |
| 11 | tiktok-shop-vs-own-website-egypt | تيك توك شوب ولا موقع خاص | tiktok shop vs own website for selling in egypt | p41 | S | Own store, pixels | |
| 12 | handmade-brand-website-without-developer | موقع لبراند هاند ميد من غير مبرمج | website for a handmade brand without a developer | p10 | S | AI builder, themes, free plan | |
| 13 | instapay-wallet-payments-online-store | إضافة انستاباي وفودافون كاش للمتجر | add instapay and mobile wallets to an online store | p05, p36 | P | Manual payments + receipt upload | |
| 14 | reduce-cash-on-delivery-returns | تقليل مرتجعات الدفع عند الاستلام | reduce cash on delivery returns and cancellations | p04 | P | Order statuses, order emails, shipping rates | |
| 15 | shipping-rates-by-governorate-egypt | أسعار الشحن حسب المحافظة | set shipping rates by governorate in egypt | p04 | P | Shipping profiles by area | |
| 16 | vat-tax-settings-online-store-egypt | ضريبة القيمة المضافة للمتجر الإلكتروني | VAT and tax settings for an online store in egypt | — | P | Tax rules by city/area | |
| 17 | card-payments-online-store-egypt | قبول الدفع بالفيزا في المتجر | accept card payments on an online store in egypt | p36 | P | Paymob cards and wallets, Stripe | |
| 18 | manage-online-store-orders | إدارة طلبات المتجر الإلكتروني | manage online store orders and statuses | p45 | P | Orders, statuses, emails, slips | |
| 19 | discount-codes-online-store | عمل كود خصم للمتجر | create discount codes for an online store | — | P | Discounts (amount, percent, free shipping) | |
| 20 | product-variants-sizes-colors | إضافة مقاسات وألوان للمنتج | add sizes and colours to products with stock | — | P | Variants with price/stock/photos | |
| 21 | import-products-from-excel | رفع المنتجات من ملف إكسل | import products from excel into an online store | — | P | Excel import/export | |
| 22 | abandoned-cart-recovery-emails | استرجاع السلة المتروكة | abandoned cart recovery emails | — | P | Cart recovery (Business) | |
| 23 | ai-website-builder-in-30-seconds | عمل موقع بالذكاء الاصطناعي في ثواني | AI website builder that builds a site in seconds | p50, p27 | B | AI builder | |
| 24 | describe-your-business-for-ai-website-builder | إزاي تكتب وصف نشاطك للذكاء الاصطناعي | how to describe your business to an AI website builder | p27 | B | AI builder inputs | |
| 25 | choose-website-theme | اختيار قالب الموقع المناسب | how to choose a website theme for your business | — | B | ~45 themes, private themes | |
| 26 | edit-website-without-code | تعديل الموقع من غير برمجة | edit your website without code | p47 | B | Drag-and-drop builder, components | |
| 27 | mobile-friendly-online-store | متجر مناسب للموبايل | make your online store mobile friendly | — | B | Responsive builder, mobile preview | |
| 28 | restore-previous-website-version | استرجاع نسخة قديمة من الموقع | restore a previous version of your website | — | B | Publish versions | |
| 29 | connect-custom-domain-online-store | ربط دومين بالمتجر | connect a custom domain to your online store | — | B | Domains, remove branding | |
| 30 | product-photos-for-online-store | صور المنتجات للمتجر | product photos for an online store, stock and AI images | — | B | Stock and AI images | |
| 31 | bilingual-arabic-english-store | متجر عربي وإنجليزي | bilingual arabic english online store with currency converter | p22, p28 | B | Languages, RTL, currency converter | |
| 32 | manage-multiple-client-websites | إدارة مواقع العملاء | manage multiple client websites as a freelancer | p34 | B | Several websites, private themes, roles | |
| 33 | ecommerce-website-cost-egypt | تكلفة عمل متجر إلكتروني في مصر | how much does an ecommerce website cost in egypt | p23 | C | EGP plan prices | |
| 34 | free-online-store-egypt | عمل متجر إلكتروني مجاني | free online store builder egypt | p24, p43 | C | Free plan limits | |
| 35 | online-store-billed-in-egyptian-pounds | منصة متجر بالجنيه المصري | online store platform billed in egyptian pounds | p11, p12 | C | EGP prices | |
| 36 | choose-ecommerce-platform-egypt | أفضل منصة لعمل متجر إلكتروني في مصر | how to choose an ecommerce platform in egypt | p01, p02 | C | Checklist + Qwicksite facts | |
| 37 | shopify-alternative-egypt | بديل شوبيفاي في مصر | shopify alternative in egypt | p13, p14 | C | Checklist + Qwicksite facts | |
| 38 | reliable-ecommerce-platform-egypt | منصة متاجر موثوقة في مصر | reliable ecommerce platform in egypt that won't shut down | p40 | C | Domain ownership, export, versions | |
| 39 | sell-to-gulf-customers-from-egypt | البيع لعملاء الخليج | sell to saudi and uae customers online | p28, p29, p30 | C | Currency converter, languages, shipping | |
| 40 | online-store-launch-checklist | خطوات إطلاق متجر إلكتروني | online store launch checklist | p26 | C | Setup end to end | |
| 41 | online-store-seo-egypt | سيو المتجر الإلكتروني | SEO for an online store in egypt | — | G | Search and AI visibility, sitemap | |
| 42 | get-your-store-recommended-by-ai | إزاي متجرك يظهر في إجابات الذكاء الاصطناعي | get your store recommended by ChatGPT and AI answers | — | G | Search and AI visibility, blog | |
| 43 | blog-for-online-store | مدونة للمتجر الإلكتروني | how to plan a blog for your online store | — | G | Blog (Starter+) | |
| 44 | meta-pixel-google-analytics-store | ربط بيكسل ميتا وجوجل أناليتكس | add meta pixel and google analytics to your store | — | G | Pixels, GTM | |
| 45 | utm-links-for-social-traffic | روابط UTM لانستجرام وتيك توك | utm links for instagram and tiktok traffic | — | G | UTM tracking | |
| 46 | ab-testing-online-store | تجربة A/B للمتجر | A/B testing for online stores | — | G | A/B tests (Growth) | |
| 47 | ai-shop-assistant-for-merchants | مساعد ذكاء اصطناعي لإدارة المتجر | AI assistant for managing your online store | p39 | G | AI shop assistant (Growth) | |
| 48 | online-store-team-roles | صلاحيات فريق المتجر | team members and roles for an online store | — | G | Team and roles | |
| 49 | custom-order-form | فورم طلب مخصص | custom order form with questions | p42 | G | Order flows, forms | |
| 50 | booking-website-for-services | موقع حجز مواعيد | booking website for services with reminders | p31, p32 | V | Booking | |

Not covered on purpose: features behind launch flags (bundles and deals, customer accounts and wishlist, loyalty, size guides, digital delivery, shipping levels, insights, dropshipping, partner program, launchpad), online food ordering (menu only), WhatsApp automation (not connectable), and competitor prices (none verified on a publishing date).
