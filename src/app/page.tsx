import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

const palette = [
  { name: "void", hex: "#09070F", swatch: "bg-void" },
  { name: "deep-space", hex: "#171022", swatch: "bg-deep-space" },
  { name: "dark-violet", hex: "#302044", swatch: "bg-dark-violet" },
  { name: "electric-violet", hex: "#7C3AED", swatch: "bg-electric-violet" },
  { name: "soft-purple", hex: "#A78BFA", swatch: "bg-soft-purple" },
  { name: "lilac", hex: "#E9D5FF", swatch: "bg-lilac" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-16 sm:py-24">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-sm text-soft-purple">
          MARY.OS &gt; design system check
        </p>
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          MARY.OS
        </h1>
        <p className="max-w-xl text-lg text-lilac/80">
          More than a portfolio. An experience.
        </p>
      </header>

      <section aria-labelledby="palette-heading" className="flex flex-col gap-4">
        <h2 id="palette-heading" className="font-heading text-2xl font-semibold">
          Colour palette
        </h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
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
      </section>

      <section aria-labelledby="type-heading" className="flex flex-col gap-4">
        <h2 id="type-heading" className="font-heading text-2xl font-semibold">
          Typography
        </h2>
        <Panel className="flex flex-col gap-3 p-6">
          <p className="font-heading text-2xl">Space Grotesk: headings</p>
          <p className="font-sans text-base">Inter: interface and body text</p>
          <p className="font-mono text-sm text-soft-purple">
            JetBrains Mono: terminal &amp; technical text
          </p>
        </Panel>
      </section>

      <section aria-labelledby="components-heading" className="flex flex-col gap-4">
        <h2 id="components-heading" className="font-heading text-2xl font-semibold">
          Components
        </h2>
        <Panel className="flex flex-col gap-6 p-6">
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#palette-heading">Link as button</ButtonLink>
            <ButtonLink href="#palette-heading" variant="secondary">
              Secondary link
            </ButtonLink>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Next.js</Badge>
            <Badge>TypeScript</Badge>
            <Badge>Supabase</Badge>
          </div>
        </Panel>
      </section>
    </main>
  );
}
