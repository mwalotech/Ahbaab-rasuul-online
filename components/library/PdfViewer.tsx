"use client";
import { useLanguage } from "@/hooks/useLanguage";

// Only same-origin or https URLs are embedded. No PDF = clear placeholder.
export default function PdfViewer({ url }: { url: string | null }) {
  const { t } = useLanguage();
  const safe = url && (url.startsWith("/") || url.startsWith("https://"));
  if (!safe) return <p className="rounded-xl border border-white/10 p-6 text-center text-sm text-ink-dim">{t.library.noPdf}</p>;
  // Browsers refuse to show their PDF viewer inside a sandboxed frame.
  const isPdf = /\.pdf($|[?#])/i.test(url);
  return <><a href={url} target="_blank" rel="noreferrer" className="mb-2 inline-block text-sm text-gold">Fungua au pakua PDF</a><iframe src={url} title={t.library.readerTitle} className="h-[60vh] w-full rounded-xl border border-white/10 bg-white" sandbox={isPdf ? undefined : "allow-same-origin"} /></>;
}
