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
