"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { getBrowserClient } from "@/lib/supabase/browser";
import { signOut } from "@/lib/services/authService";
import { useFavorites } from "@/lib/useFavorites";
import { streakOf, useStored, type Download, type HistoryItem } from "@/lib/userData";
import { BOOKS, INTERESTS } from "@/lib/interests";

const Box = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="glass rounded-2xl border border-white/10 p-5"><h2 className="mb-3 font-display text-xl">{title}</h2>{children}</section>
);

export default function ProfilePage() {
  const { user, loading, saveProfile } = useAuth();
  const { items, remove } = useFavorites();
  const history = useStored<HistoryItem[]>(user ? `history:${user.id}` : null, []);
  const downloads = useStored<Download[]>(user ? `downloads:${user.id}` : null, []);
  const days = useStored<string[]>(user ? `days:${user.id}` : null, []);
  const [comments, setComments] = useState<{ id: string; body: string; created_at: string }[]>([]);
  useEffect(() => {
    if (!user) return;
    void getBrowserClient().from("live_chat").select("id,body,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(30)
      .then((r: { data: unknown }) => setComments((r.data ?? []) as typeof comments));
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <p className="text-ink-dim">Inapakia...</p>;
  if (!user) return (
    <div className="mx-auto max-w-md text-center">
      <h1 className="page-title mb-3">Profile</h1>
      <p className="mb-4 text-ink-dim">Jisajili bure kupata My List, History na zaidi.</p>
      <Link href="/register" className="btn-primary">Join Free</Link> <Link href="/login?next=/profile" className="btn-ghost">Ingia</Link>
    </div>
  );
  const streak = streakOf(days);
  const toggle = (key: "interests" | "books", value: string) => {
    const next = user[key].includes(value) ? user[key].filter((x) => x !== value) : [...user[key], value];
    void saveProfile(key === "interests" ? { interests: next } : { books: next });
  };
  const none = <p className="text-sm text-ink-dim">Hakuna bado.</p>;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald font-display text-2xl text-obsidian-950">{user.name.charAt(0).toUpperCase()}</span>
        <div className="min-w-0 flex-1"><h1 className="page-title">{user.name}</h1><p className="truncate text-sm text-ink-dim">{user.email}</p></div>
        {streak > 0 && <p className="flex items-center gap-2 rounded-full border border-emerald px-4 py-2 text-sm"><Flame className="text-amber-400" />You learned {streak} {streak === 1 ? "day" : "days"} in a row</p>}
        <button className="btn-ghost" onClick={() => void signOut()}>Logout</button>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Box title="My List">{!items.length ? none : <ul className="space-y-2 text-sm">{items.map((f) => <li key={f.item_id} className="flex justify-between gap-3"><Link href={f.href}>{f.title}</Link><button className="text-red-300" onClick={() => void remove(f.item_id)}>Ondoa</button></li>)}</ul>}</Box>
        <Box title="My History">{!history.length ? none : <ul className="space-y-2 text-sm">{history.map((h) => <li key={h.id}><Link href={h.href}>{h.title}</Link> <span className="text-ink-dim">· {h.kind}</span></li>)}</ul>}</Box>
        <Box title="My Downloads">{!downloads.length ? none : <ul className="space-y-2 text-sm">{downloads.map((d) => <li key={d.url}><a href={d.url} target="_blank" rel="noreferrer">{d.title}</a></li>)}</ul>}</Box>
        <Box title="My Comments">{!comments.length ? none : <ul className="space-y-2 text-sm">{comments.map((c) => <li key={c.id}>{c.body} <span className="text-ink-dim">· {new Date(c.created_at).toLocaleDateString()}</span></li>)}</ul>}</Box>
      </div>
      <Box title="My Interests">
        {([["interests", INTERESTS], ["books", BOOKS]] as const).map(([key, options]) => (
          <div key={key} className="mb-3 flex flex-wrap gap-2">{options.map((o) => <button key={o} aria-pressed={user[key].includes(o)} onClick={() => toggle(key, o)} className={`rounded-full border border-emerald/40 px-3 py-1.5 text-sm ${user[key].includes(o) ? "bg-emerald text-obsidian-950" : ""}`}>{o}</button>)}</div>
        ))}
      </Box>
    </div>
  );
}
