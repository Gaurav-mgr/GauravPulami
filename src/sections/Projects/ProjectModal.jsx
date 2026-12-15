import { useRef, useLayoutEffect, useEffect } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { X, Sparkles, ExternalLink, ArrowUpRight } from "lucide-react";
import { prefersReduced } from "../../lib/utils";
import { lenis } from "../../lib/scroll";
import { FILTERS } from "../../data/projects";
import { ProjectLogo } from "../../components/ui/ProjectCard";
import { GitHubIcon } from "../../components/ui/icons";

export function ProjectModal({ p, onClose }) {
  const backRef = useRef(null);
  const cardRef = useRef(null);
  const closing = useRef(false);
  const isMotion = !prefersReduced();
  const isGif = p.videoUrl && /\.(gif|webp)(\?|$)/i.test(p.videoUrl);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (!isMotion) return onClose();
    gsap.to(cardRef.current, { y: 24, scale: 0.95, opacity: 0, duration: 0.25, ease: "power2.in" });
    gsap.to(backRef.current, { opacity: 0, duration: 0.25, onComplete: onClose });
  };

  useLayoutEffect(() => {
    if (!isMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(backRef.current, { opacity: 0, duration: 0.3 });
      gsap.from(cardRef.current, { y: 40, scale: 0.92, opacity: 0, duration: 0.5, ease: "power3.out" });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const back = backRef.current;
    const onKey = (e) => e.key === "Escape" && close();
    const stop = (e) => {
      if (!cardRef.current.contains(e.target)) e.preventDefault();
    };
    lenis?.stop(); // freeze the page behind the popup
    window.addEventListener("keydown", onKey);
    back.addEventListener("wheel", stop, { passive: false });
    back.addEventListener("touchmove", stop, { passive: false });
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      back.removeEventListener("wheel", stop);
      back.removeEventListener("touchmove", stop);
    };
  }, []);

  const modal = (
    <div
      ref={backRef}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
      className="fixed inset-0 z-[90] grid place-items-center bg-[#DDE3EB]/25 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        data-lenis-prevent
        className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-y-auto overscroll-contain rounded-3xl border border-white bg-[var(--surf)]/80 p-5 text-[color:var(--fg)] shadow-xl sm:p-7
        backdrop-blur-lg px-4 py-2 rounded-xl shadow-black/10"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--mut)]">
              {FILTERS.find((f) => f.id === p.category)?.label}
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium tracking-tight sm:text-3xl">{p.title}</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-28 place-items-center overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2 sm:h-16 sm:w-36">
              <ProjectLogo p={p} className="h-full w-full text-2xl" />
            </div>
            <button
              type="button"
              autoFocus
              onClick={close}
              aria-label="Close"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line2)] transition hover:border-[var(--line3)] hover:bg-[var(--tint)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]">
          {p.videoUrl ? (
            isGif ? (
              <img src={p.videoUrl} alt={`${p.title} preview`} className="h-full w-full object-cover" />
            ) : (
              <video
                src={p.videoUrl}
                className="h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                controls
              />
            )
          ) : (
            <div className="grid h-full w-full place-items-center text-center font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--mut)]">
              <span>
                <Sparkles className="mx-auto mb-2 h-5 w-5" />
                Video preview coming soon
              </span>
            </div>
          )}
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--line)] p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-[color:var(--mut2)] sm:text-base">{p.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t} className="border border-[var(--line2)] px-2 py-1 font-mono text-[11px] text-[color:var(--mut2)]">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center gap-6 border-t-2 border-[var(--line)] pt-4">
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            <GitHubIcon className="h-5 w-5" /> Code
          </a>
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              <ExternalLink className="h-4 w-4" /> Live Demo
            </a>
          )}
          <ArrowUpRight className="ml-auto h-6 w-6" />
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.querySelector(".gp-root") || document.body);
}
