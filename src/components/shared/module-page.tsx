import type { ReactNode } from "react";
import { PageTransition } from "@/components/shell/page-transition";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

type ModulePageProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function ModulePage({ eyebrow, title, description, children }: ModulePageProps) {
  return (
    <PageTransition>
      <Container className="flex flex-col gap-10 py-10 sm:py-14">
        <PageHeader eyebrow={eyebrow} title={title} description={description} />
        {children}
      </Container>
    </PageTransition>
  );
}
