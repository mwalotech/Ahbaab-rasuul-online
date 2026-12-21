"use client";
import { useMemo, useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { catLabel, matchesQuery } from "@/lib/utils";
import { Input } from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";

export default function ArchivePage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("newest");

  const cats = useMemo(() => Array.from(new Set(state.archive.map((a) => a.category))), [state.archive]);
  const items = useMemo(() => {
    const f = state.archive.filter((a) => (cat === "all" || a.category === cat) && (type === "all" || a.type === type) && matchesQuery(q, a.title, a.description));
    return [...f].sort((a, b) => sort === "title" ? a.title.localeCompare(b.title) : sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  }, [state.archive, q, cat, type, sort]);

  return (
    <div>
      <h1 className="page-title">{t.archive.title}</h1>
      <div className="my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input label={t.common.search} type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        <Select label={t.common.category} value={cat} onChange={(e) => setCat(e.target.value)} options={[{ value: "all", label: t.common.all }, ...cats.map((c) => ({ value: c, label: catLabel(t.categories, c) }))]} />
        <Select label={t.archive.type} value={type} onChange={(e) => setType(e.target.value)} options={[{ value: "all", label: t.common.all }, { value: "video", label: t.archive.video }, { value: "audio", label: t.archive.audio }, { value: "document", label: t.archive.document }]} />
        <Select label={t.common.sortBy} value={sort} onChange={(e) => setSort(e.target.value)} options={[{ value: "newest", label: t.common.sortNewest }, { value: "oldest", label: t.common.sortOldest }, { value: "title", label: t.common.sortTitle }]} />
      </div>
      {items.length === 0 ? <EmptyState message={t.common.noResults} /> : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <li key={a.id}><Card className="h-full">
              <p className="text-xs text-ink-faint">{a.date}</p>
              <h2 className="mt-1 font-display text-lg">{a.title}</h2>
              <p className="mt-1 text-sm text-ink-dim">{catLabel(t.categories, a.category)}, {t.archive[a.type]}</p>
              {a.isSample && <p className="mt-2 text-[11px] text-amber-300/90">{t.common.sample}</p>}
            </Card></li>
          ))}
        </ul>
      )}
    </div>
  );
}
