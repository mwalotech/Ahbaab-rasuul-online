"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useContent } from "@/contexts/ContentContext";
import type { LibraryResource } from "@/types";
import DownloadLink from "@/components/auth/DownloadLink";
import BookReaderModal from "@/components/library/BookReaderModal";

const CATS = { all: "All Books", quran: "Qur’an", dua: "Duas", seerah: "Seerah", fiqh: "Fiqh", burda: "Burdah", other: "Mengine" };

export default function LibraryPage() {
  const { state } = useContent();
  const [open, setOpen] = useState<LibraryResource | null>(null);
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  useEffect(() => {
    const b = state.library.find((x) => x.id === new URLSearchParams(window.location.search).get("b"));
    if (b) setOpen(b);
  }, [state.library]);
  const books = state.library.filter((b) => (cat === "all" || b.section === cat) && `${b.title} ${b.author}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <h1 className="page-title mb-4">Library</h1>
      <input type="search" aria-label="Tafuta kitabu" placeholder="Tafuta kitabu..." value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5" />
      <div className="my-4 flex flex-wrap gap-2">{Object.entries(CATS).map(([k, v]) => <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)} className={`rounded-full border border-emerald/40 px-4 py-1.5 text-sm ${cat === k ? "bg-emerald text-obsidian-950" : ""}`}>{v}</button>)}</div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {(cat === "all" || cat === "quran") && <Link href="/library/quran" className="glass grid min-h-64 place-items-center rounded-2xl border border-emerald bg-emerald-deep/40 p-4 text-center font-arabic text-4xl hover:-translate-y-2">القرآن<span className="font-sans text-base">Qur’an: Surah zote 114</span></Link>}
        {books.map((b) => (
          <motion.article key={b.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8, rotateY: 8 }} style={{ transformPerspective: 800 }} className="glass rounded-2xl border border-white/10 bg-white/5 p-4">
            {b.cover ? <img src={b.cover} alt="" className="aspect-[3/4] w-full rounded-lg object-cover" /> : <div className="aspect-[3/4] rounded-lg bg-gradient-to-br from-emerald-deep to-obsidian-950" />}
            <h2 className="mt-3 font-display text-lg">{b.title}</h2>
            <p className="text-xs text-ink-dim">{[b.author, b.pages ? `Kurasa ${b.pages}` : "", CATS[b.section]].filter(Boolean).join(" · ")}</p>
            <div className="mt-3 flex gap-3 text-sm"><button onClick={() => setOpen(b)} className="rounded-lg bg-emerald px-3 py-1.5 text-obsidian-950">Read Now</button>{b.pdfUrl && <DownloadLink url={b.pdfUrl} title={b.title} />}</div>
          </motion.article>
        ))}
      </div>
      <BookReaderModal resource={open} onClose={() => setOpen(null)} />
    </div>
  );
}
