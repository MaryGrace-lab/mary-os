import type { Experience } from "@/types/content";
import { projects } from "./projects";

const developmentRoles: Experience[] = projects.map((project) => ({
  id: project.slug,
  role: project.role,
  organisation: project.name,
  location: project.location,
  period: project.period,
  highlights: project.highlights,
  projectSlug: project.slug,
}));

const otherRoles: Experience[] = [
  {
    id: "python-tutor",
    role: "Python Programming Tutor",
    organisation: "Private Mentoring",
    location: "Benin City, Nigeria",
    period: { start: "2025-09" },
    highlights: [
      "Taught fundamental and intermediate concepts of Python programming to a group of students.",
      "Developed and designed a comprehensive Python programming handout to aid student understanding and retention of key concepts.",
      "Communicated complex programming logic in clear, understandable terms.",
      "Mentored students individually, providing constructive feedback and problem-solving support on coding assignments.",
    ],
  },
  {
    id: "computer-center-assistant",
    role: "Computer Center Assistant",
    organisation: "Fibre Computer School and Services",
    location: "Benin City, Nigeria",
    period: { start: "2025-01" },
    highlights: [
      "Performed routine diagnostics and maintenance on computer hardware.",
      "Assisted customers with basic software installation and configuration.",
      "Managed inventory of basic computer parts and accessories.",
      "Resolved common user issues, demonstrating strong problem-solving and customer service skills.",
      "Maintained the local network and ensured connectivity for all workstations.",
    ],
  },
  {
    id: "media-support-volunteer",
    role: "Media Support Volunteer",
    organisation: "Our Lady of Mount Carmel Catholic Church",
    location: "Benin City, Nigeria",
    period: { start: "2022-03" },
    highlights: [
      "Operated and maintained audio/visual equipment, including projectors, computers and sound mixers, for Sunday masses and special events.",
      "Prepared and managed digital content (slides, lyrics, videos), ensuring accurate and timely display throughout the service.",
      "Troubleshot technical issues with the projection system under pressure during live events.",
      "Coordinated with the choir, priests and technical team to ensure smooth service delivery.",
    ],
  },
];

export const experience: Experience[] = [...developmentRoles, ...otherRoles].sort(
  (a, b) => b.period.start.localeCompare(a.period.start),
);
