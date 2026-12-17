import { ArrowDown, Mail, ArrowUpRight } from "lucide-react";
import portrait from "../../assets/gaurav.png";
import { goTo } from "../../lib/scroll";
import { PROFILE, NAV } from "../../data/profile";
import { GitHubIcon, LinkedInIcon } from "../../components/ui/icons";
import { HeroItemGroup } from "./HeroItems";


const HERO_BTN_FILL =
  "inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[color:var(--bg)] transition hover:bg-[var(--acc)] hover:text-[#3A0F34] duration-[0.5s]";

const HERO_BTN_LINE =
  "inline-flex items-center gap-2 rounded-full border border-[var(--line2)] px-6 py-3 text-sm font-medium text-[color:var(--fg)] transition hover:border-[var(--line3)]";

export function Hero() {
  const year = new Date().getFullYear();

  return (
    <section id="top" className="sticky top-0 z-0 overflow-hidden bg-[var(--bg)] pt-16 text-[color:var(--fg)]">
      <HeroItemGroup anchor="head" />
      <HeroItemGroup anchor="foot" />
      <h1 className="sr-only">Gaurav Pulami, Creative Developer & Designer</h1>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        <div className="relative flex justify mt-10 h-[470px] sm:h-[600px] lg:h-[740px]">
          <svg
            data-depth="-14"
            data-hero-title
            viewBox="0 0 1000 420"
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden w-full select-none sm:block"
          >
            <text
              x="0"
              y="133"
              textLength="600"
              lengthAdjust="spacing"
              style={{ fill: "var(--acc)" }}
              fontSize="176"
              fontWeight="600"
              letterSpacing="-4"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
            >
              Gaurav
            </text>
            <text
              x="343"
              y="346"
              textLength="600"
              lengthAdjust="spacing"
              style={{ fill: "var(--acc)" }}
              fontSize="176"
              fontWeight="600"
              letterSpacing="-4"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
            >
              Pulami
            </text>
          </svg>

          <span
            data-depth="-14"
            data-hero-title
            aria-hidden="true"
            className="absolute left-0 top-0 z-0 rotate-180 select-none font-display text-[6.5rem] font-semibold leading-none tracking-[-0.04em] text-[color:var(--acc)] [writing-mode:vertical-rl] sm:hidden"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 49%)",
              maskImage: "linear-gradient(to bottom, transparent 0%, #000 47%)",
            }}
          >
            Gaurav
          </span>
          <span
            data-depth="-14"
            data-hero-title
            aria-hidden="true"
            className="absolute right-25 -top-[22%] z-0 rotate-270 select-none font-display text-[5.5rem] font-semibold leading-none tracking-[-0.04em] text-[color:var(--acc)] [writing-mode:vertical-rl] sm:hidden"
            style={{
              WebkitMaskImage: "linear-gradient(to top, transparent 0%, #000 40%)",
              maskImage: "linear-gradient(to top, transparent 0%, #000 40%)",
            }}
          >
            Pulami
          </span>

          <div data-depth="12" className="absolute inset-x-0 bottom-0 z-10 flex h-full items-end justify-center">
            <img
              data-hero-portrait
              src={portrait}
              alt="Portrait of Gaurav Pulami"
              width="1191"
              height="922"
              className="h-[96%] w-auto max-w-none select-none"
              style={{
                WebkitMaskImage: "linear-gradient(to bottom, #000 66%, transparent 100%)",
                maskImage: "linear-gradient(to bottom, #000 56%, transparent 100%)",
              }}
            />
          </div>
        </div>

        <div className="relative z-20 grid gap-10 pb-12 h-full pt-2 lg:-mt-30 lg:grid-cols-2 lg:items-end">
          <div className="max-w-sm">
            <p data-hero-fade className="font-display leading-[1.02] ">
              <span className="text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Creative</span>
              <br />
              <span className="text-3xl font-medium tracking-[-0.035em] sm:text-4xl ">Developer & Designer</span>
            </p>
            <p data-hero-fade className="mt-5 text-sm leading-relaxed text-[color:var(--mut)]">
              BCA student and creative developer & designer building full-stack applications with clean code, solid docs, and clean UI design while presenting them beautifully.
            </p>
          </div>

          <div className="max-w-sm lg:justify-self-end lg:text-right">
            <p data-hero-fade className="font-mono text-xs uppercase leading-relaxed tracking-[0.18em] text-[color:var(--mut2)]">
              Well-defined tasks, tested code and clear documentation.
            </p>
            <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3 lg:justify-end ">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("projects");
                }}
                className={HERO_BTN_FILL}
              >
                View Projects <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("contact");
                }}
                className={HERO_BTN_LINE}
              >
                Contact Me <Mail className="h-4 w-4" />
              </a>
            </div>
            <div data-hero-fade className="mt-4 flex items-center gap-1 lg:justify-end">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-3 transition hover:text-[var(--acc)] transition:color duration-[0.3s]"
              >
                <GitHubIcon />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-3 transition hover:text-[var(--acc)] transition:color duration-[0.3s]"
              >
                <LinkedInIcon />
              </a>
            </div>
            <p
              data-hero-fade
              className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--mut)]"
            >
              BCA Student • CTET Graduate
            </p>
          </div>
        </div>

        {/* <nav
          data-reveal
          aria-label="Table of contents"
          className="relative z-20 mb-20 grid gap-8 rounded-2xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--surf)_60%,transparent)] p-6 sm:p-8 md:grid-cols-[0.7fr_1.3fr]"
        >
          <div>
            <p className="font-display text-2xl font-medium leading-tight tracking-[-0.03em]">
              Table of
              <br />
              contents
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[color:var(--mut)]">
              A quick way into my work, my skills and my background.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-4 self-center">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(item.id);
                  }}
                  className="group flex items-baseline gap-3 border-b border-[var(--line)] pb-2 transition-colors hover:border-[var(--acc)] hover:text-[color:var(--fg)]"
                >
                  <span className="font-mono text-xs leading-none text-[color:var(--acc-t)]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em]">{item.label}</span>
                  <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav> */}
      </div>
    </section>
  );
}
