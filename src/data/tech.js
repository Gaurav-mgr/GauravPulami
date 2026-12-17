// disbanded from the project

import { toAssets } from "../lib/assets";

export const TECH_LOGOS = toAssets(
  import.meta.glob("../assets/tech/*.{png,jpg,jpeg,webp,avif,gif,svg}", { eager: true, query: "?url", import: "default" })
);

export const TECH = [
  { name: "PHP", short: "php", bg: "#777BB4", fg: "#fff" },
  { name: "MySQL", short: "SQL", bg: "#00758F", fg: "#fff" },
  { name: "Photoshop", short: "Ps", bg: "#001E36", fg: "#31A8FF" },
  { name: "Illustrator", short: "Ai", bg: "#330000", fg: "#FF9A00" },
  { name: "React", short: "react", bg: "#20232A", fg: "#61DAFB" },
  { name: "Java", short: "Java", bg: "#E76F00", fg: "#fff" },
  { name: "JavaScript", short: "JS", bg: "#F7DF1E", fg: "#222" },
  { name: "HTML", short: "HTML", bg: "#E34F26", fg: "#fff" },
  { name: "CSS", short: "CSS", bg: "#1572B6", fg: "#fff" },
  { name: "Laravel", short: "La", bg: "#FF2D20", fg: "#fff" },
  { name: "Figma", short: "Fg", bg: "#1E1E1E", fg: "#F24E1E" },
];
