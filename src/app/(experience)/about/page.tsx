import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return <ModulePlaceholder moduleId="about" />;
}
