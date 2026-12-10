import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPeriod } from "@/lib/format";
import type { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-dark-violet bg-deep-space/70 transition-colors hover:border-soft-purple/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
    >
      <Image
        src={project.image.src}
        alt=""
        width={project.image.width}
        height={project.image.height}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-video w-full object-cover object-top opacity-90 transition-opacity group-hover:opacity-100"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="font-mono text-xs text-soft-purple">{project.world}</span>
        <span className="font-heading text-lg font-semibold">{project.name}</span>
        <span className="text-sm text-lilac/75">{project.summary}</span>
        <span className="mt-auto flex items-center justify-between gap-2 pt-3 text-sm text-soft-purple">
          {formatPeriod(project.period)}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
