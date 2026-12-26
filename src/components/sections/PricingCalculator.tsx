"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown, Minus, Plus, Sparkles, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { CalculatorFeature } from "@/lib/public-plans";
import type { CurrencyView } from "@/lib/pricing-plans";

/**
 * "Plan or add-ons?" calculator (docs/plan-vs-addons-calculator-plan.md). The visitor ticks features and amounts; the backend prices every plan with the add-ons it
 * would need (POST /pricing/advisor/quote) and the cheapest comes first. Currency follows the visitor's location (Egypt: EGP, elsewhere: USD), set by the page.
 */
type Line = { kind: "plan" | "addon" | "owned"; name: string; featureCode?: string; quantity: number; units?: number; unitPrice: number; price: number };
type Option = {
  planId: string;
  planName: string;
  possible: boolean;
  total: number;
  perMonth: number;
  lines: Line[];
  blockers: Array<{ code: string; reason: "no_addon" | "no_price" | "too_large" }>;
  alsoGets: string[];
  lifetime: Array<{ featureCode: string; name: string; price: number; breakEvenMonths: number }>;
};
type Quote = { options: Option[]; bestPlanId: string | null; savingVsNext: number; distanceToNextPlan: { planId: string; planName: string; extra: number } | null };

const API_BASE = process.env.NEXT_PUBLIC_QWICKSITE_API_URL || "https://api.qwicksite.com/api/v1";
const GROUP_ORDER = ["store", "selling", "marketing", "automation", "team", "content", "more"];

type Props = { features: CalculatorFeature[]; currencyView: CurrencyView };

