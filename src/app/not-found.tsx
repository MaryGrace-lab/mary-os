import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-24">
      <Container className="flex flex-col items-start gap-8">
        <PageHeader
          eyebrow="MARY.OS > error 404"
          title="Module not found"
          description="This location doesn't exist in MARY.OS. It may have moved, or the address may be mistyped."
        />
        <ButtonLink href="/">Return to dashboard</ButtonLink>
      </Container>
    </main>
  );
}
