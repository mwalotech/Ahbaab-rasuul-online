import { useId, type SelectHTMLAttributes } from "react";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> { label: string; options: { value: string; label: string }[] }

export default function Select({ label, options, className = "", ...rest }: Props) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm text-ink-dim">{label}</label>
      <select id={id} className={`w-full rounded-lg border border-white/15 bg-obsidian-900 px-3 py-2.5 text-sm text-ink ${className}`} {...rest}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
