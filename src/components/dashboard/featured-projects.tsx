import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <Panel className="flex flex-col gap-4 p-6">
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
      <ul className="grid gap-3 sm:grid-cols-3">
        {featuredProjects.map((project) => (
          <li
            key={project.slug}
            className="flex flex-col gap-1 rounded-xl border border-dark-violet bg-void/40 p-4"
          >
            <h3 className="font-medium">{project.name}</h3>
            <p className="text-sm text-soft-purple">{project.summary}</p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
