"use client";
import { useLanguage } from "@/hooks/useLanguage";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/10 py-8 pb-28">
      <div className="container-wide space-y-1 text-sm text-ink-dim">
        <p className="font-display text-base text-ink">{t.brand}</p>
        <p>{t.footer.tagline}</p>
        <p className="flex flex-wrap gap-4 text-gold"><a href="/about">About</a><a href="/archive">Archive</a><a href="/help-feedback">Help</a><a href="/register">Jisajili</a><a href="/favorites">Vipendwa</a><a href="/forgot">Nimesahau password</a>
          <button onClick={() => { try { const on = localStorage.getItem("saver") !== "1"; localStorage.setItem("saver", on ? "1" : "0"); alert(on ? "Data ndogo imewashwa" : "Data ndogo imezimwa"); } catch {} }}>Data ndogo: washa/zima</button></p>
        <p className="text-xs text-ink-faint">© {new Date().getFullYear()} {t.footer.rights}</p>
      </div>
    </footer>
  );
}
