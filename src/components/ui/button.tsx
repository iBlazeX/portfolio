"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "ghost";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-[var(--radius-card)] " +
  "font-mono text-xs uppercase tracking-widest transition-all duration-[var(--dur-fast)] " +
  "outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid:
    "bg-cyan/10 text-cyan border border-cyan/40 hover:bg-cyan/20 hover:glow-cyan",
  outline:
    "border border-line text-secondary hover:text-primary hover:border-secondary",
  ghost: "text-secondary hover:text-primary hover:bg-surface-2",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3",
  md: "h-10 px-5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "outline", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      data-magnetic
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
