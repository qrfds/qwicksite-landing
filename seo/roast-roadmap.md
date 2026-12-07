# SEO Roast Roadmap: qwicksite.com (2026-12-07)

Verdict: the crawl setup is excellent, but AI engines were quoting a price that's 3× too low and couldn't see a single FAQ answer.

## Shipped in this change

| # | Tier | Issue | Revenue impact | Fix | Status |
|---|---|---|---|---|---|
| 1 | REVENUE | `llms-full.txt`, homepage facts, homepage FAQ and its FAQPage schema said "paid plans start at $9/month"; the live catalog's cheapest paid plan is EGP 549 / USD 25 | ChatGPT, Perplexity and Google quote $9, and visitors who sign up expecting $9 feel misled | One helper, `getStartingPriceText()` in `src/lib/public-plans.ts`, reads the same live catalog as `/pricing` (5-min ISR); copy uses a `{startingPrice}` token | shipped |
| 2 | REVENUE | FAQ answers weren't in the HTML: closed Radix accordion panels aren't rendered, so all 6 answers were missing on `/en` and `/ar` | Answer engines saw the questions without the answers; the FAQPage schema described text not on the page (against Google's guidelines) | `FAQSection` is now a server component using `<details>`/`<summary>` (no JS; answers in HTML) | shipped |
| 3 | REVENUE | Weak or wrong-intent titles: home led with the brand at 68 chars; features "Build stunning websites effortlessly"; pricing "Tiered plans built for local growth"; vs pages were 16–22 chars with no decision term; salon title 69 chars (truncated) | Lower CTR on the main money and comparison queries | New `seoTitle` (en + ar) for 13 pages, 35–54 chars, query first; H1s unchanged | shipped |
| 4 | COMPOUNDING | Organization schema had no `sameAs` | Weaker entity resolution in AI answers | `sameAs` lists the 5 official profiles (shared with the footer) | shipped earlier today |
| 5 | REVENUE (speed) | Every page rendered per request (`no-store`) | Slow FCP/LCP on mobile, which hurts rankings and conversions | Static rendering: 103 routes prerendered and edge-cached | shipped earlier today |

## Passed (no action)

- **robots.txt:** default-allow for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, GPTBot, ClaudeBot and Google-Extended, with a sitemap line. All of these crawlers get 200 + full HTML through Cloudflare.
- **Locales:** 2 (en, ar), both fully translated, with reciprocal hreflang + x-default.
- **Soft 404s:** none; unknown paths return 404.
- **Pricing for AI crawlers:** EGP 0 / 549 / 1,399 / 2,799 is present as plain HTML text for GPTBot, OAI-SearchBot, PerplexityBot and ClaudeBot.
- **Demo wall:** none; "Start Free Now" goes straight to registration, and the free plan needs no card.
- **Money pages:** `/pricing` is in the main nav and the sitemap and has a self-canonical.
- **Backlink loop:** free-plan storefronts (cards-info `qwicksite-footer`) link "Powered By QwickSite".

## Next (owner)

| # | Tier | Issue | Revenue impact | First action | Owner |
|---|---|---|---|---|---|
| 6 | REVENUE | Unverifiable claims on the homepage: "Join thousands of entrepreneurs", "24/7 support & free migration", "more than 67 components" | AI engines and reviewers penalize claims they can't verify; one wrong number undermines the rest | Confirm each claim or replace it with a real count (customers, stores live, support hours) | founder |
| 7 | REVENUE | Hero clutter between the CTA and the product shot: byline, "Published July 25, 2026", and a "(QwickSite, 2026)" self-citation | Pushes the product screenshot below the fold on mobile; reads as SEO filler to humans | Move the byline and dates to the overview article lower on the page; keep the hero to headline, subhead, CTAs and screenshot | founder + dev |
| 8 | COMPOUNDING | The blog has 0 posts (`blogPosts = []`); `/blog` works as a hub of guides | No informational pages to capture "how to sell online in Egypt"-type queries and route them to /pricing | Publish 3 posts aimed at Egypt/MENA merchant questions, each linking to /pricing and a vs page | founder |
| 9 | COMPOUNDING | Backlink profile unknown (no Ahrefs/DataForSEO access in this session) | Can't size the link gap against Zid, Salla, Wix or Shopify for MENA terms | Connect Ahrefs or DataForSEO and run the clean-referring-domains comparison | founder |
| 10 | COMPOUNDING | Founder / foundingDate missing from the schema; no Search Console or Bing verification; IndexNow key 404 | Weaker E-E-A-T; slower discovery of changes | Set the env vars listed in ledger L-0002 and L-0003 | founder |
| 11 | COMPOUNDING | AI visibility isn't tracked | You can't tell whether these fixes earn citations | Connect AI SEO Tracker and run the ai-seo-report skill monthly | founder |

## Fluff (ignore until the rows above ship)

- JSON-LD offer names are lowercase plan IDs (`free`, `starter`) from the API.
- "(QwickSite, 2026)" self-citations repeat across copy; one per section is enough.
