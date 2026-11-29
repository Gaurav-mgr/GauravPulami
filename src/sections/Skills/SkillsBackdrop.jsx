import { ABOUT_BG, ABOUT_BG_FILES, ABOUT_BG_LOOK } from "../AboutSkills/backgroundPhotos";
import { slug } from "../../lib/assets";
import { PLACEHOLDER_BG } from "../../components/ui/DesignFace";

/* The ABOUT_BG photos marked for the Skills screen (at above 1), drifting as the page scrolls. */
export function SkillsBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[100svh]">
      {ABOUT_BG.filter((b) => b.at > 1).map((b, i) => {
        const file = ABOUT_BG_FILES.find((f) => slug(f.stem) === slug(b.label));
        return (
          <div
            key={b.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `max(${b.w * 100}%, 150px)` }}
          >
            <div data-skill-photo={b.rise} className="aspect-[3/2] overflow-hidden rounded-lg opacity-[var(--photo-m)] lg:opacity-[var(--photo)]"
              style={{ "--photo": b.opacity ?? ABOUT_BG_LOOK.opacity, "--photo-m": b.opacity ?? ABOUT_BG_LOOK.mobileOpacity }}>
              {file ? (
                <img src={file.url} alt="" draggable="false" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center font-mono text-xs uppercase tracking-[0.2em] text-white" style={{ background: PLACEHOLDER_BG[i % PLACEHOLDER_BG.length] }}>
                  {b.label}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
