import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectUniverse } from "@/components/projects/project-universe";
import { ContentSection } from "@/components/shared/content-section";
import { ModulePage } from "@/components/shared/module-page";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Real-world web platforms designed, built and deployed by Mary Umoize.",
};

export default function ProjectsPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > projects"
      title="Project Universe"
      description="Each world is a real platform, live and in use. Select one to explore how it was built."
    >
      <div className="hidden md:block">
        <ProjectUniverse />
      </div>

      <ContentSection title="All projects">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </ContentSection>
    </ModulePage>
  );
}
