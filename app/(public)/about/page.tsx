"use client";
import { useLanguage } from "@/hooks/useLanguage";

export default function AboutPage() {
  const { t } = useLanguage();
  const blocks = [
    [t.about.purpose, t.about.purposeText], [t.about.mission, t.about.missionText],
    [t.about.values, t.about.valuesText], [t.about.community, t.about.communityText],
  ];
  return (
    <article className="mx-auto max-w-2xl">
      <h1 className="page-title">{t.about.title}</h1>
      <p className="mb-8 text-xs text-amber-300/90">{t.common.sample}</p>
      <div className="space-y-8">
        {blocks.map(([h, p]) => (
          <section key={h} className="border-s border-emerald/40 ps-5">
            <h2 className="font-display text-xl">{h}</h2>
            <p className="mt-2 leading-relaxed text-ink-dim">{p}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
