import { ArrowUpRight } from "lucide-react";

export function ProjectLogo({ p, className = "" }) {
  if (p.logoUrl) {
    return <img src={p.logoUrl} alt={`${p.title} logo`} draggable="false" className={`object-contain ${className}`} />;
  }
  return (
    <span className={`font-display text-4xl font-semibold tracking-tight text-[color:var(--fg)] ${className}`}>
      {p.title
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()}
    </span>
  );
}

export function ProjectFace({ p, onOpen, className = "" }) {
  const extra = p.stack.length - 3;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`Open ${p.title}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group flex cursor-pointer flex-col rounded-2xl border border-[var(--line)] bg-[var(--surf)] p-4 text-[color:var(--fg)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--acc)] ${className}`}
    >
      <div className="grid min-h-0 flex-1 place-items-center overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
        <ProjectLogo p={p} className="h-full w-[85%]" />
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.stack.slice(0, 3).map((t) => (
          <li key={t} className="border border-[var(--line2)] px-1.5 py-0.5 font-mono text-[10px] text-[color:var(--mut2)]">
            {t}
          </li>
        ))}
        {extra > 0 && (
          <li className="px-1 py-0.5 font-mono text-[10px] text-[color:var(--mut)]">+{extra}</li>
        )}
      </ul>
      <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-2.5 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors group-hover:text-[color:var(--acc-t)]">
        <span>View</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </div>
  );
}
