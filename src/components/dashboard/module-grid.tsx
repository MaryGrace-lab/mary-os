import Link from "next/link";
import { modules } from "@/data/modules";

export function ModuleGrid() {
  const destinations = modules.filter((item) => item.id !== "dashboard");

  return (
    <section aria-labelledby="modules-heading" className="flex flex-col gap-4">
      <h2 id="modules-heading" className="font-heading text-xl font-semibold">
        Modules
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {destinations.map(({ id, href, label, description, icon: Icon }) => (
          <li key={id}>
            <Link
              href={href}
              className="group flex h-full flex-col gap-3 rounded-2xl border border-dark-violet bg-deep-space/70 p-5 transition-colors hover:border-soft-purple/60 hover:bg-dark-violet/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac"
            >
              <Icon
                aria-hidden="true"
                className="size-6 text-soft-purple transition-colors group-hover:text-electric-violet"
              />
              <span className="font-heading text-lg font-semibold">{label}</span>
              <span className="text-sm text-lilac/70">{description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
