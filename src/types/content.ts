import type { LucideIcon } from "lucide-react";

export type ModuleId =
  | "dashboard"
  | "about"
  | "projects"
  | "skills"
  | "journey"
  | "terminal"
  | "playground"
  | "resume"
  | "contact";

export type SystemModule = {
  id: ModuleId;
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

/** Year and month as "YYYY-MM", so periods sort as plain strings. */
export type YearMonth = `${number}-${number}`;

export type Period = {
  start: YearMonth;
  /** Omitted while the role or programme is ongoing. */
  end?: YearMonth;
};

export type ExternalLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  headline: string;
  status: string;
  location: string;
  email: string;
  summary: string;
  links: ExternalLink[];
  specialisations: string[];
  strengths: string[];
  interests: string[];
};

export type Project = {
  slug: string;
  name: string;
  world: string;
  summary: string;
  role: string;
  location: string;
  period: Period;
  liveUrl: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  highlights: string[];
  technologies: string[];
};

export type Experience = {
  id: string;
  role: string;
  organisation: string;
  location: string;
  period: Period;
  highlights: string[];
  projectSlug?: string;
};

export type Credential = {
  id: string;
  title: string;
  institution: string;
  /** Shown exactly as written on the CV. */
  dates: string;
  focus?: string;
  inProgress?: boolean;
};

export type Language = {
  name: string;
  level: string;
};

export type Skill = {
  name: string;
  description: string;
  note?: string;
};

export type SkillCategory = {
  id: string;
  label: string;
  shortLabel: string;
  skills: Skill[];
};

export type JourneyMilestone = {
  id: string;
  /** Display label; milestones are listed in chronological order. */
  dateLabel: string;
  title: string;
  description: string;
  href?: string;
  inProgress?: boolean;
};

export type Game = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "available" | "in-development";
};
