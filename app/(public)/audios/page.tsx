"use client";
import { useMemo } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import AudioCard from "@/components/media/AudioCard";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";

export default function AudiosPage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const p = useAudioPlayer();
  const groups = useMemo(() => {
    const m = new Map<string, typeof state.audioTracks>();
    state.audioTracks.forEach((tr) => m.set(tr.series, [...(m.get(tr.series) ?? []), tr]));
    return Array.from(m.entries());
  }, [state]);
  return (
    <div>
      <h1 className="page-title">{t.audios.title}</h1>
      {groups.length === 0 && <div className="mt-6"><EmptyState message={t.admin.empty} /></div>}
      {groups.map(([series, tracks]) => (
        <section key={series} className="mt-8" aria-label={series}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl">{series}</h2>
            <Button variant="ghost" onClick={() => p.playTrack(tracks[0], tracks)}>{t.audios.playAll}</Button>
          </div>
          <ul className="space-y-2">{tracks.map((tr) => <AudioCard key={tr.id} track={tr} queue={tracks} />)}</ul>
        </section>
      ))}
    </div>
  );
}
