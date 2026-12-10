import { ButtonLink } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { profile } from "@/data/profile";

export function ProfileCard() {
  return (
    <Panel className="flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-soft-purple/70">
          Profile
        </p>
        <h2 className="font-heading text-2xl font-semibold">{profile.name}</h2>
        <p className="text-lilac/80">{profile.headline}</p>
      </div>
      <p className="flex items-center gap-2 text-sm text-soft-purple">
        <span
          aria-hidden="true"
          className="size-2 animate-glow rounded-full bg-electric-violet"
        />
        {profile.status}
      </p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/resume">View resume</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact
        </ButtonLink>
      </div>
    </Panel>
  );
}
