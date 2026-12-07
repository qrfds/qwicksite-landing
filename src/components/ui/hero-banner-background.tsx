// Hero background: the same flowing blue paths the framer-motion version drew, rendered once as static SVG
// and given a slow CSS drift on the wrapper (transform + opacity only, so it runs on the compositor with no JS).
// The old version animated 144 motion.path elements' pathLength/pathOffset every frame, which cost ~2s of TBT on mobile.

const PATH_BLUE = {
  light: "#60A5FA",
  mid: "#3B82F6",
  deep: "#2563EB",
};

const PATH_COUNT = 36;
// Draw every other path: half the nodes, and at this stroke width the density reads the same.
const PATH_STEP = 2;

function buildPaths(position: number) {
  const paths = [];
  for (let i = 0; i < PATH_COUNT; i += PATH_STEP) {
    paths.push({
      id: i,
      d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${
        312 - i * 5 * position
      } ${216 - i * 6} ${152 - i * 5 * position} ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
        684 - i * 5 * position
      } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
      width: 0.5 + i * 0.03,
      color: i < 12 ? PATH_BLUE.light : i < 24 ? PATH_BLUE.mid : PATH_BLUE.deep,
      opacity: Math.min(0.08 + i * 0.012, 0.5),
    });
  }
  return paths;
}

const PATHS = [...buildPaths(1), ...buildPaths(-1)];

function PathLayer({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 696 316"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
    >
      {PATHS.map((path, index) => (
        <path
          key={index}
          d={path.d}
          stroke={path.color}
          strokeWidth={path.width}
          strokeOpacity={path.opacity}
        />
      ))}
    </svg>
  );
}

export function HeroBannerBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      <div className="hero-paths-drift absolute inset-0">
        <PathLayer className="absolute inset-0 h-full w-full" />
        <PathLayer className="absolute inset-0 h-full w-full translate-y-[38%] scale-[1.15] opacity-90" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(59,130,246,0.14)_0%,transparent_75%)]" />
    </div>
  );
}
