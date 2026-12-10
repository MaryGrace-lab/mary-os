import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Panel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dark-violet bg-deep-space/70 backdrop-blur-md",
        className,
      )}
      {...props}
    />
  );
}
