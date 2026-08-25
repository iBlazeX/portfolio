import { Fragment } from "react";

/**
 * Minimal, dependency-free markdown renderer for journal bodies.
 * Supports: ## headings, paragraphs, and inline `code`. Content is authored
 * in-repo (trusted), so this stays intentionally small.
 */
export function Prose({ body }: { body: string }) {
  const blocks = body.trim().split(/\n{2,}/);
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h3
              key={i}
              className="font-display text-xl font-medium text-primary"
            >
              {block.replace(/^##\s+/, "")}
            </h3>
          );
        }
        return (
          <p key={i} className="text-[15px] leading-relaxed text-secondary">
            {renderInline(block)}
          </p>
        );
      })}
    </div>
  );
}

function renderInline(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[13px] text-cyan"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
