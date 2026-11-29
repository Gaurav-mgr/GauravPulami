/* Fireflies drifting around the Skills section (CSS-only motion; each one gets its own path, speed and glow rhythm) */
const FIREFLIES = Array.from({ length: 28 }, (_, i) => {
  const r = (n) => {
    const v = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  const d = (n, range) => `${Math.round((r(n) - 0.5) * range)}px`;
  return {
    left: `${Math.round(r(1) * 96)}%`,
    top: `${Math.round(r(2) * 94)}%`,
    size: 3 + Math.round(r(3) * 4),
    style: {
      "--x1": d(4, 220), "--y1": d(5, 160),
      "--x2": d(6, 260), "--y2": d(7, 200),
      "--x3": d(8, 220), "--y3": d(9, 160),
      "--fd": `${(14 + r(10) * 16).toFixed(1)}s`,
      "--gd": `${(2.2 + r(11) * 3).toFixed(1)}s`,
      "--fl": `${(-r(12) * 20).toFixed(1)}s`,
    },
  };
});

export function Fireflies() {
  return (
    <div aria-hidden="true" className="gp-flies pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {FIREFLIES.map((f, i) => (
        <span key={i} className="gp-fly" style={{ left: f.left, top: f.top, width: f.size, height: f.size, ...f.style }} />
      ))}
    </div>
  );
}
