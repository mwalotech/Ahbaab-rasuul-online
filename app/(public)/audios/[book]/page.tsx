"use client";
import Link from "next/link";
import { Fragment } from "react";
import { useParams } from "next/navigation";
import { useContent } from "@/contexts/ContentContext";
import AudioCard from "@/components/media/AudioCard";

export default function BookAudios() {
  const book = decodeURIComponent(String(useParams().book));
  const { state } = useContent();
  const tracks = state.audioTracks.filter((a) => a.series === book).sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
  return (
    <div>
      <Link href="/audios" className="text-sm text-emerald-glow">← Vitabu vyote</Link>
      <h1 className="page-title mb-6">{book}</h1>
      {!tracks.length && <p className="text-ink-dim">Audio bado hazijawekwa.</p>}
      <ul className="space-y-2">{tracks.map((a) => <Fragment key={a.id}><AudioCard track={a} queue={tracks} />{a.src && <li><a href={`${a.src}?download=`} className="text-xs text-emerald-glow">Pakua</a></li>}</Fragment>)}</ul>
    </div>
  );
}
