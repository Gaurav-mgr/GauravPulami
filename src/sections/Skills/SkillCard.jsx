import { useRef, useMemo, useEffect } from "react";
import { Bug, FlaskConical, ListChecks, ShieldCheck, Check, Braces, GitBranch, Webhook } from "lucide-react";
import gsap from "gsap";
import { TECH, TECH_LOGOS } from "../../data/tech";
import { DESIGN_ITEMS } from "../../data/designs";
import { DesignFace, PLACEHOLDER_BG } from "../../components/ui/DesignFace";
import { pickAsset, slug } from "../../lib/assets";
import { GitHubIcon, ReactAtom } from "../../components/ui/icons";
import { ABOUT_BG_FILES } from "../AboutSkills/backgroundPhotos";
import { prefersReduced } from "../../lib/utils";
import { SKILL_LINKS } from "./SkillLinks";

const T_ = (name) => TECH.find((t) => t.name === name);

const SKILL_TRAIL = {
  Development: () => [T_("PHP"), T_("JavaScript"), T_("Java"), { name: "C#", short: "C#", bg: "#68217A", fg: "#fff" }, T_("React"), T_("Laravel"), T_("MySQL")],
  "Testing & Debugging": () => [
    { name: "Bug", icon: Bug, bg: "#E34F26", fg: "#fff" },
    { name: "Unit tests", icon: FlaskConical, bg: "#16A34A", fg: "#fff" },
    { name: "Checks", icon: ListChecks, bg: "#0EA5E9", fg: "#fff" },
    { name: "Review", icon: ShieldCheck, bg: "#7C3AED", fg: "#fff" },
    { name: "Done", icon: Check, bg: "#EAAA00", fg: "#3A0F34" },
  ],
  "Git & APIs": () => [
    { name: "Git", short: "Git", bg: "#F05032", fg: "#fff" },
    { name: "GitHub", gh: true, bg: "#181717", fg: "#fff" },
    { name: "API", icon: Braces, bg: "#0EA5E9", fg: "#fff" },
    { name: "Branch", icon: GitBranch, bg: "#6366F1", fg: "#fff" },
    { name: "Webhook", icon: Webhook, bg: "#14B8A6", fg: "#fff" },
    T_("MySQL"),
  ],
  "UI & Design": () => DESIGN_ITEMS.slice(0, 8).map((d, i) => ({ name: d.stem, design: d, i })),
};

function TrailFace({ it }) {
  if (it.design) return <DesignFace d={it.design} i={it.i} alt={false} />;
  const logo = it.icon || it.gh ? null : pickAsset(TECH_LOGOS, it.name, it.name);
  return (
    <div className="grid h-full w-full place-items-center" style={{ background: logo ? "var(--surf)" : it.bg, color: it.fg }}>
      {logo ? (
        <img src={logo} alt="" draggable="false" className="h-3/5 w-3/5 object-contain" />
      ) : it.gh ? (
        <GitHubIcon className="h-7 w-7" />
      ) : it.icon ? (
        <it.icon className="h-7 w-7" />
      ) : it.short === "react" ? (
        <ReactAtom />
      ) : (
        <span className="font-mono text-sm font-semibold">{it.short}</span>
      )}
    </div>
  );
}

const TRAIL_LEN = 7;

const SKILL_CARD_IMAGES = {
  "Development": "Code",
  "Testing & Debugging": "Testing",
  "Git & APIs": "Git",
  "UI & Design": "Design",
};

