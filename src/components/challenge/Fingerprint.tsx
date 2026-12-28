import styles from "./challenge.module.css";

/** Ridges are broken, slightly uneven ellipses, computed so server and client draw the same print. */
const ridges = Array.from({ length: 17 }, (_, i) => {
  const rx = 14 + i * 13;
  const ry = 20 + i * 17;
  const from = -2.6 + Math.sin(i * 2.3) * 0.9;
  const span = 4.3 + Math.cos(i * 1.7) * 1.1;
  const points = Array.from({ length: 49 }, (_, k) => {
    const a = from + (span * k) / 48;
    const wobble = 1 + 0.035 * Math.sin(a * 3 + i * 0.7);
    return `${(250 + rx * wobble * Math.cos(a)).toFixed(1)} ${(320 + ry * wobble * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
});

export default function Fingerprint({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 640" fill="none" aria-hidden="true" className={`${styles.print} ${className ?? ""}`}>
      <defs>
        <linearGradient id="ridge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#47c8e0" />
          <stop offset="0.55" stopColor="#dcb768" />
          <stop offset="1" stopColor="#fbf0cd" />
        </linearGradient>
      </defs>
      {ridges.map((d, i) => (
        <path key={i} d={d} pathLength={1} stroke="url(#ridge)" strokeWidth="2.2" strokeLinecap="round" style={{ animationDelay: `${i * 70}ms` }} />
      ))}
    </svg>
  );
}
