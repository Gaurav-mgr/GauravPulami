import { ABOUT_STRIP_BG, ABOUT_BG_FILES } from "./backgroundPhotos";
import { slug } from "../../lib/assets";
import { PLACEHOLDER_BG } from "../../components/ui/DesignFace";

export function AboutBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {ABOUT_STRIP_BG.map((b, i) => {
        const file = ABOUT_BG_FILES.find((f) => slug(f.stem) === slug(b.label));
        return (
          <div
            key={b.label}
            data-bg-photo
            className="absolute left-0 top-0 aspect-[3/2] overflow-hidden rounded-lg will-change-transform"
            style={{ visibility: "hidden" }}
          >
            {file ? (
              <img src={file.url} alt="" draggable="false" className="h-full w-full object-cover" />
            ) : (
              <div
                className="grid h-full w-full place-items-center font-mono text-xs uppercase tracking-[0.2em] text-white"
                style={{ background: PLACEHOLDER_BG[i % PLACEHOLDER_BG.length] }}
              >
                {b.label}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