export function SkillCard({ group, index }) {
  const { title, icon: Icon, blurb, items } = group;
  const art = ABOUT_BG_FILES.find((f) => slug(f.stem) === slug(SKILL_CARD_IMAGES[title]));
  const cardRef = useRef(null);
  const els = useRef([]);
  const st = useRef({ on: false, tx: 0, ty: 0, pts: [], tick: null });
  const trailItems = useMemo(() => (SKILL_TRAIL[title] ? SKILL_TRAIL[title]().filter(Boolean) : []), [title]);

  const stop = () => {
    const s = st.current;
    if (s.tick) gsap.ticker.remove(s.tick);
    s.tick = null;
  };
  useEffect(() => stop, []);

  const local = (e) => {
    const r = cardRef.current.getBoundingClientRect();
    const k = r.width / cardRef.current.offsetWidth || 1;
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };

  const enter = (e) => {
    if (e.pointerType === "touch" || prefersReduced() || !trailItems.length) return;
    const s = st.current;
    const p = local(e);
    s.on = true;
    s.tx = p.x;
    s.ty = p.y;
    s.pts = Array.from({ length: TRAIL_LEN }, () => ({ x: p.x, y: p.y, r: 0 }));
    els.current.forEach((el) => el && gsap.to(el, { opacity: 1, duration: 0.25, overwrite: true }));
    if (!s.tick) {
      s.tick = () => {
        let prev = { x: s.tx, y: s.ty };
        s.pts.forEach((pt, k) => {
          const f = k === 0 ? 0.28 : 0.2;
          const vx = (prev.x - pt.x) * f;
          pt.x += vx;
          pt.y += (prev.y - pt.y) * f;
          pt.r += (Math.max(-28, Math.min(28, vx * 2.2)) - pt.r) * 0.2;
          const el = els.current[k];
          if (el) {
            const sc = 1 - k * 0.09;
            el.style.transform = `translate(${pt.x.toFixed(1)}px,${pt.y.toFixed(1)}px) translate(-50%,-50%) rotate(${pt.r.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
            el.style.zIndex = String(TRAIL_LEN - k);
          }
          prev = pt;
        });
      };
      gsap.ticker.add(s.tick);
    }
  };
  const move = (e) => {
    const s = st.current;
    if (!s.on) return;
    const p = local(e);
    s.tx = p.x;
    s.ty = p.y;
  };
  const leave = () => {
    const s = st.current;
    s.on = false;
    els.current.forEach((el) => el && gsap.to(el, { opacity: 0, duration: 0.35, overwrite: true }));
    gsap.delayedCall(0.4, () => {
      if (!st.current.on) stop();
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={enter}
      onPointerMove={move}
      onPointerLeave={leave}
      className="relative flex h-full flex-col overflow-hidden bg-white/5 backdrop-blur-xs rounded-2xl border border-[var(--line2)] text-[color:var(--fg)] shadow-[0_24px_40px_-28px_rgba(58,15,52,0.55)] transition-colors "
    // style={{ backgroundColor: "color-mix(in srgb, var(--bg), transparent" }}
    >
      {/* header bar */}
      <div className="flex items-center gap-2.5 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--mut)_30%,transparent)] px-4 py-3">
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--mut)]" />
        <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--surf)]">{title}</h3>
        <span className="font-mono text-xs text-[color:var(--surf)]">{String(index + 1).padStart(2, "0")}</span>
        <Icon className="ml-auto h-4 w-4 text-[color:var(--acc-t)]" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <p className="flex items-start gap-2.5 font-display text-base text-[var(--surf)]/80 leading-snug">
          <span data-link="b" aria-hidden="true" className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full" style={{ background: SKILL_LINKS.b }} />
          {blurb}
        </p>

        <ul className="flex flex-wrap gap-1.5">
          {items.map((item, n) => (
            <li
              key={item}
              className="inline-flex cursor-default items-center gap-2 rounded-sm border border-[var(--mut)] px-2.5 py-1 font-mono text-xs text-[color:var(--surf)] transition-colors hover:border-[color-mix(in_srgb,var(--acc)_60%,transparent)] hover:text-[color:var(--surf)]"
            >
              <span
                {...(n === 0 ? { "data-link": "a" } : {})}
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: n % 2 ? SKILL_LINKS.b : SKILL_LINKS.a }}
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto aspect-[2.15/1] overflow-hidden rounded-lg">
          {art ? (
            <img src={art.url} alt="" draggable="false" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center" style={{ background: PLACEHOLDER_BG[index % PLACEHOLDER_BG.length] }}>
              <Icon className="h-10 w-10 text-white/80" />
            </div>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl">
        {Array.from({ length: TRAIL_LEN }, (_, k) => (
          <div
            key={k}
            ref={(el) => (els.current[k] = el)}
            className="absolute left-0 top-0 h-[4.5rem] w-14 overflow-hidden rounded-xl shadow-[0_14px_24px_-10px_rgba(0,0,0,0.5)]"
            style={{ opacity: 0, willChange: "transform", filter: `brightness(${1 - k * 0.05})` }}
          >
            {trailItems.length > 0 && <TrailFace it={trailItems[k % trailItems.length]} />}
          </div>
        ))}
      </div>
    </div>
  );
}
