import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export default function Home() {
  return (
    <main className="flex flex-1 items-center py-24">
      <Container className="flex animate-slide-up flex-col items-start gap-8">
        <PageHeader
          eyebrow="MARY.OS > boot sequence arrives in Phase 3"
          title="MARY.OS"
          description="More than a portfolio. An experience."
        />
        <ButtonLink href="/design-system">Open design system</ButtonLink>
      </Container>
    </main>
  );
}
