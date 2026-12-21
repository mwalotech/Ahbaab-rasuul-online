import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const field = "w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-emerald";

interface Common { label: string; error?: string }

export const Input = forwardRef<HTMLInputElement, Common & InputHTMLAttributes<HTMLInputElement>>(
  function Input({ label, error, className, ...rest }, ref) {
    const id = useId();
    return (
      <div className="space-y-1.5">
        <label htmlFor={id} className="text-sm text-ink-dim">{label}</label>
        <input id={id} ref={ref} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} className={cn(field, error && "border-red-400", className)} {...rest} />
        {error && <p id={`${id}-e`} role="alert" className="text-xs text-red-300">{error}</p>}
      </div>
    );
  },
);

export const Textarea = forwardRef<HTMLTextAreaElement, Common & TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ label, error, className, ...rest }, ref) {
    const id = useId();
    return (
      <div className="space-y-1.5">
        <label htmlFor={id} className="text-sm text-ink-dim">{label}</label>
        <textarea id={id} ref={ref} rows={5} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} className={cn(field, error && "border-red-400", className)} {...rest} />
        {error && <p id={`${id}-e`} role="alert" className="text-xs text-red-300">{error}</p>}
      </div>
    );
  },
);
