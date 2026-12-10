import { cn } from "@/lib/cn";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-3", className)}>
      {eyebrow && (
        <p className="font-mono text-sm text-soft-purple">{eyebrow}</p>
      )}
      <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-2xl text-lg text-lilac/80">{description}</p>
      )}
    </header>
  );
}
