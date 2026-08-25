import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import type { AccentKey } from "@/content/types";
import type { ReactNode } from "react";

/** Small labelled tag. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] border border-line px-2.5 py-0.5",
        "font-mono text-[10px] uppercase tracking-widest text-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Accented status dot + label. */
export function StatusPill({
  accent = "cyan",
  children,
  pulse,
  className,
}: {
  accent?: AccentKey;
  children: ReactNode;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      style={accentStyle(accent)}
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-3 py-1",
        "font-mono text-[10px] uppercase tracking-widest",
        className,
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", pulse && "animate-[pulse-ring_1.8s_ease-in-out_infinite]")}
        style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent)" }}
      />
      <span style={{ color: "var(--accent)" }}>{children}</span>
    </span>
  );
}
