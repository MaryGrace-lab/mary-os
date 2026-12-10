import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Terminal" };

export default function TerminalPage() {
  return <ModulePlaceholder moduleId="terminal" />;
}
