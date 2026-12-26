"use client";
import React from "react";
import Link from "next/link";
import { Instagram, Music2, Youtube } from "lucide-react";
import InstallApp from "@/components/InstallApp";
import { useLanguage } from "@/hooks/useLanguage";

// Weka link ya TikTok hapa; icon itaanza kufunguka yenyewe.
const SOCIALS = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/ahbaabrasuulitz?avpt=MTJvNTB1emp1MHd2Yw==" },
  { name: "TikTok", icon: Music2, href: "" },
  { name: "YouTube", icon: Youtube, href: "https://youtube.com/@ahbaabrasuulitz4963?si=bqOg6P9nabsNdjpS" },
];

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/10 py-8 pb-28">
      <div className="container-wide space-y-1 text-sm text-ink-dim">
        <p className="font-display text-base text-ink">{t.brand}</p>
        <p>{t.footer.tagline}</p>
        <p className="flex flex-wrap gap-4 text-gold"><Link href="/faq">FAQ</Link><Link href="/about">About</Link><Link href="/archive">Archive</Link><Link href="/help-feedback">Help</Link><Link href="/register">Jisajili</Link><Link href="/profile">Profile</Link><Link href="/favorites">Vipendwa</Link><Link href="/forgot">Nimesahau password</Link>
          <button onClick={() => { try { const on = localStorage.getItem("saver") !== "1"; localStorage.setItem("saver", on ? "1" : "0"); alert(on ? "Data ndogo imewashwa" : "Data ndogo imezimwa"); } catch {} }}>Data ndogo: washa/zima</button></p>
        <div className="pt-3"><InstallApp /></div>
        <ul className="flex gap-3 py-3">
          {SOCIALS.map(({ name, icon: Icon, href }) => {
            const cls = "flex h-11 w-11 items-center justify-center rounded-full border border-emerald/40";
            return (
              <li key={name}>
                {href
                  ? <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className={`${cls} text-emerald-glow hover:bg-emerald hover:text-obsidian-950`}><Icon size={20} aria-hidden /></a>
                  : <span role="img" aria-label={name} title={name} className={`${cls} text-ink-faint opacity-60`}><Icon size={20} aria-hidden /></span>}
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-ink-faint">© {new Date().getFullYear()} {t.footer.rights}</p>
        <div className="mt-6 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-center">
          <p className="text-xs">{t.footer.publishedBy} <span className="text-ink">Togethernet Solution Company Limited</span></p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/togethernet.png" alt="Togethernet Solution" width={160} height={94} loading="lazy" className="h-auto w-40" />
        </div>
      </div>
    </footer>
  );
}
