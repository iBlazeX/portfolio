import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** A keyboard key cap. */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded border border-line bg-surface-2 px-1.5",
        "font-mono text-[10px] font-medium text-secondary",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
