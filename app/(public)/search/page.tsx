"use client";
import Link from "next/link";
import { useState } from "react";
import { useContent } from "@/contexts/ContentContext";

export default function SearchPage() {
  const { state } = useContent();
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const hit = (...f: (string | null | undefined)[]) => f.join(" ").toLowerCase().includes(needle);
  const groups = [
    { name: "Videos", items: state.videos.filter((v) => hit(v.title, v.description, v.category)).map((v) => ({ id: v.id, title: v.title, href: `/ahbaab-tv?v=${v.id}` })) },
    { name: "Books", items: state.library.filter((b) => hit(b.title, b.author, b.description)).map((b) => ({ id: b.id, title: b.title, href: `/library?b=${b.id}` })) },
    { name: "Audios", items: state.audioTracks.filter((a) => hit(a.title, a.series)).map((a) => ({ id: a.id, title: `${a.series}: ${a.title}`, href: `/audios/${encodeURIComponent(a.series)}` })) },
    { name: "News", items: state.updates.filter((u) => hit(u.title, u.excerpt, u.body)).map((u) => ({ id: u.id, title: u.title, href: "/updates" })) },
  ].filter((g) => g.items.length);
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title mb-4">Search</h1>
      <input type="search" autoFocus aria-label="Search videos, books, audios and news" placeholder="Search videos, books, audios, news..." value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-3" />
      {needle && !groups.length && <p className="mt-6 text-ink-dim">Hakuna matokeo.</p>}
      {needle && groups.map((g) => (
        <section key={g.name} className="mt-6"><h2 className="mb-2 font-display text-xl text-emerald-glow">{g.name} ({g.items.length})</h2>
          <ul className="space-y-2">{g.items.map((i) => <li key={i.id}><Link href={i.href} className="glass block rounded-xl border border-white/10 p-3 text-sm hover:border-emerald">{i.title}</Link></li>)}</ul>
        </section>
      ))}
    </div>
  );
}
