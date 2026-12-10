import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { ExternalLink } from "@/components/shared/external-link";
import { ModulePage } from "@/components/shared/module-page";
import { ButtonLink } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} about employment, freelance projects or collaboration.`,
};

export default function ContactPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > contact"
      title="Let's work together"
      description="Employment, freelance projects, AI collaboration or a technical conversation: Mary would love to hear from you."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Mail aria-hidden="true" className="size-6 text-electric-violet" />
            <h2 className="font-heading text-xl font-semibold">Email</h2>
          </div>
          <p className="text-lilac/85">The fastest way to reach Mary directly.</p>
          <ButtonLink href={`mailto:${profile.email}`} className="w-fit">
            {profile.email}
          </ButtonLink>
        </Panel>

        <Panel className="flex flex-col gap-5 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-semibold">Find Mary online</h2>
          <ul className="flex flex-col gap-3">
            {profile.links.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href}>
                  {link.label}: {link.href.replace(/^https:\/\/(www\.)?/, "")}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-sm text-soft-purple">
            <MapPin aria-hidden="true" className="size-4" />
            {profile.location} · {profile.status}
          </p>
        </Panel>
      </div>
    </ModulePage>
  );
}
