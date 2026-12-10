import type { Metadata } from "next";
import { ContentSection } from "@/components/shared/content-section";
import { ModulePage } from "@/components/shared/module-page";
import { SkillsConstellation } from "@/components/skills/skills-constellation";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "The technologies Mary Umoize works with, and the projects where she used them.",
};

export default function SkillsPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > skills"
      title="Skills Constellation"
      description="Select a category, then a skill, to see what it is and where Mary has used it in real projects."
    >
      <SkillsConstellation />

      <ContentSection title="All skills">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.id} className="flex flex-col gap-3">
              <dt className="font-medium">{category.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill.name}>{skill.name}</Badge>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </ContentSection>
    </ModulePage>
  );
}
