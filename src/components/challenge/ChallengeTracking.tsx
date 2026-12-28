"use client";

import { useEffect } from "react";
import { trackChallenge } from "./track";

/** Reports clicks on anything marked `data-track` and each marked section the visitor actually reaches, so the page's drop-off is visible. */
export default function ChallengeTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-track]");
      if (el) trackChallenge("cta_click", { place: el.dataset.track as string });
    };
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          trackChallenge("section_view", { section: (entry.target as HTMLElement).dataset.section as string });
          seen.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );
    document.addEventListener("click", onClick);
    document.querySelectorAll("[data-section]").forEach((el) => seen.observe(el));
    return () => {
      document.removeEventListener("click", onClick);
      seen.disconnect();
    };
  }, []);

  return null;
}
