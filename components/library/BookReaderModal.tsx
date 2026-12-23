"use client";
import { useState } from "react";
import type { LibraryResource } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import Modal from "@/components/ui/Modal";
import PdfViewer from "./PdfViewer";

import FavButton from "@/components/user/FavButton";
import ShareButtons from "@/components/share/ShareButtons";
import { useAuth } from "@/contexts/AuthContext";
import { saveHistory } from "@/lib/userData";
import { useEffect } from "react";
import GuestReader from "./GuestReader";

const pageHash = (id: string) => { try { const n = localStorage.getItem(`page:${id}`); return n ? `#page=${n}` : ""; } catch { return ""; } };

function PageMark({ id }: { id: string }) {
  const [n, setN] = useState(() => pageHash(id).replace("#page=", ""));
  return <label className="text-xs text-ink-dim">Nimeishia ukurasa <input type="number" min={1} value={n} onChange={(e) => { setN(e.target.value); try { localStorage.setItem(`page:${id}`, e.target.value); } catch {} }} className="w-16 rounded border border-white/15 bg-obsidian-900 px-2 py-1" /></label>;
}

export default function BookReaderModal({ resource, onClose }: { resource: LibraryResource | null; onClose: () => void }) {
  const { t } = useLanguage();
  const { user, isGuest, loading } = useAuth();
  useEffect(() => {
    if (user && resource) saveHistory(user.id, { id: resource.id, kind: "book", title: resource.title, href: `/library?b=${resource.id}`, pos: 0, duration: 0 });
  }, [user?.id, resource?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Modal open={!!resource} onClose={onClose} title={resource?.title ?? t.library.readerTitle}>
      {resource && <div className="mb-2 flex items-center gap-3"><FavButton key={resource.id} id={resource.id} title={resource.title} href={`/library?b=${resource.id}`} />{user && resource.format === "PDF" && <PageMark key={`p${resource.id}`} id={resource.id} />}</div>}
      {resource && !loading && isGuest && <GuestReader key={resource.id} resource={resource} />}
      {resource && !loading && !isGuest && (resource.format === "PDF"
        ? <PdfViewer url={resource.pdfUrl && resource.pdfUrl + pageHash(resource.id)} />
        : <p lang="ar" dir="auto" className="max-h-[60vh] overflow-y-auto whitespace-pre-line rounded-xl border border-white/10 p-6 font-arabic text-ink-dim">{resource.body}</p>)}
      {resource && <div className="mt-3"><ShareButtons title={resource.title} path={`/library?b=${resource.id}`} /></div>}
    </Modal>
  );
}
