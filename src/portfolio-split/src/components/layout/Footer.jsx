import { Mail, ArrowUp } from "lucide-react";
import { Fireflies } from "../effects/Fireflies";
import { PROFILE } from "../../data/profile";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";
import { goTop } from "../../lib/scroll";

export function Footer() {
  return (
    <footer className="gp-dark relative z-10 overflow-hidden border-t border-[var(--line)] bg-[var(--bg2)] text-[color:var(--fg)]">
      <Fireflies />
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <p data-reveal className="font-display text-[12vw] font-medium leading-[0.9] tracking-[-0.05em] text-[var(--acc)] sm:text-[9vw]">
          Gaurav Pulami
        </p>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 text-sm sm:flex-row sm:px-8">
        <p className="text-[color:var(--mut)]">
          © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-[color:var(--acc-t)]">
            <GitHubIcon />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-[color:var(--acc-t)]">
            <LinkedInIcon />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="transition hover:text-[color:var(--acc-t)]">
            <Mail className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={goTop}
            aria-label="Back to top"
            className="rounded-full border border-[var(--line2)] p-2 transition hover:border-[var(--acc)] hover:text-[color:var(--acc-t)]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
