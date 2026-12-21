"use client";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/10 py-8 pb-28">
      <div className="container-wide space-y-1 text-sm text-ink-dim">
        <p className="font-display text-base text-ink">{t.brand}</p>
        <p>{t.footer.tagline}</p>
        <p className="text-xs text-ink-faint">© {new Date().getFullYear()} {t.footer.rights}</p>
        <p className="text-xs text-ink-faint">{t.footer.demoNote}</p>
      </div>
    </footer>
  );
}
