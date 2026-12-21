import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "danger";
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant }

const styles: Record<Variant, string> = {
  primary: "bg-gold text-obsidian-950 hover:bg-gold-light font-semibold shadow-gold",
  ghost: "glass text-ink hover:bg-white/10",
  danger: "bg-red-500/90 text-white hover:bg-red-400",
};

export default function Button({ variant = "primary", className, type = "button", ...rest }: Props) {
  return <button type={type} className={cn("inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50", styles[variant], className)} {...rest} />;
}
