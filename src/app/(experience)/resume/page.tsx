import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return <ModulePlaceholder moduleId="resume" />;
}
