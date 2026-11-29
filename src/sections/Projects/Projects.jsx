import { useState } from "react";
import { useArcMode } from "../../hooks/useArcMode";
import { ArcStage } from "./ArcStage";
import { ProjectsGrid } from "./ProjectsGrid";
import { ProjectModal } from "./ProjectModal";
import { PROJECTS } from "../../data/projects";

export function Projects() {
  const arc = useArcMode();
  const [filter, setFilter] = useState("all");
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="projects" className={arc ? "relative h-[440vh]" : "scroll-mt-16 py-24 sm:py-32"}>
      {arc ? (
        <ArcStage filter={filter} setFilter={setFilter} onOpen={setOpenIdx} />
      ) : (
        <ProjectsGrid filter={filter} setFilter={setFilter} onOpen={setOpenIdx} />
      )}
      {openIdx !== null && <ProjectModal key={openIdx} p={PROJECTS[openIdx]} onClose={() => setOpenIdx(null)} />}
    </section>
  );
}
