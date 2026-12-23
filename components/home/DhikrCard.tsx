"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLock } from "@/contexts/LockContext";
import { read, write } from "@/lib/userData";

const WORDS = ["SubhanAllah", "Alhamdulillah", "Allahu Akbar"];
export default function DhikrCard() {
  const { user } = useAuth();
  const { guard } = useLock();
  const [word, setWord] = useState(0);
  const [counts, setCounts] = useState([0, 0, 0]);
  const [saved, setSaved] = useState(false);
  useEffect(() => { if (user) setCounts(read(`dhikr:${user.id}`, [0, 0, 0])); }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const change = (v: number) => { setCounts((c) => c.map((n, i) => (i === word ? v : n))); setSaved(false); };
  return (
    <section aria-label="Dhikr Counter" className="glass rounded-3xl border border-white/10 p-5 text-center">
      <h2 className="font-display text-xl">Dhikr Counter</h2>
      <div className="mt-2 flex flex-wrap justify-center gap-2">{WORDS.map((w, i) => <button key={w} aria-pressed={i === word} onClick={() => setWord(i)} className={`rounded-full border border-emerald/40 px-3 py-1.5 text-xs ${i === word ? "bg-emerald text-obsidian-950" : ""}`}>{w}</button>)}</div>
      <button onClick={() => change(counts[word] + 1)} aria-label={`${WORDS[word]}: ${counts[word]}`} className="mx-auto my-4 grid h-36 w-36 select-none place-items-center rounded-full border-4 border-emerald text-4xl tabular-nums shadow-glow active:scale-95">{counts[word]}</button>
      <div className="flex justify-center gap-3">
        <button className="btn-ghost" onClick={() => change(0)}>Reset</button>
        <button className="btn-primary" onClick={() => { if (guard("save") || !user) return; write(`dhikr:${user.id}`, counts); setSaved(true); }}>{saved ? "Saved ✓" : "Save count"}</button>
      </div>
    </section>
  );
}
