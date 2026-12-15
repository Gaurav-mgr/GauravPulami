import { useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { PROJECTS, FILTERS } from "../../data/projects";
import { penBridge, PEN } from "../penScene";
import { sceneOut, clamp01, sceneEase, lerp, rad } from "../../lib/utils";
import { Words } from "../../components/ui/SectionHeading";
import penImg from "../../assets/fountain-pen.svg";
import { ProjectFace } from "../../components/ui/ProjectCard";
import { PROFILE } from "../../data/profile";

const SCENE = {
  start: 0.2,
  morph: 0.7,
  done: 0.92,
  spin: 180,
  reveal: 0.04,
  step: 33,
  pillStep: 33,
};

const JITTER = [-2, 1.5, -1, 2, -1.5, 1];

export function ArcStage({ filter, setFilter, onOpen }) {
  const stageRef = useRef(null);
  const penRef = useRef(null);
  const ringRef = useRef(null);
  const endRef = useRef(null);
  const titleRef = useRef(null);
  const hintRef = useRef(null);
  const countRef = useRef(null);
  const cardEls = useRef([]);
  const pillEls = useRef([]);
  const renderRef = useRef(() => { });
  const S = useRef({
    p: 0,
    target: 0,
    W: 1200,
    H: 700,
    nF: PROJECTS.length,
    titleEnd: { x: 320, y: 140 },
    cards: PROJECTS.map((_, i) => ({ slot: i, vis: 1 })),
  });

  const count = (id) =>
    id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === id).length;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const section = stage.parentElement;
    const s = S.current;

    const measure = () => {
      const r = stage.getBoundingClientRect();
      s.W = r.width;
      s.H = r.height;
      gsap.set(titleRef.current, { x: 0, y: 0, scale: 1 });
      const hr = titleRef.current.getBoundingClientRect();
      const e = endRef.current.getBoundingClientRect();
      s.titleEnd = { x: e.left - r.left, y: e.bottom - r.top };
      const rg = document.createRange();
      rg.selectNodeContents(titleRef.current);
      const tw = rg.getBoundingClientRect();
      s.title = { left: hr.left - r.left, top: hr.top - r.top, w: Math.max(e.left - hr.left, tw.width, 1), h: hr.height };
      penBridge.start = { x: s.titleEnd.x + 10, y: s.titleEnd.y + 2, left: r.left };
      penBridge.arcPen = penRef.current;
    };

    const render = () => {
      const { W, H, p, nF } = s;
      const narrow = W < 640;
      const fit = narrow ? Math.min(0.6, Math.max(0.42, W / 760)) : Math.min(1.05, Math.max(0.72, W / 1440));
      const P0 = { x: W / 2, y: H * 0.58 };
      const AC = { x: W / 2, y: H * 0.82 };
      const AR = { x: narrow ? W * 0.34 : Math.min(W * 0.385, 600), y: H * 0.42 };
      const OR = { x: Math.min(W * 0.26, 400), y: H * 0.24 };

      const a = sceneOut(clamp01((p - SCENE.start) / 0.12));
      const q = sceneEase(clamp01((p - SCENE.start) / (SCENE.done - SCENE.start)));
      const u = sceneEase(clamp01((p - SCENE.morph) / (SCENE.done - SCENE.morph)));
      const spin = SCENE.spin * (1 - q);
      const cx = lerp(P0.x, AC.x, u);
      const cy = lerp(P0.y, AC.y, u);
      const rx = lerp(OR.x, AR.x, u) * a;
      const ry = lerp(OR.y, AR.y, u) * a;
      const step = lerp(360 / Math.max(nF, 1), narrow ? 28 : SCENE.step, u);

      const T = s.title;
      if (T && titleRef.current) {
        const tt = sceneEase(clamp01(p / SCENE.start));
        const k0 = Math.min(1.7, (W * 0.86) / T.w);
        gsap.set(titleRef.current, {
          x: lerp((W - T.w * k0) / 2 - T.left, 0, tt),
          y: lerp(H * 0.47 - (T.h * k0) / 2 - T.top, 0, tt),
          scale: lerp(k0, 1, tt),
        });
      }

      s.cards.forEach((c, i) => {
        const el = cardEls.current[i];
        if (!el) return;
        const th = 90 + spin + ((nF - 1) / 2 - c.slot) * step;
        const depth = -Math.sin(rad(th));
        const gap = (SCENE.morph - SCENE.reveal - SCENE.start) / PROJECTS.length;
        const ei = sceneOut(clamp01((p - (SCENE.start + i * gap)) / (gap * 1.1)));
        const rr = 0.35 + 0.65 * ei;
        gsap.set(el, {
          x: cx + rx * rr * Math.cos(rad(th)),
          y: cy - ry * rr * Math.sin(rad(th)),
          xPercent: -50,
          yPercent: -50,
          rotation: JITTER[i % JITTER.length] + (90 - th) * lerp(0.07, 0.16, u),
          scale: fit * lerp(1, 0.92, u) * (0.35 + 0.65 * a * ei) * (0.6 + 0.4 * c.vis) * (1 + 0.1 * depth * (1 - u)),
          autoAlpha: a * ei * c.vis,
          zIndex: u < 0.55 ? (depth > 0 ? 40 : 10) : 20 + Math.round(c.slot),
          pointerEvents: a * ei * c.vis > 0.5 ? "auto" : "none",
        });
      });

      const ring = ringRef.current;
      if (ring) {
        ring.setAttribute("cx", cx);
        ring.setAttribute("cy", cy);
        ring.setAttribute("rx", Math.max(rx, 0.1));
        ring.setAttribute("ry", Math.max(ry, 0.1));
        ring.style.opacity = String(0.35 * a * (1 - u));
        ring.style.strokeDashoffset = String(spin * 0.8);
      }

      const penH = Math.min(H * 0.62, 560);
      const r0 = 32;
      const nib0 = {
        x: P0.x - Math.sin(rad(r0)) * (penH / 2),
        y: P0.y + Math.cos(rad(r0)) * (penH / 2),
      };
      const nib1 = { x: s.titleEnd.x + 10, y: s.titleEnd.y + 2 };
      gsap.set(penRef.current, {
        x: lerp(nib0.x, nib1.x, u),
        y: lerp(nib0.y, nib1.y, u),
        scale: lerp(penH / PEN.h, 0.22, u),
        rotation: lerp(r0, 42, u) + Math.sin(p * 30) * 3 * (1 - u),
      });

      const pv = clamp01((p - 0.86) / 0.11);
      const rxf = AR.x * (narrow ? 0.85 : 0.4);
      const ryf = AR.y * (narrow ? 0.3 : 0.4);
      FILTERS.forEach((_, j) => {
        const el = pillEls.current[j];
        if (!el) return;
        const t = clamp01(pv * 1.7 - j * 0.1);
        const th = 90 + ((FILTERS.length - 1) / 2 - j) * (narrow ? 38 : SCENE.pillStep);
        const rr = 0.75 + 0.25 * sceneOut(t);
        gsap.set(el, {
          x: AC.x + rxf * Math.cos(rad(th)) * rr,
          y: AC.y - ryf * Math.sin(rad(th)) * rr,
          xPercent: -50,
          yPercent: -50,
          rotation: (90 - th) * 0.7,
          scale: fit * (narrow ? 1.25 : 1) * (0.6 + 0.4 * t),
          autoAlpha: t,
          pointerEvents: t > 0.9 ? "auto" : "none",
        });
      });
      if (countRef.current) {
        gsap.set(countRef.current, {
          x: AC.x,
          y: AC.y - 34 * fit,
          xPercent: -50,
          yPercent: -50,
          autoAlpha: pv,
        });
      }
      if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp01(p / 0.1));
    };
    renderRef.current = render;

    const ctx = gsap.context(() => {
      gsap.set(penRef.current, { xPercent: -50, yPercent: -100, transformOrigin: "50% 100%" });
      gsap.set(titleRef.current, { transformOrigin: "0 0" });
      measure();

      const trig = ScrollTrigger.create({
        trigger: section,
        start: "top top+=64",
        end: "bottom bottom",
        onUpdate: (self) => {
          s.target = self.progress;
        },
        onRefresh: (self) => {
          s.target = s.p = self.progress;
          render();
        },
      });
      s.target = s.p = trig.progress;
      render();

      const intro = { trigger: section, start: "top 75%", once: true };
      gsap.from(stage.querySelectorAll(".gp-word"), {
        yPercent: 115,
        duration: 0.9,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: intro,
      });
      gsap.from(stage.querySelectorAll("[data-intro]"), {
        opacity: 0,
        y: 40,
        duration: 0.8,
        scrollTrigger: intro,
      });
      gsap.from(penRef.current, { opacity: 0, duration: 1, delay: 0.2, scrollTrigger: intro });
    }, stage);

    const tick = () => {
      const d = s.target - s.p;
      if (Math.abs(d) > 0.0002) {
        s.p += d * 0.14;
        render();
      }
    };
    gsap.ticker.add(tick);

    const remeasure = () => {
      measure();
      render();
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(remeasure) : null;
    ro?.observe(stage);
    document.fonts?.ready.then(remeasure);

    return () => {
      gsap.ticker.remove(tick);
      ro?.disconnect();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const s = S.current;
    const keep = PROJECTS.map((p) => filter === "all" || p.category === filter);
    const tl = gsap.timeline({
      defaults: { duration: 0.75, ease: "power3.inOut", onUpdate: () => renderRef.current() },
    });
    tl.to(s, { nF: keep.filter(Boolean).length }, 0);
    let k = 0;
    PROJECTS.forEach((_, i) => {
      tl.to(s.cards[i], keep[i] ? { slot: k++, vis: 1 } : { vis: 0 }, 0);
    });
    return () => {
      tl.kill();
    };
  }, [filter]);

  return (
    <div ref={stageRef} className="sticky top-16 z-10 h-[calc(100svh-4rem)] overflow-hidden">
      <div className="pointer-events-none relative z-20 mx-auto max-w-6xl px-5 pt-6 sm:px-8">
        <p
          data-intro
          className="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--mut)]"
        >
          03 / Projects
        </p>
        <h2 ref={titleRef} className="font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          <Words parts={[" What have I done so far?"]} />
          <span ref={endRef} aria-hidden="true" className="inline-block h-[0.1em] w-0 align-baseline" />
        </h2>
      </div>

      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <ellipse
          ref={ringRef}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 9"
          strokeLinecap="round"
          style={{ opacity: 0 }}
        />
      </svg>

      <img
        ref={penRef}
        src={penImg}
        alt=""
        width={PEN.w}
        height={PEN.h}
        draggable="false"
        className="pointer-events-none absolute left-0 top-0 z-[25] select-none"
        style={{
          width: PEN.w,
          height: PEN.h,
          maxWidth: "none",
          filter: "drop-shadow(0 18px 22px rgba(58,15,52,0.3))",
        }}
      />

      {PROJECTS.map((p, i) => (
        <article
          key={p.title}
          ref={(el) => (cardEls.current[i] = el)}
          className=" absolute left-0 top-0 h-[234px] w-[260px] will-change-transform "
        >
          <ProjectFace
            p={p}
            onOpen={() => onOpen(i)}
            className="h-full shadow-[0_24px_40px_-24px_rgba(58,15,52,0.5)] bg-[var(--surf)]/10 backdrop-blur-sm  transition-transform duration-300 hover:scale-[1.06]"
          />
        </article>
      ))}

      <div role="tablist" aria-label="Project categories" className="pointer-events-none absolute inset-0 z-[45]">
        {FILTERS.map((f, j) => (
          <button
            key={f.id}
            ref={(el) => (pillEls.current[j] = el)}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`invisible absolute left-0 top-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f.id
              ? "border-[var(--fg)] bg-[var(--fg)] text-[color:var(--bg)]"
              : "border-[var(--line2)] text-[color:var(--mut2)] hover:border-[var(--line3)] hover:text-[color:var(--fg)]"
              }`}
          >
            {f.label}
            <span className="ml-2 font-mono text-xs opacity-60">{count(f.id)}</span>
          </button>
        ))}
      </div>

      <p
        ref={countRef}
        className=" invisible absolute left-0 top-0 z-[44] text-[16px]  text-[color:var(--fg)]"
      >
        <a href={PROFILE.profile} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--acc)] transition:color duration-[0.3s]"><span className="font-semibold flex items-center gap-2">Github Profile <ArrowUpRight /></span></a>
      </p>

      <div
        ref={hintRef}
        className="pointer-events-none absolute bottom-5 left-1/2 z-30 -translate-x-1/2 text-center font-mono text-[11px] uppercase tracking-[0.3em]"
      >
        Scroll
        <ArrowDown className="mx-auto mt-2 h-4 w-4 animate-bounce" />
      </div>
    </div>
  );
}
