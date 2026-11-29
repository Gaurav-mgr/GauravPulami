import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { absTop, prefersReduced } from "./utils";
import "lenis/dist/lenis.css";

export let lenis = null; // smooth page scroll, created in Portfolio

const SMOOTH_SCROLL = { lerp: 0.06 }; // lower = smoother and slower; higher = snappier

const navEase = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function goTo(id) {
  const hs = document.getElementById("about-skills");
  if (hs && id === "about") {
    // AboutSkills publishes the scroll offset where the About copy is at rest.
    const top = absTop(hs) - 64;
    if (lenis) {
      lenis.scrollTo(top + Number(hs.dataset[id] || 0), { duration: 1.1, easing: navEase });
      return;
    }
    gsap.to(window, {
      scrollTo: { y: top + Number(hs.dataset[id] || 0), autoKill: true },
      duration: 1.1,
      ease: "power3.inOut",
    });
    return;
  }
  if (prefersReduced()) {
    document.getElementById(id)?.scrollIntoView({ block: "start" });
    return;
  }
  if (lenis) {
    // a plain pixel position, so a section's scroll margin isn't counted twice
    const el = document.getElementById(id);
    if (el) lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY - 70, { duration: 1.1, easing: navEase });
    return;
  }
  gsap.to(window, {
    scrollTo: { y: `#${id}`, offsetY: 70, autoKill: true },
    duration: 1.1,
    ease: "power3.inOut",
  });
}

export function goTop() {
  if (prefersReduced()) {
    window.scrollTo(0, 0);
    return;
  }
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.1, easing: navEase });
    return;
  }
  gsap.to(window, { scrollTo: { y: 0, autoKill: true }, duration: 1.1, ease: "power3.inOut" });
}

/* Smooth page scrolling (Lenis), kept in step with GSAP. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReduced()) return undefined;
    const instance = new Lenis({ lerp: SMOOTH_SCROLL.lerp });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const raf = (time) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // keep the page still while the loading screen is showing
    const resume = () => instance.start();
    if (!window.__gpLoaded) instance.stop();
    window.addEventListener("gp:loaded", resume);
    return () => {
      window.removeEventListener("gp:loaded", resume);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      lenis = null;
    };
  }, []);
}
