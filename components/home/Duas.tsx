"use client";
import ShareButtons from "@/components/share/ShareButtons";
import FavButton from "@/components/user/FavButton";
import { DUAS } from "@/lib/daily";

export default function Duas() {
  return (
    <section aria-label="Duas">
      <h2 className="mb-3 font-display text-2xl">Duas</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {DUAS.map((d) => (
          <figure key={d.ref} className="glass flex flex-col gap-2 rounded-2xl border border-white/10 p-4">
            <p dir="rtl" lang="ar" className="font-arabic text-2xl leading-loose">{d.ar}</p>
            <blockquote className="flex-1 text-sm text-ink-dim">{d.en}</blockquote>
            <figcaption className="text-xs text-emerald-glow">{d.ref}</figcaption>
            <FavButton id={`dua:${d.ref}`} title={`Dua: ${d.en}`} href="/#duas" label="♡ Bookmark" />
            <ShareButtons title="Dua" text={`${d.ar}\n${d.en} (${d.ref})`} />
          </figure>
        ))}
      </div>
    </section>
  );
}
