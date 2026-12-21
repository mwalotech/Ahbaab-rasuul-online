"use client";
import { useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { catLabel } from "@/lib/utils";
import type { UpdateItem } from "@/types";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";

export default function UpdatesPage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const [sel, setSel] = useState<UpdateItem | null>(null);
  const sorted = [...state.updates].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((u) => u.featured);
  const rest = sorted.filter((u) => u.id !== featured?.id);
  return (
    <div>
      <h1 className="page-title">{t.updates.title}</h1>
      {sorted.length === 0 ? <EmptyState message={t.updates.empty} /> : (
        <>
          {featured && (
            <button onClick={() => setSel(featured)} className="glass my-6 block w-full rounded-2xl p-6 text-start hover:border-emerald/50">
              <p className="text-sm text-emerald-glow">{t.updates.featured}</p>
              <h2 className="font-display text-2xl">{featured.title}</h2>
              <p className="mt-1 text-xs text-ink-faint">{featured.date}, {catLabel(t.categories, featured.category)}</p>
              <p className="mt-2 text-sm text-ink-dim">{featured.excerpt}</p>
              {featured.isSample && <p className="mt-2 text-[11px] text-amber-300/90">{t.common.sample}</p>}
            </button>
          )}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((u) => (
              <li key={u.id}><button onClick={() => setSel(u)} className="block h-full w-full text-start"><Card className="h-full hover:border-emerald/50">
                <p className="text-xs text-ink-faint">{u.date}, {catLabel(t.categories, u.category)}</p>
                <h3 className="mt-1 font-display text-lg">{u.title}</h3>
                <p className="mt-1 text-sm text-ink-dim">{u.excerpt}</p>
                {u.isSample && <p className="mt-2 text-[11px] text-amber-300/90">{t.common.sample}</p>}
              </Card></button></li>
            ))}
          </ul>
        </>
      )}
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.title ?? t.updates.details}>
        {sel && <><p className="text-xs text-ink-faint">{sel.date}</p><p className="mt-2 text-ink-dim">{sel.body}</p>{sel.isSample && <p className="mt-3 text-xs text-amber-300/90">{t.common.sample}</p>}</>}
      </Modal>
    </div>
  );
}
