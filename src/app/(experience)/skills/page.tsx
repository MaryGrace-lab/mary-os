import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return <ModulePlaceholder moduleId="skills" />;
}
