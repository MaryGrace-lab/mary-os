"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";
import { getProjectsUsing } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/cn";

const ORBIT_RADIUS = 36;
const STAR_RADIUS = 10;

function pointOnCircle(cx: number, cy: number, radius: number, index: number, count: number) {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
  return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
}

const categoryPoints = skillCategories.map((_, index) =>
  pointOnCircle(50, 50, ORBIT_RADIUS, index, skillCategories.length),
);

export function SkillsConstellation() {
  const [categoryId, setCategoryId] = useState(skillCategories[0].id);
  const [skillName, setSkillName] = useState(skillCategories[0].skills[0].name);

  const categoryIndex = skillCategories.findIndex((item) => item.id === categoryId);
  const category = skillCategories[categoryIndex];
  const skill = category.skills.find((item) => item.name === skillName) ?? category.skills[0];
  const usedIn = getProjectsUsing(skill.name);
  const related = category.skills.filter((item) => item.name !== skill.name);
  const center = categoryPoints[categoryIndex];

  function selectCategory(id: string) {
    const next = skillCategories.find((item) => item.id === id);
    if (!next) return;
    setCategoryId(next.id);
    setSkillName(next.skills[0].name);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="relative mx-auto aspect-square w-full max-w-xl">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
          {categoryPoints.map((point, index) => (
            <line
              key={skillCategories[index].id}
              x1="50"
              y1="50"
              x2={point.x}
              y2={point.y}
              strokeWidth="0.25"
              className={index === categoryIndex ? "stroke-electric-violet" : "stroke-dark-violet"}
            />
          ))}
          {category.skills.map((item, index) => {
            const star = pointOnCircle(center.x, center.y, STAR_RADIUS, index, category.skills.length);
            const active = item.name === skill.name;
            return (
              <g key={item.name}>
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={star.x}
                  y2={star.y}
                  strokeWidth="0.15"
                  className="stroke-soft-purple/50"
                />
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={active ? 1.4 : 0.9}
                  className={active ? "fill-lilac" : "fill-soft-purple"}
                />
              </g>
            );
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 animate-glow items-center justify-center rounded-full border border-electric-violet/60 bg-deep-space text-center font-heading text-xs font-bold sm:size-24 sm:text-sm">
          Mary
        </div>

        <ul aria-label="Skill categories">
          {skillCategories.map((item, index) => {
            const point = categoryPoints[index];
            const active = item.id === categoryId;
            return (
              <li
                key={item.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(item.id)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac sm:text-sm",
                    active
                      ? "border-electric-violet bg-electric-violet text-on-accent"
                      : "border-dark-violet bg-deep-space text-lilac hover:border-soft-purple",
                  )}
                >
                  {item.shortLabel}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <Panel className="flex h-fit flex-col gap-6 p-6">
        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-lg font-semibold">{category.label}</h2>
          <ul className="flex flex-wrap gap-2" aria-label={`${category.label} skills`}>
            {category.skills.map((item) => {
              const active = item.name === skill.name;
              return (
                <li key={item.name}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSkillName(item.name)}
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac",
                      active
                        ? "border-soft-purple bg-dark-violet text-lilac"
                        : "border-dark-violet text-soft-purple hover:border-soft-purple/60 hover:text-lilac",
                    )}
                  >
                    {item.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div aria-live="polite" className="flex flex-col gap-4 border-t border-dark-violet pt-5">
          <h3 className="font-heading text-xl font-semibold">{skill.name}</h3>
          <p className="text-lilac/85">{skill.description}</p>
          {skill.note && <p className="text-sm text-soft-purple">{skill.note}</p>}

          {usedIn.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-widest text-soft-purple/70">Used in</p>
              <ul className="flex flex-col gap-1">
                {usedIn.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="rounded-sm text-sm text-lilac underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
                    >
                      {project.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-widest text-soft-purple/70">Related</p>
              <div className="flex flex-wrap gap-2">
                {related.map((item) => (
                  <Badge key={item.name}>{item.name}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </Panel>
    </div>
  );
}
