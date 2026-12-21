"use client";
import { useState } from "react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import type { LibraryResource, LibrarySection } from "@/types";
import LibraryCard from "@/components/library/LibraryCard";
import BookReaderModal from "@/components/library/BookReaderModal";
import EmptyState from "@/components/ui/EmptyState";

const SECTIONS: LibrarySection[] = ["quran", "burda", "dua"];

export default function LibraryPage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const [open, setOpen] = useState<LibraryResource | null>(null);
  return (
    <div>
      <h1 className="page-title">{t.library.title}</h1>
      {SECTIONS.map((s) => {
        const items = state.library.filter((r) => r.section === s);
        return (
          <section key={s} className="mt-8" aria-label={t.library[s]}>
            <h2 className="mb-3 font-display text-xl">{t.library[s]}</h2>
            {items.length === 0 ? <EmptyState message={t.admin.empty} /> : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((r) => <LibraryCard key={r.id} resource={r} onOpen={setOpen} />)}</div>
            )}
          </section>
        );
      })}
      <BookReaderModal resource={open} onClose={() => setOpen(null)} />
    </div>
  );
}
