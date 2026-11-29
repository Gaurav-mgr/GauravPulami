import { useMemo } from "react";
import { SKILL_GROUPS } from "../../data/skills";

export function Marquee() {
  const items = useMemo(() => [...new Set(SKILL_GROUPS.flatMap((g) => g.items))], []);
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[var(--line)] py-5 bg-[var(--acc)]" aria-hidden="true">
      <div data-marquee className="flex w-max whitespace-nowrap">
        {loop.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="flex items-center font-mono text-xs uppercase tracking-[0.2em] font-medium text-[color:var(--fg)] sm:text-sm"
          >
            {name}
            <span className="px-8 text-[color:color-mix(in_srgb,var(--fg)_70%,transparent)]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
