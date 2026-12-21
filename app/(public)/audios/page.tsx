"use client";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";

export default function AudiosPage() {
  const { state } = useContent();
  const books = Array.from(new Set(["Burdah", "Al-Hikam", "Twayibal Asmaa", "Balagha", ...state.audioTracks.map((a) => a.series)]));
  return (
    <div>
      <h1 className="page-title mb-6">Audio</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {books.map((b) => (
          <Link key={b} href={`/audios/${encodeURIComponent(b)}`} className="glass flex aspect-[3/4] flex-col justify-end rounded-2xl border border-emerald/30 bg-gradient-to-br from-emerald-deep/50 to-white/5 p-4 hover:-translate-y-2">
            <BookOpen className="mb-auto text-emerald-glow" size={36} />
            <h2 className="font-display text-xl">{b}</h2>
            <p className="text-xs text-ink-dim">Audio {state.audioTracks.filter((a) => a.series === b).length}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
