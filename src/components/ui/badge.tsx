import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-soft-purple/30 bg-dark-violet/50 px-3 py-1 font-mono text-xs text-lilac",
        className,
      )}
      {...props}
    />
  );
}
