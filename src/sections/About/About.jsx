import { SectionHeading } from "../../components/ui/SectionHeading";
import { ABOUT_COPY } from "./aboutConfig";
import { DimWords } from "./DimWords";
import { AboutPortrait } from "./AboutPortrait";
import AboutNote from "./aboutNote";

/* Stacked layout (reduced motion or very short screens). */
export function About() {
  return (
    <section id="about" className="scroll-mt-16 overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="z-20 max-w-xl">
          <div className="relative">
            <SectionHeading eyebrow="01 / About" title="Who Am I?" />
          </div>
          <div className="space-y-6 text-justify text-lg leading-relaxed text-[var(--surf)]">
            {ABOUT_COPY.map((parts, i) => (
              <p key={i} data-reveal>
                <DimWords parts={parts} />
              </p>
            ))}
          </div>
        </div>
      </div>
      {/* <AboutNote /> */}
      <AboutPortrait className="relative z-10 mx-auto mt-24 flex h-fit bg-red-200 w-[66%] max-w-xs justify-center" />
    </section>
  );
}
