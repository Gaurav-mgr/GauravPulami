import { Briefcase, GraduationCap, Check } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { TIMELINE } from "../../data/timeline";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-t-2 border-[var(--fg)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          aria-label="Education and Experience "
          className=" font-display mb-8 font-medium leading-none tracking-[-0.045em] text-[color:var(--acc)]"
          style={{ fontSize: "clamp(2.4rem, 11.4vw, 14rem)" }}
        >
          Education and Experience
        </h2>

        <div data-timeline className="relative ml-5 pl-10 sm:ml-6 sm:pl-14">
          <div className="absolute left-0 top-0 h-full w-[3px] bg-[color-mix(in_srgb,var(--fg)_15%,transparent)]" />
          <div data-line className="absolute left-0 top-0 h-full w-[3px] origin-top bg-[var(--acc)]" />

          {TIMELINE.map((item) => {
            const Icon = item.kind === "work" ? Briefcase : GraduationCap;
            return (
              <div key={item.title} data-tl-item className="relative mb-14 last:mb-0">
                <span className="absolute -left-[3.75rem] top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--line2)] bg-[var(--bg)] text-[color:var(--acc)] sm:-left-[4.75rem]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--surf)] p-6 sm:p-8 hover:shadow-[0_14px_20px_-14px_rgba(58,15,52,0.3)] transition-shadow hover:border-b-[2px] hover:border-b-[var(--acc)]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-medium sm:text-2xl">{item.title}</h3>
                    {item.period && <span className="font-mono text-xs">{item.period}</span>}
                  </div>
                  <p className="mt-1 inline-block rounded-xl border-b border-[var(--line2)] px-3 py-1 font-mono text-xs text-[color:var(--acc)]">
                    {item.org}
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-[color:var(--mut)]">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--acc)]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
