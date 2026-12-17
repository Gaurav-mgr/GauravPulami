import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { absTop } from "../lib/utils";
import { NAV } from "../data/profile";

/* Page-wide scroll effects: active menu link, hero intro, marquee and reveal animations. */
export function usePageAnimations(rootRef, setActive) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const q = (sel) => gsap.utils.toArray(sel, root);


    let onLoaded = null;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "#top",
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(""),
      });

      const spyRange = (id, edge) => {
        const vh = window.innerHeight;
        const hs = document.getElementById("about-skills");
        if (hs && id === "about") {
          const next = document.getElementById("skills");
          return edge === "start" ? absTop(hs) - vh * 0.45 : absTop(next) - vh * 0.45;
        }
        const el = document.getElementById(id);
        return edge === "start" ? absTop(el) - vh * 0.45 : absTop(el) + el.offsetHeight - vh * 0.45;
      };
      NAV.forEach(({ id }) => {
        ScrollTrigger.create({
          start: () => spyRange(id, "start"),
          end: () => spyRange(id, "end"),
          onToggle: (self) => self.isActive && setActive(id),
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap
          .timeline({ paused: !window.__gpLoaded, defaults: { ease: "power4.out" } })
          .from(q("[data-nav]"), { y: -90, duration: 0.8 })
          .from(q("[data-hero-title]"), { yPercent: 18, opacity: 0, filter: "blur(22px)", duration: 1.4 }, "-=0.4")
          .from(q("[data-hero-items]"), { opacity: 0, filter: "blur(22px)", duration: 1.4 }, "-=0.4")
          .from(
            q("[data-hero-portrait]"),
            { y: 80, opacity: 0, scale: 1.04, duration: 1.3, ease: "power3.out" },
            "-=0.9"
          )
          .from(
            q("[data-hero-fade]"),
            { y: 30, opacity: 0, duration: 0.8, stagger: 0.08, clearProps: "transform" },
            "-=0.9"
          );

        if (!window.__gpLoaded) {
          onLoaded = () => intro.play();
          window.addEventListener("gp:loaded", onLoaded, { once: true });
        }

        gsap.to(q("[data-marquee]"), { xPercent: -50, duration: 30, ease: "none", repeat: -1 });

        const hero = root.querySelector("#top");
        const depthEls = q("[data-depth]");
        const onMove = (e) => {
          const r = hero.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          depthEls.forEach((el) =>
            gsap.to(el, {
              x: nx * Number(el.dataset.depth),
              y: ny * Number(el.dataset.depth),
              duration: 1,
              ease: "power3.out",
              overwrite: "auto",
            })
          );
        };
        hero.addEventListener("mousemove", onMove);

        q("[data-split]").forEach((h) => {
          gsap.from(h.querySelectorAll(".gp-word"), {
            yPercent: 115,
            duration: 0.9,
            stagger: 0.06,
            ease: "power4.out",
            scrollTrigger: { trigger: h, start: "top 88%" },
          });
        });

        q("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });
        q("[data-stagger]").forEach((group) => {
          gsap.from(group.children, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: group, start: "top 82%" },
          });
        });

        q("[data-timeline]").forEach((t) => {
          gsap.fromTo(
            t.querySelector("[data-line]"),
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: t, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
            }
          );
        });
        q("[data-tl-item]").forEach((item) => {
          gsap.from(item, {
            x: -40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: item, start: "top 85%" },
          });
        });

        return () => hero.removeEventListener("mousemove", onMove);
      });

      // gsap.to(hero, {
      //   filter: "blur(12px)",
      //   willChange: "filter",
      //   ease: "none",
      //   scrollTrigger: {
      //     trigger: "#projects",
      //     start: "top bottom",
      //     end: "top top",
      //     scrub: true,
      //   },
      // });

    }, root);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    let refreshTimer;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
          clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);
        })
        : null;
    ro?.observe(document.body);

    return () => {
      clearTimeout(refreshTimer);
      ro?.disconnect();
      if (onLoaded) window.removeEventListener("gp:loaded", onLoaded);
      ctx.revert();
    };
  }, [rootRef, setActive]);
}
