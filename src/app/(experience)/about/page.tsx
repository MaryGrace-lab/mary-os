import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { ContentSection } from "@/components/shared/content-section";
import { ModulePage } from "@/components/shared/module-page";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { certifications } from "@/data/credentials";
import { experience } from "@/data/experience";
import { languages, profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}, ${profile.headline} based in ${profile.location}.`,
};

export default function AboutPage() {
  const learning = certifications.filter((item) => item.inProgress);
  const beyondCode = experience.filter((item) => !item.projectSlug);

  return (
    <ModulePage eyebrow="MARY.OS > about" title={`About ${profile.name}`} description={profile.headline}>
      <Panel className="flex flex-col gap-5 p-6 sm:p-8">
        <p className="flex items-center gap-2 text-sm text-soft-purple">
          <MapPin aria-hidden="true" className="size-4" />
          {profile.location}
        </p>
        <p className="max-w-3xl text-lg leading-relaxed text-lilac/90">{profile.summary}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/projects">Explore projects</ButtonLink>
          <ButtonLink href="/resume" variant="secondary">
            View resume
          </ButtonLink>
        </div>
      </Panel>

      <div className="grid gap-10 lg:grid-cols-2">
        <ContentSection title="What I specialise in">
          <ul className="flex flex-col gap-3">
            {profile.specialisations.map((item) => (
              <li key={item} className="flex gap-3 text-lilac/90">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-electric-violet" />
                {item}
              </li>
            ))}
          </ul>
        </ContentSection>

        <ContentSection title="Currently learning">
          {learning.map((item) => (
            <Panel key={item.id} className="flex flex-col gap-2 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-medium">{item.title}</h3>
                <Badge>In progress</Badge>
              </div>
              <p className="text-sm text-soft-purple">
                {item.institution} · {item.dates}
              </p>
              {item.focus && <p className="text-sm text-lilac/80">{item.focus}</p>}
            </Panel>
          ))}
        </ContentSection>

        <ContentSection title="Interests">
          <div className="flex flex-wrap gap-2">
            {profile.interests.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </ContentSection>

        <ContentSection title="Strengths">
          <div className="flex flex-wrap gap-2">
            {profile.strengths.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </ContentSection>

        <ContentSection title="Languages">
          <dl className="flex flex-col gap-3">
            {languages.map((language) => (
              <div key={language.name} className="flex flex-col gap-0.5">
                <dt className="font-medium">{language.name}</dt>
                <dd className="text-sm text-soft-purple">{language.level}</dd>
              </div>
            ))}
          </dl>
        </ContentSection>

        <ContentSection title="Beyond code">
          <ul className="flex flex-col gap-3">
            {beyondCode.map((item) => (
              <li key={item.id} className="flex flex-col gap-0.5">
                <span className="font-medium">{item.role}</span>
                <span className="text-sm text-soft-purple">{item.organisation}</span>
              </li>
            ))}
          </ul>
        </ContentSection>
      </div>
    </ModulePage>
  );
}
