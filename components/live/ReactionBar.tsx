"use client";
import { useState } from "react";
import { Heart, ThumbsUp, Sparkles } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export default function ReactionBar({ disabled }: { disabled: boolean }) {
  const { t } = useLanguage();
  const [counts, setCounts] = useState({ heart: 0, like: 0, spark: 0 });
  const items = [{ k: "heart", Icon: Heart }, { k: "like", Icon: ThumbsUp }, { k: "spark", Icon: Sparkles }] as const;
  return (
    <div role="group" aria-label={t.live.reactions} className="mt-3 flex gap-2">
      {items.map(({ k, Icon }) => (
        <button key={k} disabled={disabled} onClick={() => setCounts((c) => ({ ...c, [k]: c[k] + 1 }))} className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-40">
          <Icon size={16} aria-hidden /><span className="tabular-nums">{counts[k]}</span><span className="sr-only">{k}</span>
        </button>
      ))}
    </div>
  );
}
