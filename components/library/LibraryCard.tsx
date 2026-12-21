"use client";
import { BookOpen } from "lucide-react";
import type { LibraryResource } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function LibraryCard({ resource, onOpen }: { resource: LibraryResource; onOpen: (r: LibraryResource) => void }) {
  const { t } = useLanguage();
  return (
    <Card className="flex h-full flex-col">
      <div className="mb-3 flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br from-obsidian-700 to-obsidian-950" aria-hidden><BookOpen className="text-emerald-glow/70" size={32} /></div>
      <h3 className="font-display text-lg">{resource.title}</h3>
      <p className="mt-1 text-xs text-ink-faint">{t.library.author}: {resource.author ?? t.library.unknownAuthor}</p>
      <p className="mt-2 flex-1 text-sm text-ink-dim">{resource.description}</p>
      <p className="mt-2 text-xs text-ink-dim">{t.library.format}: {resource.format}</p>
      {resource.isSample && <p className="mt-1 text-[11px] text-amber-300/90">{t.common.sample}</p>}
      <Button className="mt-3" onClick={() => onOpen(resource)}>{t.library.open}</Button>
    </Card>
  );
}
