import { ABOUT_NIGHT, ABOUT_COPY } from "./aboutConfig";
import { DimWords } from "./DimWords";
import { AboutPortrait } from "./AboutPortrait";
import AboutNote from "./aboutNote";

/* Wide strip used by the scroll layout: giant title, then the copy, then the portrait. */
export function AboutTrack() {
  return (
    <section id="about" className="flex h-full shrink-0">
      <div className="flex h-full shrink-0 items-center pl-[7cqw] pr-[10cqw]">
        <h2
          aria-label="Who Am I?"
          className="whitespace-nowrap font-display font-bold leading-none tracking-[-0.05em] text-[color:var(--acc)]"
          style={{ fontSize: "var(--title, 30vw)", textShadow: "8px 8px 20px rgba(58, 15, 52, 0.35)" }}
        >
          {Array.from("Who Am I?").map((ch, i) => (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h2>
      </div>

      <div data-about-copy className="flex h-full w-[100cqw] shrink-0 items-center justify-center px-5 sm:px-8 lg:w-[48cqw] lg:justify-end lg:pr-4">
        <div data-fit className="realative w-full max-w-xl">
          <p className="mb-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--mut)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--acc)]" />
            03 / About
          </p>
          <div
            className="relative z-10 w-full -rotate-3 space-y-4 rounded-xl border border-white bg-white/10 p-5 text-justify text-base leading-relaxed text-[color:var(--about-ink,var(--surf))] shadow-xl backdrop-blur-lg lg:absolute lg:top-1/4 lg:right-1/6 lg:z-90 lg:w-[10%] lg:-rotate-10 lg:text-lg"
            style={{ transition: `color ${ABOUT_NIGHT.fade}s ease` }}
          >
            {ABOUT_COPY.map((parts, i) => (
              <p key={i}>
                <DimWords parts={parts} />
              </p>
            ))}
            {/* <AboutNote /> */}
          </div>
        </div>
      </div>

      <div className="relative hidden h-full w-[120cqw] shrink-0 -translate-x-[100cqw] items-center justify-center lg:flex lg:w-[52cqw] lg:translate-x-0">
        <div className="relative w-[98%] max-w-[96rem] lg:w-[112%] lg:shrink-0">
          <AboutPortrait className="relative z-10 flex h-full w-full justify-center" />
        </div>
      </div>
    </section>
  );
}
