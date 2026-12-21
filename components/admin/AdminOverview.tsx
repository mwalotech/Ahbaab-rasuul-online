"use client";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import Card from "@/components/ui/Card";
import type { ContentKind } from "@/types";

const KINDS: ContentKind[] = ["videos", "library", "audioTracks", "archive", "updates", "faqs"];

export default function AdminOverview() {
  const { state } = useContent();
  const { t } = useLanguage();
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {KINDS.map((k) => (
        <Card key={k}><p className="text-sm text-ink-dim">{t.admin[k]}</p><p className="mt-1 font-display text-3xl">{state[k].length}</p><p className="text-xs text-ink-faint">{t.admin.items}</p></Card>
      ))}
    </div>
  );
}
