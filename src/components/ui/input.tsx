import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const controlStyles =
  "w-full rounded-lg border border-dark-violet bg-void/60 px-4 py-2.5 text-sm text-lilac transition-colors placeholder:text-soft-purple/60 hover:border-soft-purple/50 focus-visible:border-soft-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlStyles, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(controlStyles, "min-h-32 resize-y", className)}
      {...props}
    />
  );
}
