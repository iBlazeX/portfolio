import type { AccentKey } from "@/content/types";

/** Resolve an accent key to its CSS custom-property reference. */
export function accentVar(accent: AccentKey): string {
  return `var(--color-${accent})`;
}

/** Inline style object exposing an accent as `--accent` for a subtree. */
export function accentStyle(accent: AccentKey): React.CSSProperties {
  return { ["--accent" as string]: accentVar(accent) };
}
