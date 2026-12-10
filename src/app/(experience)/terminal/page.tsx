import type { Metadata } from "next";
import { ModulePage } from "@/components/shared/module-page";
import { Terminal } from "@/components/terminal/terminal";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Explore Mary Umoize's profile, projects and skills through typed commands.",
};

export default function TerminalPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > terminal"
      title="Developer Terminal"
      description='A working command line for exploring MARY.OS. Start with "help".'
    >
      <Terminal />
    </ModulePage>
  );
}
