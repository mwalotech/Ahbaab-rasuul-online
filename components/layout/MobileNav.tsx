"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/hooks/useLanguage";
import InstallApp from "@/components/InstallApp";
import Drawer from "@/components/ui/Drawer";
import { NAV_ITEMS, LanguageSelect } from "./Navbar";
import { cn } from "@/lib/utils";
import type { Role } from "@/types";

export default function MobileNav({ open, onClose, onLogout, role, loggedIn }: { loggedIn: boolean; open: boolean; onClose: () => void; onLogout: () => void; role: Role | null }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  return (
    <Drawer id="side-menu" open={open} onClose={onClose} title={t.nav.menu}>
      <nav aria-label={t.nav.menu} className="flex flex-col gap-1">
        {NAV_ITEMS.map((i) => (
          <Link key={i.href} href={i.href} onClick={onClose} aria-current={pathname === i.href ? "page" : undefined}
            className={cn("rounded-lg px-3 py-2.5 text-base", pathname === i.href ? "bg-gold/10 text-gold" : "text-ink-dim hover:bg-white/5")}>
            {t.nav[i.key]}
          </Link>
        ))}
        <Link href="/search" onClick={onClose} className="rounded-lg px-3 py-2.5 text-ink-dim hover:bg-white/5">Search</Link>
        {loggedIn && <Link href="/profile" onClick={onClose} className="rounded-lg px-3 py-2.5 text-ink-dim hover:bg-white/5">Profile / My List</Link>}
        <Link href="/faq" onClick={onClose} className="rounded-lg px-3 py-2.5 text-ink-dim hover:bg-white/5">FAQ</Link>
        {role === "admin" && <Link href="/admin" onClick={onClose} className="rounded-lg px-3 py-2.5 text-ink-dim hover:bg-white/5">{t.nav.admin}</Link>}
        {!loggedIn && <Link href="/register" onClick={onClose} className="btn-primary mb-2">Join Free</Link>}
        {loggedIn ? (
          <button onClick={() => { onClose(); onLogout(); }} className="rounded-lg px-3 py-2.5 text-start text-ink-dim hover:bg-white/5">{t.nav.logout}</button>
        ) : (
          <Link href="/login" onClick={onClose} className="rounded-lg bg-gold px-3 py-2.5 text-center font-semibold text-obsidian-950">{t.nav.login}</Link>
        )}
      </nav>
      <div className="mt-4"><InstallApp className="btn-primary w-full" /></div>
      <div className="mt-6"><LanguageSelect /></div>
    </Drawer>
  );
}
