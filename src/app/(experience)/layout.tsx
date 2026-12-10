import { Dock } from "@/components/shell/dock";
import { SkipLink } from "@/components/shell/skip-link";
import { TopBar } from "@/components/shell/top-bar";
import { BootGate } from "@/components/gateway/boot-gate";

export default function ExperienceLayout({ children }: LayoutProps<"/">) {
  return (
    <BootGate>
      <SkipLink />
      <TopBar />
      <div className="flex flex-1">
        <Dock />
        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
          {children}
        </main>
      </div>
    </BootGate>
  );
}
