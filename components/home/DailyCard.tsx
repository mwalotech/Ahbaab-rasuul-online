"use client";
import { useEffect, useState } from "react";
import ShareButtons from "@/components/share/ShareButtons";
import { AYAT, HADITH, ofTheDay, type Quote } from "@/lib/daily";

export default function DailyCard() {
  const [today, setToday] = useState<{ ayah: Quote; hadith: Quote } | null>(null);
  useEffect(() => setToday({ ayah: ofTheDay(AYAT), hadith: ofTheDay(HADITH) }), []);
  if (!today) return null;
  const { ayah, hadith } = today;
  return (
    <section aria-label="Daily Inspiration" className="glass rounded-3xl border border-emerald/40 p-5 shadow-glow">
      <h2 className="font-display text-xl text-emerald-glow">Daily Inspiration</h2>
      <div className="mt-3 grid gap-5 md:grid-cols-2">
        {([["Ayah of the Day", ayah], ["Hadith of the Day", hadith]] as const).map(([label, q]) => (
          <figure key={label}>
            <figcaption className="text-xs text-ink-dim">{label} · {q.ref}</figcaption>
            <p dir="rtl" lang="ar" className="mt-2 font-arabic text-2xl leading-loose">{q.ar}</p>
            <blockquote className="text-sm text-ink-dim">{q.en}</blockquote>
          </figure>
        ))}
      </div>
      <div className="mt-4"><ShareButtons title="Daily Inspiration" text={`${ayah.ar}\n${ayah.en} (${ayah.ref})\n\n${hadith.ar}\n${hadith.en} (${hadith.ref})`} /></div>
    </section>
  );
}
