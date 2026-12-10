import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ModulePage } from "@/components/shared/module-page";
import { Badge } from "@/components/ui/badge";
import { journey } from "@/data/journey";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Journey",
  description: "Milestones in Mary Umoize's growth as a developer, from first computer training to client platforms.",
};

export default function JourneyPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > journey"
      title="My Journey"
      description="From first computer training to building platforms used across two countries."
    >
      <ol className="relative flex max-w-3xl flex-col gap-8 border-l border-dark-violet pl-8">
        {journey.map((milestone) => (
          <li key={milestone.id} className="relative flex flex-col gap-2">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[2.35rem] top-1.5 size-3 rounded-full border-2 border-void",
                milestone.inProgress ? "animate-glow bg-lilac" : "bg-electric-violet",
              )}
            />
            <p className="font-mono text-sm text-soft-purple">{milestone.dateLabel}</p>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-heading text-lg font-semibold">{milestone.title}</h2>
              {milestone.inProgress && <Badge>In progress</Badge>}
            </div>
            <p className="text-lilac/80">{milestone.description}</p>
            {milestone.href && (
              <Link
                href={milestone.href}
                className="flex w-fit items-center gap-1 rounded-sm text-sm text-soft-purple transition-colors hover:text-lilac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
              >
                View project
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </li>
        ))}
      </ol>
    </ModulePage>
  );
}
