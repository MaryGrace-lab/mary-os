import type { Metadata } from "next";
import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <ModulePlaceholder moduleId="contact" />;
}
