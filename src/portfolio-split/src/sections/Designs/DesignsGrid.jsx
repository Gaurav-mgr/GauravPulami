import { SectionHeading } from "../../components/ui/SectionHeading";
import { DESIGN_ITEMS } from "../../data/designs";
import { DesignFace } from "../../components/ui/DesignFace";

export function DesignsGrid() {
  return (
    <section id="designs" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="04 / UI & Designs" title="UI & Designs." />
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-6">
          {DESIGN_ITEMS.map((d, i) => (
            <div key={d.url || d.stem} className="aspect-[6/5] overflow-hidden rounded-2xl border border-[var(--line)]">
              <DesignFace d={d} i={i} alt />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
