import gsap from "gsap";

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function absTop(el) {
  let y = 0;
  while (el) {
    y += el.offsetTop;
    el = el.offsetParent;
  }
  return y;
}

export const clamp01 = (v) => Math.min(1, Math.max(0, v));

export const lerp = (a, b, t) => a + (b - a) * t;

export const rad = (d) => (d * Math.PI) / 180;

export const sceneEase = gsap.parseEase("power2.inOut");

export const sceneOut = gsap.parseEase("power3.out");
