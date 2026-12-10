import Link from "next/link";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

const orbitRadii = [22, 33, 44];
const orbitAngles = [-35, 150, 65];
const planetStyles = ["bg-electric-violet", "bg-soft-purple", "bg-lilac"];

function orbitPosition(radius: number, angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    left: `${50 + radius * Math.cos(radians)}%`,
    top: `${50 + radius * Math.sin(radians)}%`,
  };
}

export function ProjectUniverse() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-2xl">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
        {orbitRadii.map((radius) => (
          <circle
            key={radius}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="0.2"
            strokeDasharray="1 1.5"
            className="stroke-soft-purple/40"
          />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 animate-glow items-center justify-center rounded-full border border-electric-violet/60 bg-deep-space font-heading text-sm font-bold">
        MARY<span className="text-electric-violet">.</span>OS
      </div>

      <ul>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={orbitPosition(orbitRadii[index % orbitRadii.length], orbitAngles[index % orbitAngles.length])}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="group flex w-40 flex-col items-center gap-2 rounded-xl p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-12 rounded-full shadow-[0_0_24px_color-mix(in_oklab,var(--color-electric-violet)_50%,transparent)] transition-transform group-hover:scale-110",
                  planetStyles[index % planetStyles.length],
                )}
              />
              <span className="text-sm font-medium leading-tight">{project.name}</span>
              <span className="font-mono text-xs text-soft-purple">{project.world}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
