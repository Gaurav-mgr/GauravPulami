import { useRef, useEffect } from "react";
import gsap from "gsap";
import { prefersReduced } from "../../lib/utils";

/* ---------- water ripples behind the Contact section ---------- */
const RIPPLE = {
  cell: 4, // simulation detail (px); bigger = softer and lighter on the computer
  radius: 3, // size of the disturbance under the cursor (in cells)
  strength: 2.2, // push from cursor movement
  splash: 7, // push from a click
  damping: 0.965, // 0.9-0.99: higher = ripples travel further and last longer
  shine: 0.2, // visibility of the ripples
  maxAlpha: 0.32, // strongest highlight or shadow (0-1)
  light: [221, 190, 235], // crest colour
  dark: [12, 0, 10], // trough colour
};

/* Place inside a "relative" section. Anything marked data-no-ripple stays clean. */
export function WaterRipple() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReduced()) return undefined;
    const canvas = canvasRef.current;
    const area = canvas.parentElement;
    const pen = canvas.getContext("2d");
    const small = document.createElement("canvas");
    const smallPen = small.getContext("2d");
    let cols = 0;
    let rows = 0;
    let now = null;
    let before = null;
    let image = null;
    let last = null;
    let running = false;
    let spare = 0;

    const resize = () => {
      const W = area.offsetWidth;
      const H = area.offsetHeight;
      if (!W || !H) return;
      canvas.width = W;
      canvas.height = H;
      cols = Math.ceil(W / RIPPLE.cell) + 2;
      rows = Math.ceil(H / RIPPLE.cell) + 2;
      small.width = cols;
      small.height = rows;
      now = new Float32Array(cols * rows);
      before = new Float32Array(cols * rows);
      image = smallPen.createImageData(cols, rows);
    };

    const drop = (x, y, force) => {
      const cx = Math.round(x / RIPPLE.cell);
      const cy = Math.round(y / RIPPLE.cell);
      const R = RIPPLE.radius;
      for (let j = -R; j <= R; j++) {
        for (let i = -R; i <= R; i++) {
          const d = Math.hypot(i, j) / R;
          const px = cx + i;
          const py = cy + j;
          if (d <= 1 && px > 0 && py > 0 && px < cols - 1 && py < rows - 1) {
            now[py * cols + px] -= force * (0.5 + 0.5 * Math.cos(d * Math.PI));
          }
        }
      }
    };

    // moves the water forward one step and returns the tallest wave left
    const step = () => {
      let peak = 0;
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1, i = y * cols + 1; x < cols - 1; x++, i++) {
          const v = ((now[i - 1] + now[i + 1] + now[i - cols] + now[i + cols]) / 2 - before[i]) * RIPPLE.damping;
          before[i] = v;
          if (Math.abs(v) > peak) peak = Math.abs(v);
        }
      }
      [now, before] = [before, now];
      return peak;
    };

    const draw = () => {
      const px = image.data;
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1, i = y * cols + 1; x < cols - 1; x++, i++) {
          const slope = now[i - 1] - now[i + 1] + (now[i - cols] - now[i + cols]);
          const c = slope > 0 ? RIPPLE.light : RIPPLE.dark;
          const k = i * 4;
          px[k] = c[0];
          px[k + 1] = c[1];
          px[k + 2] = c[2];
          px[k + 3] = Math.min(Math.abs(slope) * RIPPLE.shine, RIPPLE.maxAlpha) * 255;
        }
      }
      smallPen.putImageData(image, 0, 0);
      pen.clearRect(0, 0, canvas.width, canvas.height);
      pen.imageSmoothingEnabled = true;
      pen.drawImage(small, 0, 0, cols * RIPPLE.cell, rows * RIPPLE.cell);

      // cut the cards out of the water
      const base = canvas.getBoundingClientRect();
      pen.globalCompositeOperation = "destination-out";
      area.querySelectorAll("[data-no-ripple]").forEach((el) => {
        const r = el.getBoundingClientRect();
        pen.beginPath();
        if (pen.roundRect) pen.roundRect(r.left - base.left, r.top - base.top, r.width, r.height, 16);
        else pen.rect(r.left - base.left, r.top - base.top, r.width, r.height);
        pen.fill();
      });
      pen.globalCompositeOperation = "source-over";
    };

    const tick = (_, deltaTime) => {
      spare = Math.min(spare + deltaTime, 50);
      let peak = 1;
      while (spare >= 1000 / 60) {
        peak = step(); // same wave speed on 60Hz and 120Hz screens
        spare -= 1000 / 60;
      }
      draw();
      if (peak < 0.03) {
        // water is still: stop working until the cursor moves again
        gsap.ticker.remove(tick);
        running = false;
        now.fill(0);
        before.fill(0);
        pen.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    const wake = () => {
      if (running) return;
      running = true;
      spare = 1000 / 60;
      gsap.ticker.add(tick);
    };

    const point = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp };
    };
    const onCard = (e) => Boolean(e.target.closest?.("[data-no-ripple]"));

    const move = (e) => {
      if (!now || onCard(e)) {
        last = null;
        return;
      }
      const p = point(e);
      if (last && p.t - last.t < 120) {
        const dist = Math.hypot(p.x - last.x, p.y - last.y);
        const parts = Math.max(1, Math.ceil(dist / (RIPPLE.cell * 2)));
        const force = RIPPLE.strength * Math.min(0.25 + dist / 40, 1);
        // fill the gaps so fast movements leave one continuous wake
        for (let n = 1; n <= parts; n++) {
          drop(last.x + ((p.x - last.x) * n) / parts, last.y + ((p.y - last.y) * n) / parts, force / Math.sqrt(parts));
        }
        wake();
      }
      last = p;
    };
    const press = (e) => {
      if (!now || onCard(e)) return;
      const p = point(e);
      drop(p.x, p.y, RIPPLE.splash);
      wake();
    };
    const leave = () => (last = null);

    resize();
    const ro = new ResizeObserver(() => {
      if (area.offsetWidth !== canvas.width || area.offsetHeight !== canvas.height) resize();
    });
    ro.observe(area);
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerdown", press, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      gsap.ticker.remove(tick);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerdown", press);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}
