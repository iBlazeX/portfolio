import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  className?: string;
  /** Adds a diagonal cut corner (Persona-style edge). */
  notch?: boolean;
  as?: "div" | "section" | "article" | "aside";
}

/** The base surface every module and card is built on. */
export function Panel({ children, className, notch, as: Tag = "div" }: PanelProps) {
  return (
    <Tag className={cn("panel-surface relative", notch && "clip-notch", className)}>
      {children}
    </Tag>
  );
}

/** A labelled panel header with the editorial index + hairline rule. */
export function PanelHeader({
  index,
  title,
  aside,
  className,
}: {
  index?: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-4 border-b border-line px-6 py-4",
        className,
      )}
    >
      <div className="flex items-baseline gap-3">
        {index && (
          <span className="font-mono text-xs tracking-widest text-muted">{index}</span>
        )}
        <h2 className="font-display text-lg font-medium tracking-tight text-primary">
          {title}
        </h2>
      </div>
      {aside && <div className="text-xs text-secondary">{aside}</div>}
    </div>
  );
}
