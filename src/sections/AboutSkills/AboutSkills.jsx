import { useState, useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReduced } from "../../lib/utils";
import { ABOUT_NIGHT } from "../About/aboutConfig";
import { ABOUT_STRIP_BG, ABOUT_BG_LOOK } from "./backgroundPhotos";
import { About } from "../About/About";
import { Skills } from "../Skills/Skills";
import { AboutBackdrop } from "./AboutBackdrop";
import { AboutTrack } from "../About/AboutTrack";

/* Scroll budget, as multiples of the stage height. */
const ABOUT_SCROLL = {
  read: 0.8, // About stays put while the last words brighten
  hold: 0.2, // short pause on About + portrait before vertical scrolling resumes
  dim: 0.1, // starting opacity of the title and copy
  slide: 0.7, // About slides sideways while the last words brighten
};

const ABOUT_THEME = { "--bg": "#DDE3EB", "--surf": "#5a2552" };

const HS_QUERY = "(min-height: 420px)";

function useHScrollMode() {
  const get = () =>
    typeof window !== "undefined" && window.matchMedia(HS_QUERY).matches && !prefersReduced();
  const [on, setOn] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(HS_QUERY);
    const h = () => setOn(get());
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return on;
}

export function AboutSkills() {
  const on = useHScrollMode();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    if (!on) return undefined;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    let ctx = null;
    let size = "";

    const geo = { W: 0, H: 0, end: 0, bgSpan: 1, phone: false, nightFrom: Infinity };
    let timeline = null;
    let night = false;

    const setNight = (on) => {
      if (on === night) return;
      night = on;
      stage.style.backgroundColor = on ? ABOUT_NIGHT.bg : "";
      if (on) stage.style.setProperty("--about-ink", ABOUT_NIGHT.text);
      else stage.style.removeProperty("--about-ink");
    };

    const frame = () => {
      const sr = stage.getBoundingClientRect();
      if (sr.bottom < 0 || sr.top > window.innerHeight) return;
      const tr = track.getBoundingClientRect();
      const { W, H } = geo;

      // dark while the copy and portrait show; light again as the page scrolls down to Skills
      const time = timeline?.time() ?? 0;
      const scrolledAway = sr.top < 64 - geo.H * ABOUT_NIGHT.leaveAt;
      setNight(time >= geo.nightFrom && !scrolledAway);

      // ---- background photos drifting with the scroll
      const trackX = tr.left - sr.left;
      // measured against the About part only, so the photo positions don't depend on the Skills slide length
      const progress = (timeline?.time() ?? 0) / geo.bgSpan;
      stage.querySelectorAll("[data-bg-photo]").forEach((el, i) => {
        const b = ABOUT_STRIP_BG[i];
        const bw = Math.max(b.w * W, geo.phone ? 150 : 180);
        const x = b.x * W - bw / 2 + (trackX + b.at * geo.end) * b.speed;
        const y = b.y * H - bw / 3 - (progress - 0.5) * H * b.rise * 0.5;
        const visible = x < W && x + bw > 0;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) return;
        el.style.width = `${bw}px`;
        el.style.opacity = String(geo.phone ? ABOUT_BG_LOOK.mobileOpacity : ABOUT_BG_LOOK.opacity);
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      });

    };

    const build = () => {
      ctx?.revert();
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      size = `${W}x${H}`;
      stage.style.setProperty("--title", `${Math.min(W * 0.35, H * 0.56)}px`);

      const copy = track.querySelector("[data-about-copy]");
      const text = copy.querySelector("[data-fit]");
      text.style.transform = "";
      const textK = Math.min(1, (H - 110) / text.offsetHeight);
      text.style.transform = textK < 1 ? `scale(${textK.toFixed(3)})` : "";

      const fullEnd = Math.max(track.scrollWidth - W, 0); // right edge of the strip
      let rest = Math.min(copy.offsetLeft, fullEnd); // where the copy is in view
      let end = fullEnd;
      // Wide screens: one slide that stops with both panels in view (their lg widths add up to 100cqw).
      if (window.matchMedia("(min-width: 1024px)").matches) rest = end = copy.offsetLeft;
      const slide = rest * ABOUT_SCROLL.slide;
      const read = H * ABOUT_SCROLL.read;
      const pan = end - rest; // narrow screens only: slide from the copy to the portrait
      const total = slide + read + pan + H * ABOUT_SCROLL.hold;

      const phone = W < 1024;
      const bgSpan = slide + read + pan + H * 1.1;
      Object.assign(geo, { W, H, end, bgSpan, phone });
      geo.nightFrom = slide * ABOUT_NIGHT.enterAt;

      section.style.height = `${H + total}px`;
      section.dataset.about = String(Math.round(slide + read));

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: section, start: "top top+=64", end: "bottom bottom", scrub: 3 },
        });
        const words = track.querySelectorAll("[data-dim-word]");
        const wordsFrom = slide * 0.7;
        const wordsSpan = slide + read * 0.85 - wordsFrom;

        // 1. slide sideways
        tl.fromTo(track, { x: 0 }, { x: -rest, duration: slide }, 0);
        // 2. title, then copy, brighten with the scroll
        tl.fromTo(words, { opacity: ABOUT_SCROLL.dim }, { opacity: 1, duration: wordsSpan * 0.12, stagger: (wordsSpan * 0.88) / words.length }, wordsFrom);
        timeline = tl;

        // 3. finish on the portrait; after this the page scrolls vertically again
        if (pan > 1) tl.to(track, { x: -end, duration: pan }, slide + read);
      }, section);
    };

    build();
    gsap.ticker.add(frame);
    document.fonts?.ready.then(() => {
      if (!ctx) return;
      build();
      ScrollTrigger.refresh();
    });

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
          if (`${stage.clientWidth}x${stage.clientHeight}` === size) return;
          build();
          ScrollTrigger.refresh();
        })
        : null;
    ro?.observe(stage);

    return () => {
      gsap.ticker.remove(frame);
      setNight(false);
      ro?.disconnect();
      ctx?.revert();
      ctx = null;
      section.style.height = "";
    };
  }, [on]);

  if (!on) {
    return (
      <div className="gp-dark" style={ABOUT_THEME}>
        <About />
        <Skills />
      </div>
    );
  }

  return (
    <>
      <section ref={sectionRef} id="about-skills" className="gp-dark relative" style={ABOUT_THEME}>
        <div
          ref={stageRef}
          className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden"
          style={{ containerType: "inline-size", transition: `background-color ${ABOUT_NIGHT.fade}s ease` }}
        >
          {/* One horizontal strip: title, About, then portrait */}
          <div className="absolute inset-0">
            <AboutBackdrop />
            <div ref={trackRef} className="flex h-full w-max will-change-transform">
              <AboutTrack />
            </div>
          </div>
        </div>
      </section>
      <div className="gp-dark" style={ABOUT_THEME}>
        <Skills />
      </div>
    </>
  );
}
