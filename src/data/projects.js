import { PROFILE } from "./profile";
import { toAssets, pickAsset } from "../lib/assets";

export const PROJECTS = [
  {
    title: "ZenEats",
    category: "fullstack",
    description:
      "A second year Diet Recommendation System project built using HTML + CSS + JavaScript + PHP + MySQL with authentication and CRUD workflows, small, reviewable commits.",
    stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Git"],
    repo: PROFILE.zeneats,
    demo: "",
  },
  {
    title: "Weatherne",
    category: "api",
    description:
      "A weather forecasting app with a clean, modern UI that uses external weather API.",
    stack: ["PHP", "API Basics", "React"],
    repo: PROFILE.weatherne,
    demo: "",
  },
  {
    title: "ChefGroq",
    category: "api",
    description:
      "A cooking recipe app with a modern UI, built with React and uses Groq API to recommend best recipe based on the provided ingredients.",
    stack: ["React", "Groq API"],
    repo: PROFILE.chefgroq,
    demo: "",
  },
  {
    title: "Trendy Helmets Zone",
    category: "ui",
    description:
      "A website built with React, Laravel, CSS, and Inertia.js with modern UI, creativity, and eye catching animations. All the animation in this website is built using plain CSS only for learning purpose.",
    stack: ["React", "Inertia.js", "Laravel", "CSS"],
    repo: PROFILE.trendyhelmets,
    demo: "",
  },
  {
    title: "TraceIt",
    category: "fullstack",
    description:
      "A financial management app with unit tests and debugging to ensure accurate calculations and reliable performance. It helps to keep track of your finances.",
    stack: ["React", "Tailwind CSS", "TypeScript", "Inertia.js", "Laravel", "Git"],
    repo: PROFILE.traceit,
    demo: "",
  },
];

const LOGOS = toAssets(
  import.meta.glob("../assets/logos/*.{png,jpg,jpeg,webp,avif,gif,svg}", { eager: true, query: "?url", import: "default" })
);

const VIDEOS = toAssets(
  import.meta.glob("../assets/videos/*.{mp4,webm,mov,gif,webp}", { eager: true, query: "?url", import: "default" })
);

PROJECTS.forEach((p) => {
  p.logoUrl = pickAsset(LOGOS, p.logo, p.title);
  p.videoUrl = pickAsset(VIDEOS, p.video, p.title);
});

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "api", label: "API Basics" },
  { id: "ui", label: "UI" },
  { id: "fullstack", label: "Full Stack" },
];
