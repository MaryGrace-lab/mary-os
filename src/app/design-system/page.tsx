import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { DialogDemo } from "./dialog-demo";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

const palette = [
  { name: "void", hex: "#09070F", swatch: "bg-void" },
  { name: "deep-space", hex: "#171022", swatch: "bg-deep-space" },
  { name: "dark-violet", hex: "#302044", swatch: "bg-dark-violet" },
  { name: "electric-violet", hex: "#7C3AED", swatch: "bg-electric-violet" },
  { name: "soft-purple", hex: "#A78BFA", swatch: "bg-soft-purple" },
  { name: "lilac", hex: "#E9D5FF", swatch: "bg-lilac" },
  { name: "danger", hex: "#F87171", swatch: "bg-danger" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="font-heading text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="flex-1 py-16 sm:py-24">
      <Container className="flex flex-col gap-12">
        <PageHeader
          eyebrow="MARY.OS > design system"
          title="Design system"
          description="Every reusable building block of MARY.OS in one place."
        />

        <Section id="palette-heading" title="Colour palette">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {palette.map((colour) => (
              <li
                key={colour.name}
                className="overflow-hidden rounded-xl border border-dark-violet bg-deep-space"
              >
                <div className={`h-20 ${colour.swatch}`} />
                <div className="flex flex-col gap-1 p-3">
                  <span className="font-medium">{colour.name}</span>
                  <span className="font-mono text-sm text-soft-purple">
                    {colour.hex}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="type-heading" title="Typography">
          <Panel className="flex flex-col gap-3 p-6">
            <p className="font-heading text-2xl">Space Grotesk: headings</p>
            <p className="font-sans text-base">Inter: interface and body text</p>
            <p className="font-mono text-sm text-soft-purple">
              JetBrains Mono: terminal &amp; technical text
            </p>
          </Panel>
        </Section>

        <Section id="buttons-heading" title="Buttons and badges">
          <Panel className="flex flex-col gap-6 p-6">
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#palette-heading">Link as button</ButtonLink>
              <ButtonLink href="/" variant="secondary">
                Back to home
              </ButtonLink>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Next.js</Badge>
              <Badge>TypeScript</Badge>
              <Badge>Supabase</Badge>
            </div>
          </Panel>
        </Section>

        <Section id="forms-heading" title="Form fields">
          <Panel className="grid gap-6 p-6 md:grid-cols-2">
            <Field label="Name" hint="How should Mary address you?">
              {(control) => <Input {...control} placeholder="Ada Lovelace" />}
            </Field>
            <Field label="Email" error="Please enter a valid email address.">
              {(control) => (
                <Input {...control} type="email" defaultValue="not-an-email" />
              )}
            </Field>
            <Field label="Message" className="md:col-span-2">
              {(control) => (
                <Textarea {...control} placeholder="What would you like to build?" />
              )}
            </Field>
            <Field label="Disabled field">
              {(control) => <Input {...control} disabled placeholder="Unavailable" />}
            </Field>
          </Panel>
        </Section>

        <Section id="dialog-heading" title="Dialog">
          <Panel className="p-6">
            <DialogDemo />
          </Panel>
        </Section>

        <Section id="motion-heading" title="Animations">
          <p className="text-sm text-soft-purple">
            Fade and slide play once on page load. Reload to replay them.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <Panel className="animate-fade-in p-6">animate-fade-in</Panel>
            <Panel className="animate-slide-up p-6">animate-slide-up</Panel>
            <Panel className="animate-glow p-6">animate-glow</Panel>
          </div>
        </Section>
      </Container>
    </main>
  );
}
