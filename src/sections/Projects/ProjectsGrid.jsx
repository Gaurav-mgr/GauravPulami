import { useRef, useMemo, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, FILTERS } from "../../data/projects";
import { prefersReduced } from "../../lib/utils";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { ProjectFace } from "../../components/ui/ProjectCard";
import { PROFILE } from "../../data/profile";

const PATTERNS = Array.from({ length: 6 }, (_, i) => ({
  span: ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-6", "md:col-span-6"][i],
  rot: 0,
}));

export function ProjectsGrid({ filter, setFilter, onOpen }) {
  const gridRef = useRef(null);

  const visible = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const count = (id) =>
    id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === id).length;

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".gp-card");
      gsap.set(cards, { rotation: (i, el) => Number(el.dataset.rot), zIndex: 1 });
      if (prefersReduced()) return;

      gsap.set(cards, { opacity: 0, y: 70, scale: 0.9 });
      const play = () =>
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.3)",
        });

      if (grid.getBoundingClientRect().top < window.innerHeight * 0.85) {
        play();
      } else {
        ScrollTrigger.create({ trigger: grid, start: "top 85%", once: true, onEnter: play });
      }
    }, gridRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filter]);

  const tiltIn = (e) =>
    gsap.to(e.currentTarget, {
      rotation: 0,
      scale: 1.03,
      zIndex: 20,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });

  const tiltOut = (e) =>
    gsap.to(e.currentTarget, {
      rotation: Number(e.currentTarget.dataset.rot),
      scale: 1,
      zIndex: 1,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading eyebrow="03 / Projects" title="Tested work, pinned up.">
        Web, mobile and .NET work, plus testing and documentation samples. Filter the board by category.
      </SectionHeading>

      <div data-reveal className="mb-14 flex flex-wrap gap-3" role="tablist" aria-label="Project categories">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f.id
              ? "border-[var(--fg)] bg-[var(--fg)] text-[color:var(--bg)]"
              : "border-[var(--line2)] text-[color:var(--mut2)] hover:border-[var(--line3)] hover:text-[color:var(--fg)]"
              }`}
          >
            {f.label}
            <span className="ml-2 font-mono text-xs opacity-60">{count(f.id)}</span>
          </button>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
        {visible.map((p, i) => {
          const pat = PATTERNS[i % PATTERNS.length];
          return (
            <article
              key={`${filter}-${p.title}`}
              data-rot={pat.rot}
              onMouseEnter={tiltIn}
              onMouseLeave={tiltOut}
              className={`gp-card relative ${pat.span}`}
            >
              <ProjectFace p={p} onOpen={() => onOpen(PROJECTS.indexOf(p))} className="h-[300px] sm:h-[340px]" />
            </article>
          );
        })}
      </div>

      <div data-reveal className="mt-16">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-sm font-medium underline decoration-2 underline-offset-8 transition hover:text-[color:var(--acc-t)]"
        >
          See everything on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
