import { useRef, useState, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReduced } from "../../lib/utils";

const LOG_LINES = [
  { at: 8, text: "$ git checkout -b portfolio" },
  { at: 30, text: "✓ compiling components" },
  { at: 55, text: "✓ unit tests passed  12/12" },
  { at: 78, text: "✓ documentation updated" },
  { at: 96, text: "→ ready for review" },
];

export function Loader() {
  const ref = useRef(null);
  const [gone, setGone] = useState(
    () => typeof window === "undefined" || prefersReduced() || /noloader/.test(window.location.search)
  );

  useLayoutEffect(() => {
    if (gone) {
      window.__gpLoaded = true;
      return undefined;
    }
    const el = ref.current;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const num = el.querySelector("[data-l-num]");
    const bar = el.querySelector("[data-l-bar]");
    const logs = el.querySelectorAll("[data-l-log]");
    const state = { v: 0 };

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            html.style.overflow = prevOverflow;
            window.__gpLoaded = true;
            window.dispatchEvent(new Event("gp:loaded"));
            setGone(true);
            ScrollTrigger.refresh();
          },
        })
        .from("[data-l-in]", { y: 24, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" })
        .to(
          state,
          {
            v: 100,
            duration: 2.4,
            ease: "power2.inOut",
            onUpdate: () => {
              num.textContent = String(Math.round(state.v)).padStart(3, "0");
              bar.style.transform = `scaleX(${state.v / 100})`;
              LOG_LINES.forEach((l, i) => {
                if (state.v >= l.at) logs[i].style.opacity = "1";
              });
            },
          },
          0.3
        )
        .to("[data-l-fade]", { opacity: 0, y: -24, duration: 0.45, ease: "power2.in" }, ">+0.15")
        .to(el, { yPercent: -100, duration: 1, ease: "power4.inOut" }, ">-0.05");
    }, el);

    return () => {
      ctx.revert();
      html.style.overflow = prevOverflow;
    };
  }, [gone]);

  if (gone) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="gp-dark fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg)] px-5 py-6 text-[color:var(--fg)] sm:px-10 sm:py-8"
    >
      <div data-l-fade className="flex flex-col items-center w-fit justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--mut)]">
        <span className="text-[60px] text-[var(--acc)]">Ya Halo</span>
        <span data-l-in className="text-[16px]">Glad to see you :D</span>
      </div>

      <div data-l-fade className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div data-l-in className="font-mono text-xs leading-7 text-[color:var(--mut)] sm:text-sm">
          {LOG_LINES.map((l) => (
            <p key={l.text} data-l-log style={{ opacity: 0 }} className={l.text.startsWith("→") ? "text-[color:var(--acc-t)]" : ""}>
              {l.text}
            </p>
          ))}
        </div>
        <div data-l-in className="flex items-end leading-none text-[var(--acc)]">
          <span
            data-l-num
            className="font-display text-[34vw] font-medium tracking-[-0.06em] tabular-nums sm:text-[18vw]"
          >
            000
          </span>
          <span className="mb-[3vw] ml-2 font-mono text-sm text-[color:var(--mut)] sm:text-xl">%</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--tint)]">
        <div data-l-bar className="h-full origin-left bg-[var(--acc)]" style={{ transform: "scaleX(0)" }} />
      </div>
    </div>
  );
}
