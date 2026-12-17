import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { prefersReduced, clamp01 } from "../../lib/utils";
import { SkillsBackdrop } from "./SkillsBackdrop";
import { SkillLinks } from "./SkillLinks";
import { SKILL_GROUPS } from "../../data/skills";
import { SkillCard } from "./SkillCard";

/* Each line of the big title rises out of its own mask. */
const SKILLS_TITLE = ["What do I bring", "to the table?"];

// from / to: screen height (0 = top) where the rise starts and ends; smooth: 1 = no easing
const TITLE_RISE = { from: 0.95, to: 0.4, smooth: 0.14 };

export function Skills() {
  const rootRef = useRef(null);
  const titleRef = useRef(null);
  const listRef = useRef(null);

  // Title rise: worked out from where the title is on screen right now, so it can't go out of
  // step when sections above change height (no saved scroll positions to go stale).
  useLayoutEffect(() => {
    if (prefersReduced()) return undefined;
    const title = titleRef.current;
    const lines = title.querySelectorAll("[data-rise]");
    let shown = null;
    const update = () => {
      const vh = window.innerHeight;
      const { top } = title.getBoundingClientRect();
      // 0 when the title's top is at 95% of the screen height, 1 when it reaches 40%
      const target = clamp01((vh * TITLE_RISE.from - top) / (vh * (TITLE_RISE.from - TITLE_RISE.to)));
      if (shown === target) return;
      const ease = 1 - Math.pow(1 - TITLE_RISE.smooth, gsap.ticker.deltaRatio());
      shown = shown === null || Math.abs(target - shown) < 0.002 ? target : shown + (target - shown) * ease;
      lines.forEach((line, i) => {
        const p = clamp01((shown - i * 0.2) / 0.8); // second line follows the first
        line.style.transform = `translate3d(0,${((1 - p) * 105).toFixed(2)}%,0)`;
      });
    };
    update();
    gsap.ticker.add(update);
    return () => {
      gsap.ticker.remove(update);
      lines.forEach((line) => (line.style.transform = ""));
    };
  }, []);

  useLayoutEffect(() => {
    if (prefersReduced()) return undefined;
    const ctx = gsap.context(() => {
      rootRef.current.querySelectorAll("[data-skill-photo]").forEach((el) => {
        const drift = () => Number(el.dataset.skillPhoto) * window.innerHeight * 0.3;
        gsap.fromTo(el, { y: drift }, {
          y: () => -drift(),
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="skills" className="relative scroll-mt-16 overflow-hidden pb-28 pt-20 sm:pb-36 sm:pt-24">
      <SkillsBackdrop />

      <div className="relative px-4 ">
        <h2
          ref={titleRef}
          aria-label="What do I bring to the table?"
          className="text-center font-display font-medium leading-none tracking-[-0.045em] text-[color:var(--acc)]"
          style={{ fontSize: "clamp(2.4rem, 11.4vw, 14rem)" }}
        >
          {SKILLS_TITLE.map((line) => (
            <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.14em]">
              <span data-rise className="block whitespace-nowrap will-change-transform">{line}</span>
            </span>
          ))}
        </h2>

        <p data-reveal className="mt-8 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--surf)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--acc)]" />
          04 / Skills
        </p>
        <p data-reveal className="mx-auto mt-5 max-w-xl text-center text-base text-[color:var(--surf)]">
          Development, Git, unit testing, debugging, API basics and documentation: the everyday skills of a Creative Developer.
        </p>

        {/* zig-zag cards joined by lines */}
        <div ref={listRef} className="relative mx-auto mt-20 max-w-[52rem] sm:mt-28 ">
          <SkillLinks boxRef={listRef} />
          <ul className="relative flex flex-col">
            {SKILL_GROUPS.map((g, i) => (
              <li
                key={g.title}
                className={`w-[88%] max-w-[21rem] sm:w-[44%] ${i % 2 ? "self-end" : "self-start"} ${i ? "mt-14 sm:-mt-20" : ""}`}
              >
                <SkillCard group={g} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
