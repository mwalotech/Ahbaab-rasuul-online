"use client";
import { useLanguage } from "@/hooks/useLanguage";

// Only same-origin or https URLs are embedded. No PDF = clear placeholder.
export default function PdfViewer({ url }: { url: string | null }) {
  const { t } = useLanguage();
  const safe = url && (url.startsWith("/") || url.startsWith("https://"));
  if (!safe) return <p className="rounded-xl border border-white/10 p-6 text-center text-sm text-ink-dim">{t.library.noPdf}</p>;
  return <iframe src={url} title={t.library.readerTitle} className="h-[60vh] w-full rounded-xl border border-white/10 bg-white" sandbox="allow-same-origin" />;
}
