import { toAssets } from "../lib/assets";

const DESIGN_FILES = toAssets(
  import.meta.glob("../assets/designs/*.{png,jpg,jpeg,webp,avif,gif,svg}", { eager: true, query: "?url", import: "default" })
).sort((a, b) => a.stem.localeCompare(b.stem, undefined, { numeric: true }));

export const DESIGN_ITEMS = DESIGN_FILES.length
  ? DESIGN_FILES
  : Array.from({ length: 8 }, (_, i) => ({ url: null, stem: `Design ${i + 1}` }));
