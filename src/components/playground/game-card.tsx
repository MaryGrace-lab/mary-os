import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Game } from "@/types/content";

export function GameCard({ game }: { game: Game }) {
  const content = (
    <>
      <span className="font-mono text-xs text-soft-purple">{game.tagline}</span>
      <span className="font-heading text-xl font-semibold">{game.name}</span>
      <span className="text-sm text-lilac/75">{game.description}</span>
    </>
  );

  if (game.status === "in-development") {
    return (
      <div className="flex h-full flex-col gap-2 rounded-2xl border border-dashed border-dark-violet p-6 opacity-75">
        {content}
        <Badge className="mt-auto w-fit">In development</Badge>
      </div>
    );
  }

  return (
    <Link
      href={`/playground/${game.slug}`}
      className="group flex h-full flex-col gap-2 rounded-2xl border border-dark-violet bg-deep-space/70 p-6 transition-colors hover:border-soft-purple/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
    >
      {content}
      <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-medium text-soft-purple">
        Play
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
