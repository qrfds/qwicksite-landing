/**
 * Live pricing data from the virtual_card backend's public plans catalog --
 * so a price/feature-list change made in the admin Plans page shows up here
 * without a code change or redeploy. No auth needed (POST /plans/readAllPlans
 * is deliberately public -- see backend/src/routes/plan.ts), CORS is wide
 * open on that API (`cors({ origin: true })` in backend/server.ts).
 *
 * The number of cards this renders is exactly however many plans come back
 * (public, non-archived, non-vcProvider) -- add or archive a plan in the
 * admin and the landing page's card count follows, no mapping to fix here.
 */

export interface PublicPlan {
  id: string;
  name: string;
  description: string;
  features: string[];
  isFree: boolean;
  isRecommended: boolean;
  price: number;
  yearlyPerMonth: number;
  priceUsd: number;
  yearlyPerMonthUsd: number;
  /** Free trial length; 0 when the plan offers none. */
  trialDays: number;
  /** International visitors give a card to start this plan's trial. */
  trialRequiresCard: boolean;
}

const API_BASE = process.env.QWICKSITE_API_URL || "https://api.qwicksite.com/api/v1";

/** Revalidate every 5 minutes (ISR) -- fresh enough for a price change to
 *  show up quickly without hitting the backend on every single page view. */
const REVALIDATE_SECONDS = 300;

/**
 * Fetches the live public plan catalog. Returns an empty array (never
 * throws) on any failure -- callers fall back to FALLBACK_PLANS in
 * pricing-plans.ts rather than breaking the page if the backend is
 * unreachable for a moment.
 */
export async function fetchPublicPlans(): Promise<PublicPlan[]> {
  try {
    const res = await fetch(`${API_BASE}/plans/readAllPlans`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sort: "price", limit: 50, page: 1 }),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      throw new Error(`readAllPlans responded ${res.status}`);
    }

    const data = await res.json();
    const plans = Array.isArray(data?.plans) ? data.plans : [];

    return plans
      .filter((p: any) => !p.vcProvider)
      .map((p: any) => ({
        id: String(p._id),
        name: p.name,
        description: p.description || "",
        features: Array.isArray(p.features) ? p.features : [],
        isFree: Boolean(p.isFree),
        isRecommended: Boolean(p.isRecommended),
        price: p.price ?? 0,
        yearlyPerMonth: p.yearlyPerMonth ?? p.price ?? 0,
        priceUsd: p.priceUsd ?? 0,
        yearlyPerMonthUsd: p.yearlyPerMonthUsd ?? p.priceUsd ?? 0,
        trialDays: p.isFree ? 0 : Number(p.trialDays) || 0,
        trialRequiresCard: Boolean(p.trialRequiresCard),
      }));
  } catch (err) {
    console.error("[public-plans] failed to fetch live plans, falling back to static pricing", err);
    return [];
  }
}

/**
 * The cheapest paid plan's monthly price, read from the same live catalog as /pricing, so copy that quotes a
 * starting price (homepage FAQ + FAQPage schema, overview facts, llms-full.txt) can never drift from the real
 * price. Copy marks the spot with the literal token {startingPrice} (read via t.raw, so it is not ICU-interpolated).
 */
export async function getStartingPriceText(locale: "en" | "ar"): Promise<string> {
  const plans = await fetchPublicPlans();
  const cheapest = plans
    .filter((plan) => !plan.isFree && plan.price > 0)
    .sort((a, b) => a.price - b.price)[0];

  if (!cheapest) {
    return locale === "ar" ? "السعر المعروض في صفحة الأسعار" : "the monthly price listed on the pricing page";
  }

  const egp = new Intl.NumberFormat("en-US").format(cheapest.price);
  const usd = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(cheapest.priceUsd);

  return locale === "ar"
    ? `${egp} جنيهاً شهرياً (${usd} دولاراً خارج مصر)`
    : `EGP ${egp} per month in Egypt (USD ${usd} elsewhere)`;
}

export function withStartingPrice(text: string, startingPrice: string): string {
  return text.replaceAll("{startingPrice}", startingPrice);
}

export interface CalculatorFeature {
  code: string;
  name: string;
  group: string;
  kind: "count" | "switch";
  unit?: string;
  max: number;
  buyableAsAddon: boolean;
}

/** The features the pricing-page calculator offers (backend: GET /pricing/advisor/catalog). Null on any failure: the page then simply omits the calculator. */
export async function fetchCalculatorCatalog(): Promise<CalculatorFeature[] | null> {
  try {
    const res = await fetch(`${API_BASE}/pricing/advisor/catalog`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data?.features) && data.features.length ? data.features : null;
  } catch (err) {
    console.error("[public-plans] calculator catalog unavailable", err);
    return null;
  }
}
