"use client";
import Link from "next/link";
import { Fragment } from "react";
import { useParams } from "next/navigation";
import { useContent } from "@/contexts/ContentContext";
import DownloadLink from "@/components/auth/DownloadLink";
import { useAuth } from "@/contexts/AuthContext";
import AudioCard from "@/components/media/AudioCard";

export default function BookAudios() {
  const book = decodeURIComponent(String(useParams().book));
  const { state } = useContent();
  const { isGuest } = useAuth();
  const tracks = state.audioTracks.filter((a) => a.series === book).sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
  return (
    <div>
      <Link href="/audios" className="text-sm text-emerald-glow">← Vitabu vyote</Link>
      <h1 className="page-title mb-6">{book}</h1>
      {isGuest && tracks.length > 0 && <p className="mb-3 text-sm text-ink-dim">Guest: sikiliza sekunde 30 za Audio ya kwanza. 🔒 Jisajili bure kusikiliza zote.</p>}
      {!tracks.length && <p className="text-ink-dim">Audio bado hazijawekwa.</p>}
      <ul className="space-y-2">{tracks.map((a) => <Fragment key={a.id}><AudioCard track={a} queue={tracks} />{a.src && <li><DownloadLink url={a.src} title={a.title} label="Pakua" className="text-xs text-emerald-glow" /></li>}</Fragment>)}</ul>
    </div>
  );
}