export default function PricingCalculator({ features, currencyView }: Props) {
  const t = useTranslations("pricingCalculator");
  const locale = useLocale();
  const currency = currencyView === "egypt" ? "egp" : "usd";
  const [needs, setNeeds] = useState<Record<string, number>>({});
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [showAll, setShowAll] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>("store");
  const restored = useRef(false);

  const byCode = useMemo(() => new Map(features.map((f) => [f.code, f])), [features]);
  const groups = useMemo(() => {
    const m = new Map<string, CalculatorFeature[]>();
    for (const f of features) m.set(f.group, [...(m.get(f.group) || []), f]);
    return GROUP_ORDER.filter((g) => m.has(g)).map((g) => ({ id: g, items: m.get(g)! }));
  }, [features]);
  const featureName = useCallback((f: CalculatorFeature | undefined, code: string) => (t.has(`features.${code}`) ? t(`features.${code}`) : f?.name || code), [t]);
  const money = useCallback(
    (v: number) => new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", { style: "currency", currency: currency.toUpperCase(), maximumFractionDigits: v % 1 === 0 ? 0 : 2 }).format(v),
    [locale, currency]
  );

  // Restore a shared selection from the address (?need=domain_count:1,store_search:1) once, then keep the address in step so the link can be shared.
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("need");
    if (raw) {
      const restoredNeeds: Record<string, number> = {};
      raw.split(",").forEach((pair) => {
        const [code, amount] = pair.split(":");
        const f = byCode.get(code);
        const n = Math.floor(Number(amount));
        if (f && n > 0) restoredNeeds[code] = f.kind === "switch" ? 1 : Math.min(n, f.max);
      });
      if (Object.keys(restoredNeeds).length) setNeeds(restoredNeeds);
    }
    restored.current = true;
  }, [byCode]);
  useEffect(() => {
    if (!restored.current) return;
    const url = new URL(window.location.href);
    const entries = Object.entries(needs);
    if (entries.length) url.searchParams.set("need", entries.map(([c, a]) => `${c}:${a}`).join(","));
    else url.searchParams.delete("need");
    window.history.replaceState(null, "", url.toString());
  }, [needs]);

  // Price on every change, debounced; a newer request cancels an older one so a slow answer can never overwrite a fresh one.
  useEffect(() => {
    const list = Object.entries(needs).map(([code, amount]) => ({ code, amount }));
    if (!list.length) {
      setQuote(null);
      setStatus("idle");
      return;
    }
    setStatus("loading");
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`${API_BASE}/pricing/advisor/quote`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ needs: list, currency, billing }),
          signal: ctrl.signal,
        });
        const data = await res.json();
        if (!res.ok || !data?.success) throw new Error("quote failed");
        setQuote(data);
        setStatus("idle");
      } catch (e: any) {
        if (e?.name !== "AbortError") setStatus("error");
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [needs, currency, billing]);

  const setAmount = (f: CalculatorFeature, value: number) =>
    setNeeds((prev) => {
      const next = { ...prev };
      const v = f.kind === "switch" ? (value > 0 ? 1 : 0) : Math.max(0, Math.min(f.max, Math.floor(value) || 0));
      if (v > 0) next[f.code] = v;
      else delete next[f.code];
      return next;
    });

  const selectedCount = Object.keys(needs).length;
  const best = quote?.options.find((o) => o.planId === quote.bestPlanId) || null;
  const others = quote ? quote.options.filter((o) => o.planId !== quote.bestPlanId) : [];
  const shown = showAll ? others : others.slice(0, 2);
  const periodLabel = billing === "yearly" ? t("perYear") : t("perMonth");
  const nameOf = (code: string) => featureName(byCode.get(code), code);
  const cap = (v: string) => (v ? v.charAt(0).toUpperCase() + v.slice(1) : v);

  const renderOption = (o: Option, isBest: boolean) => {
    const addonLines = o.lines.filter((l) => l.kind !== "plan");
    const planLine = o.lines.find((l) => l.kind === "plan");
    return (
      <div
        key={o.planId}
        className={`rounded-2xl border p-5 transition ${isBest ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-border/60 bg-card/50"} ${o.possible ? "" : "opacity-80"}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            {isBest ? (
              <Badge className="mb-2 gap-1 bg-primary text-primary-foreground">
                <Sparkles className="h-3 w-3" aria-hidden /> {t("best")}
              </Badge>
            ) : null}
            <h3 className="text-xl font-semibold capitalize">{o.planName}</h3>
          </div>
          {o.possible ? (
            <div className="text-end">
              <div className="text-3xl font-bold tabular-nums">{money(o.total)}</div>
              <div className="text-xs text-muted-foreground">
                {periodLabel}
                {billing === "yearly" ? ` · ${money(o.perMonth)} ${t("perMonth")}` : ""}
              </div>
            </div>
          ) : null}
        </div>

        {o.possible ? (
          <ul className="mt-4 space-y-2 text-sm">
            {planLine ? (
              <li className="flex justify-between gap-3">
                <span>{t("plan")}: {cap(planLine.name)}</span>
                <span className="tabular-nums text-muted-foreground">{money(planLine.price)}</span>
              </li>
            ) : null}
            {addonLines.map((l, i) => (
              <li key={`${l.name}-${i}`} className="flex justify-between gap-3">
                <span>
                  {l.quantity > 1 ? `${l.quantity} × ` : ""}
                  {l.name}
                </span>
                <span className="tabular-nums text-muted-foreground">{money(l.price)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-xl bg-destructive/5 p-3 text-sm">
            <div className="mb-1 flex items-center gap-1 font-medium text-destructive">
              <X className="h-4 w-4" aria-hidden /> {t("cannotTitle")}
            </div>
            <ul className="space-y-1 text-muted-foreground">
              {o.blockers.map((b) => (
                <li key={b.code}>
                  {t(b.reason === "no_addon" ? "cannotNoAddon" : b.reason === "no_price" ? "cannotNoPrice" : "cannotTooLarge", { feature: nameOf(b.code) })}
                </li>
              ))}
            </ul>
          </div>
        )}

        {o.possible && !isBest && o.alsoGets.length > 0 ? (
          <p className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-primary" aria-hidden /> {t("alsoIncludes", { plan: cap(o.planName), count: o.alsoGets.length })}
          </p>
        ) : null}
        {isBest && o.lifetime.length > 0 ? (
          <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
            {o.lifetime.map((l) => (
              <li key={l.featureCode}>{t("payOnce", { feature: nameOf(l.featureCode), amount: money(l.price), months: Math.ceil(l.breakEvenMonths) })}</li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  };

  return (
    <section id="calculator" aria-labelledby="calc-title" className="mt-20 scroll-mt-24 pb-24 lg:pb-0">
      <div className="mx-auto mb-8 max-w-3xl space-y-3 text-center">
        <Badge variant="outline" className="border-primary/30 bg-card/40 px-3 py-1 text-sm">{t("badge")}</Badge>
        <h2 id="calc-title" className="text-3xl font-bold tracking-tight md:text-4xl">{t("title")}</h2>
        <p className="text-muted-foreground md:text-lg">{t("description")}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div className="min-w-0 rounded-2xl border border-border/60 bg-card/50 p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">{t("pickTitle")}</h3>
              <p className="text-sm text-muted-foreground">{t("pickHint")}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-full border border-border/70 bg-background/40 p-1 text-sm" role="group" aria-label="billing">
                {(["monthly", "yearly"] as const).map((b) => (
                  <button key={b} type="button" aria-pressed={billing === b} onClick={() => setBilling(b)} className={`rounded-full px-3 py-1 transition ${billing === b ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                    {t(b === "monthly" ? "perMonth" : "billedYearly")}
                  </button>
                ))}
              </div>
              {selectedCount > 0 ? (
                <button type="button" onClick={() => setNeeds({})} className="text-sm text-primary underline-offset-4 hover:underline">{t("clear")}</button>
              ) : null}
            </div>
          </div>

          <div className="space-y-2">
            {groups.map((g) => {
              const open = openGroup === g.id;
              const count = g.items.filter((f) => needs[f.code]).length;
              return (
                <div key={g.id} className="rounded-xl border border-border/50">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenGroup(open ? null : g.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start font-medium"
                  >
                    <span>
                      {t(`groups.${g.id}`)}
                      {count ? <span className="ms-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">{count}</span> : null}
                    </span>
                    <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  {open ? (
                    <ul className="divide-y divide-border/40 border-t border-border/40">
                      {g.items.map((f) => {
                        const value = needs[f.code] || 0;
                        const label = featureName(f, f.code);
                        return (
                          <li key={f.code} className="flex min-h-14 items-center justify-between gap-3 px-4 py-2.5">
                            <label htmlFor={`need-${f.code}`} className="text-sm leading-tight">{label}</label>
                            {f.kind === "switch" ? (
                              <input
                                id={`need-${f.code}`}
                                type="checkbox"
                                checked={value > 0}
                                onChange={(e) => setAmount(f, e.target.checked ? 1 : 0)}
                                className="h-5 w-5 accent-[hsl(var(--primary))]"
                              />
                            ) : (
                              <div className="flex items-center gap-1">
                                <button type="button" aria-label={t("decrease", { feature: label })} onClick={() => setAmount(f, value - step(f, value, -1))} disabled={value === 0} className="grid h-9 w-9 place-items-center rounded-full border border-border/70 disabled:opacity-40">
                                  <Minus className="h-4 w-4" aria-hidden />
                                </button>
                                <input
                                  id={`need-${f.code}`}
                                  inputMode="numeric"
                                  value={value || ""}
                                  placeholder="0"
                                  onChange={(e) => setAmount(f, Number(e.target.value.replace(/\D/g, "")))}
                                  className="h-9 w-16 rounded-md border border-border/70 bg-background/50 text-center text-sm tabular-nums"
                                />
                                <button type="button" aria-label={t("increase", { feature: label })} onClick={() => setAmount(f, value + step(f, value, 1))} className="grid h-9 w-9 place-items-center rounded-full border border-border/70">
                                  <Plus className="h-4 w-4" aria-hidden />
                                </button>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div id="calc-result" className="min-w-0 scroll-mt-24 space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pe-1" aria-live="polite" style={{ minHeight: 280 }}>
          {selectedCount === 0 ? (
            <div className="grid min-h-[280px] place-items-center rounded-2xl border border-dashed border-border/70 p-8 text-center">
              <div>
                <Sparkles className="mx-auto mb-3 h-8 w-8 text-primary" aria-hidden />
                <p className="font-medium">{t("emptyTitle")}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t("emptyBody")}</p>
              </div>
            </div>
          ) : status === "error" ? (
            <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-5 text-sm">{t("error")}</div>
          ) : !quote ? (
            <div className="space-y-3" role="status" aria-label={t("loading")}>
              <div className="h-44 animate-pulse rounded-2xl bg-muted/50" />
              <div className="h-20 animate-pulse rounded-2xl bg-muted/30" />
            </div>
          ) : (
            <div className={status === "loading" ? "opacity-60 transition" : "transition"}>
              <div className="space-y-4">
                {best ? renderOption(best, true) : null}
                {best && quote.savingVsNext > 0 ? <p className="text-sm font-medium text-primary">{t("youSave", { amount: money(quote.savingVsNext) })}</p> : null}
                {best && quote.distanceToNextPlan && quote.distanceToNextPlan.extra > 0 ? (
                  <p className="text-sm text-muted-foreground">{t("closeBy", { amount: money(quote.distanceToNextPlan.extra), plan: cap(quote.distanceToNextPlan.planName) })}</p>
                ) : null}
                {best ? (
                  <Button asChild className="w-full">
                    <a href="https://app.qwicksite.com/register">{t("startWith", { plan: cap(best.planName) })}</a>
                  </Button>
                ) : null}
                {shown.map((o) => renderOption(o, false))}
                {others.length > 2 ? (
                  <button type="button" onClick={() => setShowAll((v) => !v)} className="text-sm text-primary underline-offset-4 hover:underline">
                    {showAll ? t("hideAll") : t("seeAll")}
                  </button>
                ) : null}
              </div>
            </div>
          )}
          <p className="text-xs text-muted-foreground">{t("notes", { currency: currency.toUpperCase() })}</p>
        </div>
      </div>
      {best && selectedCount > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur lg:hidden">
          <button type="button" onClick={() => document.getElementById("calc-result")?.scrollIntoView({ behavior: "smooth" })} className="flex w-full items-center justify-between gap-3 text-start">
            <span className="text-sm">
              <span className="block text-xs text-muted-foreground">{t("best")}</span>
              <span className="font-semibold capitalize">{best.planName}</span>
            </span>
            <span className="text-lg font-bold tabular-nums">{money(best.total)}</span>
          </button>
        </div>
      ) : null}
    </section>
  );
}

/** Stepper size: single units for small counts, bigger jumps for big numbers so a product count is reachable without 500 clicks. */
function step(f: CalculatorFeature, value: number, dir: 1 | -1): number {
  const v = dir === 1 ? value : value - 1;
  if (f.max >= 2000 && v >= 100) return 100;
  if (f.max >= 200 && v >= 20) return 10;
  if (f.max >= 50 && v >= 10) return 5;
  return 1;
}
