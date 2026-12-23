"use client";
import { useEffect, useRef, useState } from "react";
import type { LibraryResource } from "@/types";
import LockOverlay from "@/components/auth/LockOverlay";
import { useLock } from "@/contexts/LockContext";

type Page = { getViewport: (o: { scale: number }) => { width: number; height: number }; render: (o: object) => { promise: Promise<void> } };
type PdfJs = { GlobalWorkerOptions: { workerSrc: string }; getDocument: (o: object) => { promise: Promise<{ numPages: number; getPage: (n: number) => Promise<Page> }> } };
const CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174";

function loadPdfJs() {
  const w = window as unknown as { pdfjsLib?: PdfJs };
  if (w.pdfjsLib) return Promise.resolve(w.pdfjsLib);
  return new Promise<PdfJs>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `${CDN}/pdf.min.js`;
    s.onload = () => { w.pdfjsLib!.GlobalWorkerOptions.workerSrc = `${CDN}/pdf.worker.min.js`; resolve(w.pdfjsLib!); };
    s.onerror = () => reject(new Error("pdfjs"));
    document.head.appendChild(s);
  });
}

// Splits a text book into "pages" of about 900 characters, breaking between words.
export function paginate(text: string, size = 900) {
  const pages: string[] = [];
  let page = "";
  for (const word of text.split(/(?<=\s)/)) {
    if (page && page.length + word.length > size) { pages.push(page); page = ""; }
    page += word;
  }
  if (page) pages.push(page);
  return pages;
}

export default function GuestReader({ resource }: { resource: LibraryResource }) {
  return resource.format === "PDF" ? <PdfPreview url={resource.pdfUrl} /> : <TextPreview body={resource.body ?? ""} />;
}

function Locked({ sample }: { sample?: string }) {
  const { guard } = useLock();
  const ref = useRef<HTMLDivElement>(null);
  // Reaching page 3 counts as hitting the lock.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { guard("read"); o.disconnect(); } }, { threshold: 0.8 });
    o.observe(el);
    return () => o.disconnect();
  }, [guard]);
  return (
    <div ref={ref} className="relative min-h-64 overflow-hidden rounded-xl">
      <p aria-hidden dir="auto" className="select-none whitespace-pre-line p-6 font-arabic text-ink-dim blur-sm">{sample ?? "ــــــ ـــــ ــــــــ ــــ ـــــــــ ــــ ـــــ ــــــــ ــــ ".repeat(8)}</p>
      <LockOverlay text="Register FREE to read the whole book" />
    </div>
  );
}

function TextPreview({ body }: { body: string }) {
  const pages = paginate(body);
  return (
    <div className="max-h-[60vh] space-y-3 overflow-y-auto">
      {pages.slice(0, 2).map((p, i) => <p key={i} lang="ar" dir="auto" className="whitespace-pre-line rounded-xl border border-white/10 p-6 font-arabic text-ink-dim">{p}</p>)}
      {pages.length > 2 && <Locked sample={pages[2].slice(0, 250)} />}
    </div>
  );
}

function PdfPreview({ url }: { url: string | null }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "more" | "all" | "error">("loading");
  useEffect(() => {
    if (!url) return setState("error");
    let on = true;
    (async () => {
      const lib = await loadPdfJs();
      const doc = await lib.getDocument({ url, isEvalSupported: false }).promise;
      for (let n = 1; n <= Math.min(2, doc.numPages); n++) {
        const page = await doc.getPage(n);
        const viewport = page.getViewport({ scale: 1.5 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width; canvas.height = viewport.height; canvas.className = "mb-3 w-full rounded-lg bg-white";
        await page.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
        if (!on) return;
        host.current?.appendChild(canvas);
      }
      if (on) setState(doc.numPages > 2 ? "more" : "all");
    })().catch(() => on && setState("error"));
    return () => { on = false; host.current?.replaceChildren(); };
  }, [url]);
  return (
    <div className="max-h-[60vh] overflow-y-auto">
      {state === "loading" && <p className="p-4 text-sm text-ink-dim">Inapakia kurasa mbili za mwanzo...</p>}
      <div ref={host} />
      {(state === "more" || state === "error") && <Locked />}
    </div>
  );
}
