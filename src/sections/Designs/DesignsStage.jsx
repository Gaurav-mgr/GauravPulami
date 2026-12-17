import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DESIGN_ITEMS } from "../../data/designs";
import { sceneEase, clamp01, lerp, rad, sceneOut } from "../../lib/utils";
import { PEN, penBridge } from "../penScene";
import penImg from "../../assets/fountain-pen.svg";
import { DesignFace } from "../../components/ui/DesignFace";
import { Words } from "../../components/ui/SectionHeading";
import { PROFILE } from "../../data/profile";

const DESIGN = {
  perCard: 28,
  lead: 70,
  intro: 0.2,
  aspect: 0.76,
  gap: 0.08,
  slices: 16, // vertical strips per card; more = smoother bend
  curve: 0.52, // cylinder radius as a share of stage width; smaller = stronger wrap
};

export function DesignsStage() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const penRef = useRef(null);
  const titleRef = useRef(null);
  const endRef = useRef(null);
  const rowRef = useRef(null);
  const cardEls = useRef([]);
  const N = DESIGN_ITEMS.length;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    const s = { p: 0, target: 0, W: 1200, H: 700, titleEnd: { x: 320, y: 140 }, title: null, dirty: true };

    const measure = () => {
      const r = stage.getBoundingClientRect();
      s.W = r.width;
      s.H = r.height;
      const dh = Math.min(s.H * 0.37, s.W * 0.52, 380);
      s.dh = dh;
      s.dw = dh * DESIGN.aspect;
      // The camera sits on the cylinder's axis, so cards grow toward both edges.
      s.R = Math.max(s.W * DESIGN.curve, s.dw * 1.4);
      s.cy = Math.max(s.H * 0.36, dh * 0.7 + 16);
      stage.style.setProperty("--dw", `${s.dw}px`);
      stage.style.setProperty("--dh", `${dh}px`);
      stage.style.setProperty("--sw", `${s.dw / DESIGN.slices}px`);
      stage.style.setProperty("--cy", `${s.cy}px`);
      stage.style.setProperty("--R", `${s.R}px`);
      stage.style.setProperty("--copy", `${s.cy + dh / 2 + Math.max(s.H * 0.09, 36)}px`);
      gsap.set(titleRef.current, { x: 0, y: 0, scale: 1 });
      const hr = titleRef.current.getBoundingClientRect();
      const e = endRef.current.getBoundingClientRect();
      s.titleEnd = { x: e.left - r.left, y: e.bottom - r.top };
      s.title = { left: hr.left - r.left, top: hr.top - r.top, w: Math.max(e.left - hr.left, 1), h: hr.height };
      s.dirty = true;
    };

    const render = () => {
      const { W, H, p } = s;
      const tt = sceneEase(clamp01(p / DESIGN.intro));
      const T = s.title;
      if (T) {
        const k0 = Math.min(1.7, (W * 0.86) / T.w);
        gsap.set(titleRef.current, {
          x: lerp((W - T.w * k0) / 2 - T.left, 0, tt),
          y: lerp(H * 0.47 - (T.h * k0) / 2 - T.top, 0, tt),
          scale: lerp(k0, 1, tt),
        });
      }
      const P0 = { x: W / 2, y: H * 0.58 };
      const penH = Math.min(H * 0.62, 560);
      const r0 = 32;
      const nib0 = { x: P0.x - Math.sin(rad(r0)) * (penH / 2), y: P0.y + Math.cos(rad(r0)) * (penH / 2) };
      const nib1 = { x: s.titleEnd.x + 10, y: s.titleEnd.y + 2 };
      s.pose = {
        x: lerp(nib0.x, nib1.x, tt),
        y: lerp(nib0.y, nib1.y, tt),
        scale: lerp(penH / PEN.h, 0.22, tt),
        rot: lerp(r0, 42, tt) + Math.sin(p * 30) * 3 * (1 - tt),
      };

      const prog = clamp01((p - DESIGN.intro) / (0.94 - DESIGN.intro));
      const arrive = sceneOut(clamp01((p - DESIGN.intro * 0.7) / (DESIGN.intro * 0.3)));
      const { dw, R } = s;
      const pitch = dw * (1 + DESIGN.gap);
      // Index of the card at the centre. Starts and ends with cards on both sides.
      const edge = N > 5 && s.W >= 600 ? 2 : 0;
      const centre = lerp(edge, N - 1 - edge, prog);
      const sw = dw / DESIGN.slices;
      const enter = (1 - arrive) * W * 0.5;
      rowRef.current.style.opacity = String(arrive);
      for (let i = 0; i < N; i++) {
        const el = cardEls.current[i];
        if (!el) continue;
        const u = (i - centre) * pitch + enter; // distance along the curve
        if (arrive <= 0.01 || (Math.abs(u) - dw / 2) / R > 1.1) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        const strips = el.children;
        for (let k = 0; k < strips.length; k++) {
          const a = (u - dw / 2 + (k + 0.5) * sw) / R;
          const strip = strips[k];
          if (Math.abs(a) > 1.15) {
            strip.style.visibility = "hidden";
            continue;
          }
          strip.style.visibility = "inherit";
          strip.style.transform = `translate3d(${(R * Math.sin(a)).toFixed(2)}px,0,${(R * (1 - Math.cos(a))).toFixed(2)}px) rotateY(${(-a).toFixed(4)}rad)`;
        }
      }
      renderPen();
    };

    const pinTop = () => parseFloat(getComputedStyle(document.documentElement).fontSize) * 4;
    const renderPen = () => {
      const pen = penRef.current;
      const st = penBridge.start;
      const pose = s.pose;
      if (!pen || !st || !pose) return;
      const vh = window.innerHeight;
      const top = pinTop();
      const r = stage.getBoundingClientRect();
      const g = clamp01((vh - r.top) / (vh - top));
      const arc = penBridge.arcPen;
      if (arc) arc.style.visibility = g > 0.0005 ? "hidden" : "visible";
      const on = g > 0.0005 && r.top > -vh;
      pen.style.visibility = on ? "visible" : "hidden";
      if (!on) return;
      const e = sceneEase(g);
      const dip = Math.sin(Math.PI * e);
      gsap.set(pen, {
        x: lerp(st.left + st.x, r.left + pose.x, e) + dip * s.W * 0.04,
        y: lerp(top + st.y, r.top + pose.y, e) + dip * s.H * 0.1,
        scale: lerp(0.22, pose.scale, e),
        rotation: lerp(42, pose.rot, e),
      });
    };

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
          s.dirty = true;
        },
      });
      s.target = s.p = trig.progress;

      const intro = { trigger: section, start: "top 35%", once: true };
      gsap.from(stage.querySelectorAll(".gp-word"), { yPercent: 115, duration: 0.9, stagger: 0.06, ease: "power4.out", scrollTrigger: intro });
      gsap.from(stage.querySelectorAll("[data-intro]"), { opacity: 0, y: 40, duration: 0.8, scrollTrigger: intro });
    }, stage);

    let lastY = -1;
    const tick = () => {
      const d = s.target - s.p;
      const y = window.scrollY;
      if (Math.abs(d) > 0.0002) s.p += d * 0.14;
      else if (!s.dirty) {
        if (y !== lastY) {
          lastY = y;
          renderPen();
        }
        return;
      }
      lastY = y;
      s.dirty = false;
      render();
    };
    gsap.ticker.add(tick);

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(stage);
    document.fonts?.ready.then(measure);

    return () => {
      gsap.ticker.remove(tick);
      ro?.disconnect();
      ctx.revert();
      if (penBridge.arcPen) penBridge.arcPen.style.visibility = "visible";
    };
  }, []);

  return (
    <section
      id="designs"
      ref={sectionRef}
      className="relative"
      style={{ height: `calc(100svh - 4rem + ${DESIGN.lead + DESIGN.perCard * N}vh)` }}
    >
      <img
        ref={penRef}
        src={penImg}
        alt=""
        width={PEN.w}
        height={PEN.h}
        draggable="false"
        className="pointer-events-none fixed left-0 top-0 z-[26] select-none"
        style={{ width: PEN.w, height: PEN.h, maxWidth: "none", visibility: "hidden", filter: "drop-shadow(0 18px 22px rgba(58,15,52,0.3))" }}
      />
      <div
        ref={stageRef}
        className="sticky top-16 z-10 h-[calc(100svh-4rem)] overflow-hidden"
      >

        <div
          ref={rowRef}
          className="pointer-events-none absolute inset-0"
          style={{ perspective: "var(--R)", perspectiveOrigin: "50% var(--cy)", opacity: 0 }}
        >
          {DESIGN_ITEMS.map((d, i) => (
            <figure
              key={d.url || d.stem}
              ref={(el) => (cardEls.current[i] = el)}
              role="img"
              aria-label={String(d.stem).replace(/[-_]+/g, " ")}
              className="absolute left-1/2 m-0 h-0 w-0"
              style={{ top: "var(--cy)", transformStyle: "preserve-3d", visibility: "hidden" }}
            >
              {Array.from({ length: DESIGN.slices }, (_, k) => (
                <div
                  key={k}
                  className="absolute overflow-hidden"
                  style={{
                    left: "calc(var(--sw) / -2)",
                    top: "calc(var(--dh) / -2)",
                    width: "calc(var(--sw) + 2px)", // overlap hides seams
                    height: "var(--dh)",
                  }}
                >
                  <div
                    className="absolute top-0 h-full"
                    style={{ left: `calc(var(--sw) * ${-k})`, width: "var(--dw)" }}
                  >
                    <DesignFace d={d} i={i} alt={false} />
                  </div>
                </div>
              ))}
            </figure>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 z-20 px-5 text-center" style={{ top: "var(--copy)" }}>
          <p data-intro className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--mut)]">
            02 / UI &amp; Designs
          </p>
          <h2 ref={titleRef} className="mx-auto w-fit whitespace-nowrap font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            <Words parts={["UI & Designs"]} />
            <span ref={endRef} aria-hidden="true" className="inline-block h-[0.1em] w-0 align-baseline" />
          </h2>
          <div data-intro>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[color:var(--mut2)] sm:text-lg">
              UX friendly, creative and modern.
            </p>
            <a href={PROFILE.designPortfolio} target="_blank" rel="noopener noreferrer" className="pointer-events-auto mt-4 inline-flex items-center gap-1 font-semibold text-[color:var(--fg)] transition-colors duration-300 hover:text-[color:var(--acc)]">
              Portfolio <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
