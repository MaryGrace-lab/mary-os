import type { Metadata } from "next";
import { GameCard } from "@/components/playground/game-card";
import { ModulePage } from "@/components/shared/module-page";
import { games } from "@/data/games";

export const metadata: Metadata = {
  title: "Playground",
  description: "Games and interactive experiments built into MARY.OS by Mary Umoize.",
};

export default function PlaygroundPage() {
  return (
    <ModulePage
      eyebrow="MARY.OS > playground"
      title="Playground"
      description="Games and experiments built from scratch. New ones unlock as they are finished."
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {games.map((game) => (
          <li key={game.slug}>
            <GameCard game={game} />
          </li>
        ))}
      </ul>
    </ModulePage>
  );
}
