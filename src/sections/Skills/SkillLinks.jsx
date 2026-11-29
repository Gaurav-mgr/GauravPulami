import { useState, useEffect } from "react";

/* Optional card pictures: src/assets/skill-cards/, named after the card
   (development, testing-debugging, git-apis, ui-design). */
export const SKILL_LINKS = { a: "#EAAA00", b: "#b0679b" }; // connector line / dot colours

/* Curved lines behind the cards. "a" chains each card to the next; "b" joins cards on the same side. */
export function SkillLinks({ boxRef }) {
  const [lines, setLines] = useState({ w: 0, h: 0, paths: [] });

  // useEffect: the card area's ref is only set after this child has mounted
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const draw = () => {
      const base = box.getBoundingClientRect();
      const points = (key) =>
        Array.from(box.querySelectorAll(`[data-link="${key}"]`), (el) => {
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top };
        });
      const curve = (p, q) => {
        // different sides: smooth S-curve; same side: gentle bow outwards
        if (Math.abs(q.x - p.x) > 60) {
          const mid = (p.x + q.x) / 2;
          return `M${p.x},${p.y} C${mid},${p.y} ${mid},${q.y} ${q.x},${q.y}`;
        }
        return `M${p.x},${p.y} C${p.x - 44},${p.y + 90} ${q.x - 44},${q.y - 90} ${q.x},${q.y}`;
      };
      const a = points("a");
      const b = points("b");
      const paths = [
        ...a.slice(1).map((q, i) => ({ d: curve(a[i], q), color: SKILL_LINKS.a })),
        ...b.slice(2).map((q, i) => ({ d: curve(b[i], q), color: SKILL_LINKS.b })),
      ];
      setLines({ w: box.offsetWidth, h: box.offsetHeight, paths });
    };
    draw();
    document.fonts?.ready.then(draw);
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }, [boxRef]);

  return (
    <svg data-skill-links aria-hidden="true" width={lines.w} height={lines.h} className="pointer-events-none absolute left-0 top-0 overflow-visible">
      {lines.paths.map((l, i) => (
        <path key={i} d={l.d} fill="none" stroke={l.color} strokeWidth="1.25" opacity="0.8" />
      ))}
    </svg>
  );
}
