import { useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";

/* ---------- custom cursor: small ring, squeezes on scroll, grows with a plus on hover ---------- */
const CURSOR = {
  size: 10, // resting ring diameter (px)
  hoverSize: 64, // diameter over clickable things (px)
  plus: 16, // plus sign length (px)
  follow: 0.6, // 0-1: lower = floatier, 1 = no lag
  morph: 0.06, // 0-1: speed of growing and shrinking
  squeeze: 0.5, // 0-0.8: how flat the ring gets while scrolling
  fullAt: 30, // scroll speed (px per frame) that gives the full squeeze
  targets: 'a, button, [role="button"], .cursor-pointer, [data-cursor="plus"]',
};

export function CustomCursor() {
  const ringRef = useRef(null);
  const plusRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    const ring = ringRef.current;
    const plus = plusRef.current;
    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let inside = false;
    let grow = 0; // 0 = small ring, 1 = big ring with plus
    let flat = 0; // 0 = round, 1 = fully squeezed
    let shown = 0;
    let lastY = window.scrollY;

    const move = (e) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!inside) {
        pos.x = mouse.x;
        pos.y = mouse.y;
        inside = true;
        root.classList.add("gp-cursor-on"); // hide the normal cursor only once the ring is ready
      }
    };
    const leave = () => (inside = false);

    const tick = () => {
      const dr = gsap.ticker.deltaRatio();
      const ease = (k) => (calm ? 1 : 1 - Math.pow(1 - k, dr));

      const y = window.scrollY;
      const speed = Math.abs(y - lastY) / Math.max(dr, 0.001);
      lastY = y;

      // checked every frame, so it also updates when the page scrolls under a still mouse
      const el = inside ? document.elementFromPoint(mouse.x, mouse.y) : null;
      const typing = Boolean(el?.closest("input, textarea, select"));
      const over = Boolean(el?.closest(CURSOR.targets));

      pos.x += (mouse.x - pos.x) * ease(CURSOR.follow);
      pos.y += (mouse.y - pos.y) * ease(CURSOR.follow);
      grow += ((over ? 1 : 0) - grow) * ease(CURSOR.morph);
      const wanted = calm ? 0 : Math.min(speed / CURSOR.fullAt, 1);
      flat += (wanted - flat) * ease(wanted > flat ? 0.3 : 0.12); // squeeze quickly, relax gently
      shown += ((inside && !typing ? 1 : 0) - shown) * ease(0.25);

      const size = CURSOR.size + (CURSOR.hoverSize - CURSOR.size) * grow;
      const s = flat * CURSOR.squeeze * (1 - grow); // the big ring stays round
      const w = size * (1 + s * 0.6);
      const h = size * (1 - s);

      ring.style.width = `${w}px`;
      ring.style.height = `${h}px`;
      ring.style.opacity = shown;
      ring.style.transform = `translate3d(${pos.x - w / 2}px, ${pos.y - h / 2}px, 0)`;
      plus.style.opacity = grow;
      plus.style.transform = `translate(-50%, -50%) rotate(${(1 - grow) * -90}deg) scale(${grow})`;
    };

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      gsap.ticker.remove(tick);
      root.classList.remove("gp-cursor-on");
    };
  }, []);

  const bar = { position: "absolute", left: "50%", top: "50%", background: "#fff", transform: "translate(-50%, -50%)" };

  return createPortal(
    <>
      <style>{`
        html.gp-cursor-on, html.gp-cursor-on * { cursor: none !important; }
        html.gp-cursor-on :is(input, textarea) { cursor: text !important; }
        html.gp-cursor-on select { cursor: pointer !important; }
      `}</style>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 2147483647,
          pointerEvents: "none",
          boxSizing: "border-box",
          border: "1px solid #fff",
          borderRadius: "50%",
          mixBlendMode: "difference", // stays visible on light and dark backgrounds
          opacity: 0,
        }}
      >
        <span ref={plusRef} style={{ position: "absolute", left: "50%", top: "50%", width: CURSOR.plus, height: CURSOR.plus, opacity: 0 }}>
          <span style={{ ...bar, width: "100%", height: 1 }} />
          <span style={{ ...bar, width: 1, height: "100%" }} />
        </span>
      </div>
    </>,
    document.body
  );
}
