"use client";
import { useEffect, useMemo, useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { catLabel, matchesQuery } from "@/lib/utils";
import type { VideoItem } from "@/types";
import FavButton from "@/components/user/FavButton";
import { Row, Trailer } from "@/components/tv/Netflix";
import VideoStage from "@/components/tv/VideoStage";
import ShareButtons from "@/components/share/ShareButtons";
import { Input } from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";

export default function AhbaabTvPage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState<VideoItem | null>(null);

  const [info, setInfo] = useState(false);
  // Open a shared link such as /ahbaab-tv?v=123
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("v");
    const v = state.videos.find((x) => x.id === id);
    if (v) setSelected(v);
  }, [state.videos]);
  const categories = useMemo(() => Array.from(new Set(state.videos.map((v) => v.category))), [state.videos]);
  const filtered = state.videos.filter((v) => (cat === "all" || v.category === cat) && matchesQuery(q, v.title, v.description));
  const featured = state.videos.find((v) => v.featured) ?? state.videos[0];
  const rows = categories.map((c) => ({ c, items: filtered.filter((v) => v.category === c) })).filter((r) => r.items.length);

  return (
    <div>
      <h1 className="page-title">{t.tv.title}</h1>
      {featured && !selected && !info && <Trailer video={featured} onPlay={() => setSelected(featured)} onInfo={() => setInfo(true)} />}
      <Modal open={info} onClose={() => setInfo(false)} title={featured?.title ?? ""}><p className="text-sm text-ink-dim">{featured?.description}</p></Modal>
      <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto]">
        <Input label={t.common.search} type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        <div role="group" aria-label={t.tv.categories} className="flex flex-wrap items-end gap-2">
          {["all", ...categories].map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-3 py-1.5 text-sm ${cat === c ? "border-emerald bg-emerald/15 text-emerald-glow" : "border-white/15 text-ink-dim hover:text-ink"}`}>
              {c === "all" ? t.common.all : catLabel(t.categories, c)}
            </button>
          ))}
        </div>
      </div>
      {rows.length === 0 ? <EmptyState message={t.common.noResults} /> : rows.map(({ c, items }) => (
        <section key={c} className="mb-8" aria-label={catLabel(t.categories, c)}>
          <h2 className="mb-3 font-display text-xl">{catLabel(t.categories, c)}</h2>
          <Row items={items} onSelect={setSelected} badge={(v) => (v.featured ? "TRENDING" : state.videos.slice(-3).includes(v) ? "NEW" : null)} />
        </section>
      ))}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? t.tv.player}>
        {selected && <><VideoStage key={selected.id} video={selected} /><div className="mt-2 flex flex-wrap items-center justify-between gap-2"><FavButton key={"f" + selected.id} id={selected.id} title={selected.title} href={`/ahbaab-tv?v=${selected.id}`} /><ShareButtons title={selected.title} path={`/ahbaab-tv?v=${selected.id}`} /></div><p className="mt-3 text-sm text-ink-dim">{selected.description}</p></>}
      </Modal>
    </div>
  );
}
