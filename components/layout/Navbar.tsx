"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Globe2, Search, User } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Notifications from "./Notifications";
import { useLanguage } from "@/hooks/useLanguage";
import { LOCALES } from "@/data/translations";
import { signOut } from "@/lib/services/authService";
import type { Locale, Role } from "@/types";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

export const NAV_ITEMS = [
  { href: "/", key: "home" }, { href: "/about", key: "about" }, { href: "/ahbaab-tv", key: "tv" },
  { href: "/archive", key: "archive" }, { href: "/library", key: "library" }, { href: "/audios", key: "audios" },
  { href: "/updates", key: "updates" }, { href: "/live-session", key: "live" }, { href: "/contact", key: "contact" },
  { href: "/help-feedback", key: "help" },
] as const;

export function LanguageSelect() {
  const { locale, setLocale, t } = useLanguage();
  return (
    <label className="flex items-center gap-1.5 text-sm text-ink-dim">
      <Globe2 size={16} aria-hidden />
      <span className="sr-only">{t.nav.language}</span>
      <select value={locale} onChange={(e) => setLocale(e.target.value as Locale)} className="rounded-md border border-white/15 bg-obsidian-900 px-2 py-1 text-ink">
        {LOCALES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
      </select>
    </label>
  );
}

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    let live = true;
    fetch("/api/auth/me").then((r) => r.json()).then((d: { role: Role | null }) => live && setRole(d.role)).catch(() => undefined);
    return () => { live = false; };
  }, [pathname]);

  async function logout() {
    await signOut();
    setRole(null);
    router.push("/login");
    router.refresh();
  }

  // Also close the menu on browser back/forward.
  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || pathname !== "/";
  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-colors duration-300", solid ? "border-b border-emerald/30 bg-obsidian-950/70 shadow-glow backdrop-blur-xl" : "bg-white/5 backdrop-blur-sm")}>
      <div className="container-wide flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label={t.brand}>
          <Logo size={64} label="" />
          <span className="hidden whitespace-nowrap font-display text-lg leading-tight sm:block xl:hidden 2xl:block">{t.brand}</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.filter((i) => !["/about", "/archive", "/help-feedback"].includes(i.href)).map((i) => {
            const active = pathname === i.href;
            return (
              <Link key={i.href} href={i.href} aria-current={active ? "page" : undefined}
                className={cn("relative whitespace-nowrap rounded-md px-2 py-1.5 text-sm transition-all after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-emerald after:transition-transform hover:text-emerald-glow hover:after:scale-x-100", active ? "text-emerald [text-shadow:0_0_12px_#02b905] after:scale-x-100" : "text-white/80")}>
                {t.nav[i.key]}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link href="/search" aria-label="Search" className="rounded p-2 hover:bg-white/10"><Search size={20} /></Link>
          {user && <Notifications userId={user.id} />}
          {user && <Link href="/profile" aria-label="Profile" className="rounded p-2 hover:bg-white/10"><User size={20} /></Link>}
          <div className="hidden sm:block"><LanguageSelect /></div>
          {role === "admin" && <Link href="/admin" className="hidden rounded-lg px-3 py-2 text-sm text-white/80 hover:text-gold-light sm:block">{t.nav.admin}</Link>}
          {user ? (
            <button onClick={logout} className="hidden whitespace-nowrap rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-obsidian-950 hover:bg-gold-light sm:block">{t.nav.logout}</button>
          ) : (
            <Link href="/login" className="hidden whitespace-nowrap rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-obsidian-950 hover:bg-gold-light sm:block">{t.nav.login}</Link>
          )}
          <button type="button" className="shrink-0 rounded p-2 hover:bg-white/10" aria-label={t.nav.menu} aria-haspopup="dialog" aria-expanded={open} aria-controls="side-menu" onClick={() => setOpen(true)}><Menu size={24} /></button>
        </div>
      </div>
      <MobileNav open={open} onClose={() => setOpen(false)} onLogout={logout} role={role} loggedIn={!!user} />
    </header>
  );
}
