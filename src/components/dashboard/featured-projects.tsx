import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <Panel className="flex h-full flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl font-semibold">Featured projects</h2>
        <Link
          href="/projects"
          className="flex items-center gap-1 rounded-md text-sm text-soft-purple transition-colors hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
        >
          All projects
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="grid flex-1 gap-3 sm:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="flex h-full flex-col gap-2 rounded-xl border border-dark-violet bg-void/40 p-4 transition-colors hover:border-soft-purple/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
            >
              <span className="font-mono text-xs text-soft-purple">{project.world}</span>
              <span className="font-medium">{project.name}</span>
              <span className="text-sm text-lilac/70">{project.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
