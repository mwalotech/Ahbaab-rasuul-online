"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";
import type { UpdateItem } from "@/types";
import Modal from "@/components/ui/Modal";

export default function UpdatesPage() {
  const { state } = useContent();
  const [sel, setSel] = useState<UpdateItem | null>(null);
  const [f, setF] = useState("");
  const items = state.updates.filter((u) => u.category.toLowerCase().includes(f)).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div>
      <h1 className="page-title mb-4">News & Events</h1>
      <div className="mb-5 flex gap-2">{[["", "All"], ["news", "News"], ["event", "Events"]].map(([k, v]) => <button key={v} aria-pressed={f === k} onClick={() => setF(k)} className={`rounded-full border border-emerald/40 px-4 py-1.5 text-sm ${f === k ? "bg-emerald text-obsidian-950" : ""}`}>{v}</button>)}</div>
      {!items.length && <p className="text-ink-dim">Hakuna habari bado.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((u) => (
          <motion.button key={u.id} onClick={() => setSel(u)} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8 }} className="glass group overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-start">
            {u.image && <span className="block overflow-hidden"><img src={u.image} alt="" className="aspect-video w-full object-cover duration-500 group-hover:scale-110" /></span>}
            <span className="block p-4"><span className="text-xs text-emerald-glow">{u.date} · {u.category}</span><span className="block font-display text-lg">{u.title}</span><span className="block text-sm text-ink-dim">{u.excerpt}</span></span>
          </motion.button>
        ))}
      </div>
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.title ?? ""}><p className="whitespace-pre-line text-ink-dim">{sel?.body}</p></Modal>
    </div>
  );
}
