"use client";
import type { LibraryResource } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import Modal from "@/components/ui/Modal";
import PdfViewer from "./PdfViewer";

export default function BookReaderModal({ resource, onClose }: { resource: LibraryResource | null; onClose: () => void }) {
  const { t } = useLanguage();
  return (
    <Modal open={!!resource} onClose={onClose} title={resource?.title ?? t.library.readerTitle}>
      {resource && (resource.format === "PDF"
        ? <PdfViewer url={resource.pdfUrl} />
        : <p lang="ar" dir="auto" className="rounded-xl border border-white/10 p-6 font-arabic text-ink-dim">{t.library.textPlaceholder}</p>)}
    </Modal>
  );
}
