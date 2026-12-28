type Vendors = { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

/** The vendor scripts load after the page is interactive (the pixel later still), so wait a while for each instead of dropping early events. */
function whenReady(name: keyof Vendors, send: (fn: (...a: unknown[]) => void) => void, triesLeft = 10) {
  const fn = (window as unknown as Vendors)[name];
  if (fn) send(fn);
  else if (triesLeft > 0) setTimeout(() => whenReady(name, send, triesLeft - 1), 1000);
}

/**
 * Challenge events for GA4 and the Meta pixel (both loaded by components/analytics/Analytics.tsx, and absent in dev).
 * Never sends anything about the visitor, only what was pressed.
 */
export function trackChallenge(event: string, params: Record<string, string | number> = {}) {
  whenReady("gtag", (gtag) => gtag("event", `challenge_${event}`, params));
  whenReady("fbq", (fbq) => fbq("trackCustom", `Challenge_${event}`, params));
}
