"use client";

import { useEffect, useState } from "react";
import styles from "./challenge.module.css";
import { challengeRegister } from "./links";

const CLOSES = Date.parse("2027-01-31T23:59:59+02:00");

/** Whole days left, counted in the browser so a cached page never shows an old number. */
export function DaysLeft({ ar }: { ar: boolean }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(Math.max(0, Math.ceil((CLOSES - Date.now()) / 86_400_000))), []);
  return <span className="tabular-nums">{days === null ? "—" : days.toLocaleString(ar ? "ar-EG" : "en-US")}</span>;
}

/** Phone-only call to action that appears once the hero button has scrolled away. */
export function CtaDock({ label }: { label: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    if (!hero) return;
    const watch = new IntersectionObserver(([e]) => setShown(!e.isIntersecting && e.boundingClientRect.top < 0));
    watch.observe(hero);
    return () => watch.disconnect();
  }, []);
  return (
    <div className={`${styles.dock} ${shown ? "" : styles.dockHidden} fixed inset-x-0 bottom-0 z-40 border-t border-[#dcb768]/30 bg-[#05080f]/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden`}>
      <a className={`${styles.cta} w-full`} href={challengeRegister} data-track="dock">{label}</a>
    </div>
  );
}
