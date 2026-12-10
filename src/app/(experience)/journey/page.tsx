import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Journey" };

export default function JourneyPage() {
  return <ModulePlaceholder moduleId="journey" />;
}
