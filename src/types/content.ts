import type { LucideIcon } from "lucide-react";

export type ModuleId =
  | "dashboard"
  | "about"
  | "projects"
  | "skills"
  | "journey"
  | "terminal"
  | "resume"
  | "contact";

export type SystemModule = {
  id: ModuleId;
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

export type Profile = {
  name: string;
  headline: string;
  status: string;
};

export type FeaturedProject = {
  slug: string;
  name: string;
  summary: string;
};
