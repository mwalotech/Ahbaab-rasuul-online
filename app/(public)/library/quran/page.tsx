"use client";
import { useEffect, useState } from "react";

type Surah = { number: number; name: string; englishName: string; numberOfAyahs: number };
type Ayah = { numberInSurah: number; text: string };
const API = "https://api.alquran.cloud/v1/surah";

export default function QuranPage() {
  const [list, setList] = useState<Surah[]>([]);
  const [n, setN] = useState(0);
  const [lang, setLang] = useState("sw.barwani");
  const [verses, setVerses] = useState<{ ar: Ayah[]; tr: Ayah[] } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { fetch(API).then((r) => r.json()).then((d) => setList(d.data)).catch(() => setError("Imeshindikana kupakia. Angalia internet.")); }, []);
  useEffect(() => {
    if (!n) return;
    let on = true;
    setVerses(null);
    setError("");
    fetch(`${API}/${n}/editions/quran-uthmani,${lang}`).then((r) => r.json())
      .then((d) => on && setVerses({ ar: d.data[0].ayahs, tr: d.data[1].ayahs }))
      .catch(() => on && setError("Imeshindikana kupakia Surah."));
    return () => { on = false; };
  }, [n, lang]);
  return (
    <div>
      <h1 className="page-title mb-4">Qur’an</h1>
      <div className="mb-4 flex flex-wrap gap-2">
        <select aria-label="Surah" value={n} onChange={(e) => setN(Number(e.target.value))} className="rounded-lg bg-obsidian-800 p-2"><option value={0}>Chagua Surah</option>{list.map((s) => <option key={s.number} value={s.number}>{s.number}. {s.englishName}</option>)}</select>
        <select aria-label="Tafsiri" value={lang} onChange={(e) => setLang(e.target.value)} className="rounded-lg bg-obsidian-800 p-2"><option value="sw.barwani">Kiswahili (Al-Barwani)</option><option value="en.sahih">English (Saheeh)</option></select>
      </div>
      <p role="alert" className="text-red-300">{error}</p>
      {!n && <div className="grid gap-2 sm:grid-cols-3">{list.map((s) => <button key={s.number} onClick={() => setN(s.number)} className="glass flex justify-between rounded-xl border border-white/10 p-3 text-start text-sm"><span>{s.number}. {s.englishName}</span><span className="font-arabic">{s.name}</span></button>)}</div>}
      {n > 0 && !verses && !error && <p>Inapakia...</p>}
      {n > 0 && verses?.ar.map((a, i) => (
        <div key={a.numberInSurah} className="border-b border-white/10 py-4">
          <p dir="rtl" lang="ar" className="font-arabic text-3xl leading-loose">{a.text}</p>
          <p className="mt-2 text-sm text-ink-dim">{a.numberInSurah}. {verses.tr[i]?.text}</p>
        </div>
      ))}
    </div>
  );
}
