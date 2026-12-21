"use client";
import Link from "next/link";
import { Tv, BookOpen, Headphones, Archive, Radio, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useContent } from "@/contexts/ContentContext";
import { catLabel } from "@/lib/utils";

// Light section: white cards overlap the bottom of the dark hero.
export default function FeatureCards() {
  const { t } = useLanguage();
  const { state } = useContent();
  const items = [
    { href: "/ahbaab-tv", icon: Tv, title: t.nav.tv, desc: t.home.tvDesc },
    { href: "/library", icon: BookOpen, title: t.nav.library, desc: t.home.libraryDesc },
    { href: "/audios", icon: Headphones, title: t.nav.audios, desc: t.home.audiosDesc },
    { href: "/archive", icon: Archive, title: t.nav.archive, desc: t.home.archiveDesc },
    { href: "/live-session", icon: Radio, title: t.nav.live, desc: t.home.liveDesc },
  ];
  const latest = [...state.updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="bg-paper pb-20 text-obsidian-900">
      <section className="container-wide relative -mt-24 sm:-mt-28" aria-labelledby="features">
        <h2 id="features" className="sr-only">{t.home.featuresTitle}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ href, icon: Icon, title, desc }) => (
            <li key={href}>
              <Link href={href} className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:ring-gold/60">
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald/10 text-emerald-deep"><Icon size={20} aria-hidden /></span>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1 flex-1 text-sm text-obsidian-700/80">{desc}</p>
                <ArrowUpRight size={18} className="mt-4 text-gold-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {latest.length > 0 && (
        <section className="container-wide mt-16" aria-labelledby="latest">
          <div className="mb-5 flex items-end justify-between gap-3">
            <h2 id="latest" className="font-display text-2xl font-semibold sm:text-3xl">{t.home.latestUpdates}</h2>
            <Link href="/updates" className="text-sm font-medium text-gold-deep hover:underline">{t.home.viewAll}</Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {latest.map((u) => (
              <li key={u.id} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
                <p className="text-xs text-obsidian-700/60">{u.date}, {catLabel(t.categories, u.category)}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{u.title}</h3>
                <p className="mt-1 text-sm text-obsidian-700/80">{u.excerpt}</p>
                {u.isSample && <p className="mt-2 text-[11px] text-gold-deep">{t.common.sample}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
