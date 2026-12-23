"use client";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLock } from "@/contexts/LockContext";
import { getBrowserClient } from "@/lib/supabase/browser";

type Msg = { id: string; user_id: string; author: string; body: string };

export default function Chat({ session, moderator }: { session: string; moderator: boolean }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const { guard } = useLock();
  const { isGuest } = useAuth();
  const load = useCallback(async () => {
    const { data } = await getBrowserClient().from("live_chat").select("*").eq("session_id", session).order("created_at", { ascending: false }).limit(50);
    setMsgs(((data ?? []) as Msg[]).reverse());
  }, [session]);
  useEffect(() => { void load(); const i = setInterval(load, 5000); return () => clearInterval(i); }, [load]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (guard("live") || !text.trim()) return;
    const { error } = await getBrowserClient().from("live_chat").insert({ session_id: session, body: text.trim() });
    setNote(error ? "Haikutumwa. Ingia kwanza, au subiri sekunde chache." : "");
    if (!error) { setText(""); await load(); }
  }
  async function remove(id: string) { await getBrowserClient().from("live_chat").delete().eq("id", id); await load(); }
  async function block(target: string) {
    const { error } = await getBrowserClient().rpc("set_chat_block", { target, blocked: true });
    setNote(error ? "Imeshindikana kumzuia." : "Amezuiwa.");
  }

  return (
    <section className="rounded-xl border border-white/10 p-3">
      <ul className="max-h-72 space-y-1 overflow-y-auto text-sm">
        {msgs.map((m) => (
          <li key={m.id} className="break-words"><b>{m.author}:</b> {m.body}
            {moderator && <><button onClick={() => remove(m.id)} className="ms-2 text-xs text-red-300">Futa</button><button onClick={() => block(m.user_id)} className="ms-2 text-xs text-red-300">Zuia</button></>}
          </li>
        ))}
      </ul>
      <form onSubmit={send} className="mt-2 flex gap-2">
        <input aria-label="Ujumbe" maxLength={300} readOnly={isGuest} onFocus={() => guard("live")} placeholder={isGuest ? "🔒 Register FREE to comment" : "Uliza au comment..."} value={text} onChange={(e) => setText(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2 text-sm text-ink" />
        <button className="rounded-lg bg-emerald px-4 text-sm">Tuma</button>
      </form>
      <p role="status" className="text-xs text-amber-200">{note}</p>
    </section>
  );
}
