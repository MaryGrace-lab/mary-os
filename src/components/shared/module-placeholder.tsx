import { getModule } from "@/data/modules";
import type { ModuleId } from "@/types/content";
import { ButtonLink } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { ModulePage } from "./module-page";

export function ModulePlaceholder({ moduleId }: { moduleId: ModuleId }) {
  const { id, label, description, icon: Icon } = getModule(moduleId);

  return (
    <ModulePage eyebrow={`MARY.OS > ${id}`} title={label} description={description}>
      <Panel className="flex flex-col items-start gap-4 p-6 sm:p-8">
        <Icon aria-hidden="true" className="size-8 text-electric-violet" />
        <div className="flex flex-col gap-1">
          <h2 className="font-heading text-xl font-semibold">In development</h2>
          <p className="text-lilac/80">
            This module is being built and will be online soon.
          </p>
        </div>
        <ButtonLink href="/" variant="secondary">
          Back to dashboard
        </ButtonLink>
      </Panel>
    </ModulePage>
  );
}
