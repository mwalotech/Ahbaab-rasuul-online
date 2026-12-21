"use client";
import { useState } from "react";
import type { LibraryResource } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import Modal from "@/components/ui/Modal";
import PdfViewer from "./PdfViewer";

import FavButton from "@/components/user/FavButton";

const pageHash = (id: string) => { try { const n = localStorage.getItem(`page:${id}`); return n ? `#page=${n}` : ""; } catch { return ""; } };

function PageMark({ id }: { id: string }) {
  const [n, setN] = useState(() => pageHash(id).replace("#page=", ""));
  return <label className="text-xs text-ink-dim">Nimeishia ukurasa <input type="number" min={1} value={n} onChange={(e) => { setN(e.target.value); try { localStorage.setItem(`page:${id}`, e.target.value); } catch {} }} className="w-16 rounded border border-white/15 bg-obsidian-900 px-2 py-1" /></label>;
}

export default function BookReaderModal({ resource, onClose }: { resource: LibraryResource | null; onClose: () => void }) {
  const { t } = useLanguage();
  return (
    <Modal open={!!resource} onClose={onClose} title={resource?.title ?? t.library.readerTitle}>
      {resource && <div className="mb-2 flex items-center gap-3"><FavButton key={resource.id} id={resource.id} title={resource.title} href="/library" />{resource.format === "PDF" && <PageMark key={`p${resource.id}`} id={resource.id} />}</div>}
      {resource && (resource.format === "PDF"
        ? <PdfViewer url={resource.pdfUrl && resource.pdfUrl + pageHash(resource.id)} />
        : <p lang="ar" dir="auto" className="max-h-[60vh] overflow-y-auto whitespace-pre-line rounded-xl border border-white/10 p-6 font-arabic text-ink-dim">{resource.body}</p>)}
    </Modal>
  );
}
