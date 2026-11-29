import aboutportrait from "../../assets/about.png";

const RINGS = {
  cx: 0.5,
  cy: 0.82,
  radii: [
    { rx: 0.29, ry: 0.4 },
    { rx: 0.44, ry: 0.6 },
    { rx: 0.59, ry: 0.8 },
  ],
};

function TechRings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible text-[var(--fg)]"
    >
      {RINGS.radii.map((r, k) => (
        <path
          key={k}
          d={`M${(RINGS.cx - r.rx) * 100} ${RINGS.cy * 100} A${r.rx * 100} ${r.ry * 100} 0 0 1 ${(RINGS.cx + r.rx) * 100} ${RINGS.cy * 100}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity={0.24 - k * 0.05}
        />
      ))}
    </svg>
  );
}

export function AboutPortrait({ className }) {
  return (
    <div data-depth="12" className={className}>
      <TechRings />
      <img
        data-hero-portrait
        src={aboutportrait}
        alt="Portrait of Gaurav Pulami"
        width="1191"
        height="1222"
        className="h-full w-full  select-none"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, #000 56%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, #000 66%, transparent 100%)",
        }}
      />

    </div>
  );
}
