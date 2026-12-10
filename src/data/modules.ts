import {
  FileText,
  LayoutDashboard,
  Mail,
  Orbit,
  Route,
  Sparkles,
  SquareTerminal,
  User,
} from "lucide-react";
import type { ModuleId, SystemModule } from "@/types/content";

export const modules: SystemModule[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/",
    description: "System overview and quick access to every module.",
    icon: LayoutDashboard,
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    description: "Who Mary is, how she works and where she is heading.",
    icon: User,
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    description: "Real-world applications Mary has designed and built.",
    icon: Orbit,
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    description: "The technologies Mary works with and how they connect.",
    icon: Sparkles,
  },
  {
    id: "journey",
    label: "Journey",
    href: "/journey",
    description: "Milestones in Mary's growth as a developer.",
    icon: Route,
  },
  {
    id: "terminal",
    label: "Terminal",
    href: "/terminal",
    description: "Explore MARY.OS through typed commands.",
    icon: SquareTerminal,
  },
  {
    id: "resume",
    label: "Resume",
    href: "/resume",
    description: "The classic, recruiter-friendly professional profile.",
    icon: FileText,
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    description: "Start a conversation about work or collaboration.",
    icon: Mail,
  },
];

export function getModule(id: ModuleId): SystemModule {
  const systemModule = modules.find((item) => item.id === id);
  if (!systemModule) throw new Error(`Unknown module: ${id}`);
  return systemModule;
}

export function isModuleActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
