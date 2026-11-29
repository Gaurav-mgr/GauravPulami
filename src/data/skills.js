import { Code2, Check, Terminal, Layers } from "lucide-react";

export const SKILL_GROUPS = [
  {
    title: "Development",
    icon: Code2,
    blurb: "Clean code for well-defined tasks.",
    items: ["Java", "C# (.NET / LINQ)", "JavaScript", "PHP", "React", "Laravel"],
  },
  {
    title: "Testing & Debugging",
    icon: Check,
    blurb: "Check it locally, fix it properly.",
    items: ["Unit Testing", "Debugging", "Local Checks", "Reviewer Feedback"],
  },
  {
    title: "Git & APIs",
    icon: Terminal,
    blurb: "Version control and integration basics.",
    items: ["Git", "GitHub", "Issue Tracking", "API Basics", "MySQL", "JDBC"],
  },
  {
    title: "UI & Design",
    icon: Layers,
    blurb: "UX friendly, creative and modern.",
    items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Indesign", "Figma", "UI/UX Design"],
  },
];
