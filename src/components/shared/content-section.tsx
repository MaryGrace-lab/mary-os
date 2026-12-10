import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContentSectionProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function ContentSection({ title, children, className }: ContentSectionProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cn("flex flex-col gap-4", className)}>
      <h2 id={headingId} className="font-heading text-xl font-semibold sm:text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
