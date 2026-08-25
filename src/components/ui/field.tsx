import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

const control =
  "w-full rounded-[var(--radius-card)] border border-line bg-surface-2/60 px-4 py-3 " +
  "text-sm text-primary placeholder:text-muted outline-none transition-colors " +
  "focus:border-cyan/60 focus:bg-surface-2";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-secondary"
    >
      {children}
    </label>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, className, ...props }, ref) => {
    const fid = id ?? props.name ?? label.toLowerCase();
    return (
      <div>
        <Label htmlFor={fid}>{label}</Label>
        <input ref={ref} id={fid} className={cn(control, className)} {...props} />
      </div>
    );
  },
);
Input.displayName = "Input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, id, className, ...props }, ref) => {
    const fid = id ?? props.name ?? label.toLowerCase();
    return (
      <div>
        <Label htmlFor={fid}>{label}</Label>
        <textarea ref={ref} id={fid} className={cn(control, "resize-none", className)} {...props} />
      </div>
    );
  },
);
Textarea.displayName = "Textarea";
