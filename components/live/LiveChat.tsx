"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import type { LiveComment } from "@/types";
import { useLanguage } from "@/hooks/useLanguage";
import Button from "@/components/ui/Button";

export default function LiveChat({ comments, disabled, onSend }: { comments: LiveComment[]; disabled: boolean; onSend: (text: string) => void }) {
  const { t } = useLanguage();
  const [text, setText] = useState("");
  return (
    <section aria-label={t.live.chat} className="glass flex h-80 flex-col rounded-xl lg:h-full lg:min-h-80">
      <h2 className="border-b border-white/10 px-4 py-2 font-display">{t.live.chat}</h2>
      <ul className="flex-1 space-y-2 overflow-y-auto p-3 text-sm" aria-live="polite">
        {comments.map((c) => <li key={c.id}><span className="text-emerald-glow">{c.author}</span> <span className="text-ink-dim">{c.text}</span></li>)}
      </ul>
      <form className="flex gap-2 border-t border-white/10 p-2" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { onSend(text.trim()); setText(""); } }}>
        <label className="sr-only" htmlFor="chat-input">{t.live.chatPlaceholder}</label>
        <input id="chat-input" value={text} onChange={(e) => setText(e.target.value)} disabled={disabled} maxLength={200} placeholder={t.live.chatPlaceholder} className="min-w-0 flex-1 rounded-lg border border-white/15 bg-obsidian-900 px-3 py-2 text-sm disabled:opacity-50" />
        <Button type="submit" disabled={disabled} aria-label={t.common.send}><Send size={16} /></Button>
      </form>
    </section>
  );
}
