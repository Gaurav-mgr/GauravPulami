import { toAssets } from "../../lib/assets";

/* Background photos: put your images in src/assets/about-bg/ (used in file-name order, repeating if few). */
export const ABOUT_BG_FILES = toAssets(
  import.meta.glob("../../assets/about-bg/*.{png,jpg,jpeg,webp,avif,gif,svg}", { eager: true, query: "?url", import: "default" })
).sort((a, b) => a.stem.localeCompare(b.stem, undefined, { numeric: true }));

export const ABOUT_BG_LOOK = { opacity: 0.38, mobileOpacity: 0.22 };

/* at: when it is on screen (0 = title, 1 = end of the slide)
   x, y: centre position as fractions of the screen at that moment; w: width as a share of screen width
   speed: sideways movement compared with the text (lower = feels further away)
   rise: how far it floats upward over the whole section, as a share of screen height */
export const ABOUT_BG = [
  { label: "Sketching", at: 0, x: 0.17, y: 0.2, w: 0.2, speed: 0.45, rise: 0.35 },
  { label: "Cycling", at: 0, x: 0.4, y: 0.7, w: 0.2, speed: 0.65, rise: 0.3 },
  { label: "Gaming", at: 0.6, x: 0.80, y: 0.20, w: 0.12, speed: 0.35, rise: 0.7 },
  { label: "Travel", at: 0.45, x: 0.45, y: 0.8, w: 0.17, speed: 0.55, rise: 0.15 },
  { label: "Design", at: 1, x: 0.26, y: 0.1, w: 0.18, speed: 0.4, rise: 0.3 },
  { label: "Tech", at: 1, x: 0.43, y: 0.88, w: 0.16, speed: 0.6, rise: 0.4 },
  { label: "Code", at: 1, x: 0.88, y: 0.43, w: 0.19, speed: 0.5, rise: 0.95 },
  { label: "Testing", at: 2, x: 0.16, y: 0.65, w: 0.16, speed: 0.45, rise: 0.62 },
  { label: "Git", at: 2, x: 0.9, y: 1.3, w: 0.17, speed: 0.55, rise: 0.44 },
  { label: "Teamwork", at: 2, x: 0.22, y: 2, w: 0.18, speed: 0.55, rise: 0.62 },
];

export const ABOUT_STRIP_BG = ABOUT_BG.filter((b) => b.at <= 1);
