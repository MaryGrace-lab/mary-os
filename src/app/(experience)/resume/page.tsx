import type { Metadata } from "next";
import { PrintButton } from "@/components/resume/print-button";
import { ContentSection } from "@/components/shared/content-section";
import { PageTransition } from "@/components/shell/page-transition";
import { Container } from "@/components/ui/container";
import { certifications, education } from "@/data/credentials";
import { experience } from "@/data/experience";
import { languages, profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { formatPeriod } from "@/lib/format";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.headline}.`,
};

const linkStyles = "text-soft-purple underline-offset-4 hover:text-lilac hover:underline";

export default function ResumePage() {
  return (
    <PageTransition>
      <Container className="py-10 sm:py-14 print:py-0">
        <div className="mx-auto flex max-w-4xl flex-col gap-10 print:max-w-none print:gap-6">
          <header className="flex flex-col gap-4 border-b border-dark-violet pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-sm text-soft-purple print:hidden">MARY.OS &gt; resume</p>
              <h1 className="font-heading text-4xl font-bold tracking-tight">{profile.name}</h1>
              <p className="text-lg text-lilac/85">{profile.headline}</p>
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                <span>{profile.location}</span>
                <a href={`mailto:${profile.email}`} className={linkStyles}>
                  {profile.email}
                </a>
                {profile.links.map((link) => (
                  <a key={link.href} href={link.href} className={linkStyles}>
                    {link.href.replace(/^https:\/\/(www\.)?/, "")}
                  </a>
                ))}
              </p>
            </div>
            <PrintButton />
          </header>

          <ContentSection title="Professional summary">
            <p className="leading-relaxed text-lilac/90">{profile.summary}</p>
          </ContentSection>

          <ContentSection title="Core skills">
            <dl className="flex flex-col gap-2 text-sm">
              {skillCategories.map((category) => (
                <div key={category.id} className="grid gap-1 sm:grid-cols-[14rem_1fr]">
                  <dt className="font-medium">{category.label}</dt>
                  <dd className="text-lilac/85">{category.skills.map((skill) => skill.name).join(", ")}</dd>
                </div>
              ))}
              <div className="grid gap-1 sm:grid-cols-[14rem_1fr]">
                <dt className="font-medium">Professional Strengths</dt>
                <dd className="text-lilac/85">{profile.strengths.join(", ")}</dd>
              </div>
            </dl>
          </ContentSection>

          <ContentSection title="Experience">
            <ol className="flex flex-col gap-8 print:gap-5">
              {experience.map((item) => (
                <li key={item.id} className="flex flex-col gap-2 break-inside-avoid">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-semibold">
                      {item.role} · {item.organisation}
                    </h3>
                    <p className="shrink-0 font-mono text-xs text-soft-purple">{formatPeriod(item.period)}</p>
                  </div>
                  <p className="text-sm text-soft-purple">{item.location}</p>
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-lilac/85 marker:text-electric-violet">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </ContentSection>

          <ContentSection title="Certifications and training">
            <ul className="flex flex-col gap-4">
              {certifications.map((item) => (
                <li key={item.id} className="flex flex-col gap-0.5 break-inside-avoid">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-lilac/85">
                    {item.institution} · {item.dates}
                  </p>
                  {item.focus && <p className="text-sm text-soft-purple">Focus: {item.focus}</p>}
                </li>
              ))}
            </ul>
          </ContentSection>

          <ContentSection title="Education">
            <ul className="flex flex-col gap-4">
              {education.map((item) => (
                <li key={item.id} className="flex flex-col gap-0.5">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-lilac/85">
                    {item.institution} · {item.dates}
                  </p>
                  {item.focus && <p className="text-sm text-soft-purple">Field of study: {item.focus}</p>}
                </li>
              ))}
            </ul>
          </ContentSection>

          <ContentSection title="Languages">
            <ul className="flex flex-col gap-1 text-sm">
              {languages.map((language) => (
                <li key={language.name}>
                  <span className="font-medium">{language.name}</span>{" "}
                  <span className="text-lilac/85">· {language.level}</span>
                </li>
              ))}
            </ul>
          </ContentSection>
        </div>
      </Container>
    </PageTransition>
  );
}
