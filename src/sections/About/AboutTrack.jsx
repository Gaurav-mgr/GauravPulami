import { ABOUT_NIGHT, ABOUT_COPY } from "./aboutConfig";
import { DimWords } from "./DimWords";
import { AboutItemGroup } from "./AboutItems";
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
            01 / About
          </p>
          <div
            className="absolute top-1/4 right-1/6 z-90 w-[10%] space-y-4 text-justify text-base leading-relaxed text-[color:var(--about-ink,var(--surf))] border border-white lg:text-lg bg-white/10 shadow-xl p-5 rounded-xl -rotate-10 backdrop-blur-lg"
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

      <div className="relative flex h-full w-[120cqw] shrink-0 items-center justify-center lg:w-[52cqw]">
        <div className="relative w-[98%] max-w-[96rem] lg:w-[112%] lg:shrink-0">

          <AboutPortrait className="relative z-10 flex h-full w-full justify-center" />
          <AboutItemGroup anchor="foot" />
        </div>
      </div>
    </section>
  );
}
