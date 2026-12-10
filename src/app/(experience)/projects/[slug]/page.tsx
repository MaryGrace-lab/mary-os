import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ContentSection } from "@/components/shared/content-section";
import { ExternalLink } from "@/components/shared/external-link";
import { ModulePage } from "@/components/shared/module-page";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Panel } from "@/components/ui/panel";
import { getProject, projects } from "@/data/projects";
import { formatPeriod } from "@/lib/format";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.summary };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

function ProjectSkeleton() {
  return (
    <Container className="flex flex-col gap-10 py-10 sm:py-14" aria-busy="true">
      <p className="sr-only">Loading project…</p>
      <div aria-hidden="true" className="flex flex-col gap-3">
        <div className="h-4 w-48 animate-pulse rounded bg-dark-violet" />
        <div className="h-10 w-72 max-w-full animate-pulse rounded bg-dark-violet" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-dark-violet" />
      </div>
      <div aria-hidden="true" className="aspect-[2/1] w-full animate-pulse rounded-2xl bg-deep-space" />
    </Container>
  );
}

async function ProjectDetails({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const facts = [
    { label: "Role", value: project.role },
    { label: "Period", value: formatPeriod(project.period) },
    { label: "Client location", value: project.location },
    { label: "World", value: project.world },
  ];
  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <ModulePage eyebrow={`MARY.OS > projects > ${project.slug}`} title={project.name} description={project.summary}>
      <Link
        href="/projects"
        className="-mt-4 flex w-fit items-center gap-2 rounded-md text-sm text-soft-purple transition-colors hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <Panel className="overflow-hidden">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 1280px) 1100px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="w-full"
        />
      </Panel>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-10 lg:col-span-2">
          <ContentSection title="What I built">
            <ul className="flex flex-col gap-4">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 leading-relaxed text-lilac/90">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-electric-violet" />
                  {highlight}
                </li>
              ))}
            </ul>
          </ContentSection>

          <ContentSection title="Technologies">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology}>
                  <Badge>{technology}</Badge>
                </li>
              ))}
            </ul>
          </ContentSection>
        </div>

        <Panel className="flex h-fit flex-col gap-5 p-6">
          <dl className="flex flex-col gap-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5">
                <dt className="font-mono text-xs uppercase tracking-widest text-soft-purple/70">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <ExternalLink href={project.liveUrl} className="font-medium">
            Visit live site
          </ExternalLink>
        </Panel>
      </div>

      <ContentSection title="Explore other worlds">
        <ul className="grid gap-4 sm:grid-cols-2">
          {otherProjects.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/projects/${item.slug}`}
                className="flex h-full flex-col gap-1 rounded-2xl border border-dark-violet bg-deep-space/70 p-5 transition-colors hover:border-soft-purple/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
              >
                <span className="font-mono text-xs text-soft-purple">{item.world}</span>
                <span className="font-heading text-lg font-semibold">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </ContentSection>
    </ModulePage>
  );
}
