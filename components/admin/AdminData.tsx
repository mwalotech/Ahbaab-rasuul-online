"use client";
import { useCallback, useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type DataTab = "users" | "messages" | "logs";
type Row = Record<string, string | boolean | null>;
const TABLES: Record<DataTab, string[]> = { users: ["profiles"], messages: ["contact_messages", "feedback"], logs: ["audit_logs"] };

export default function AdminData({ tab }: { tab: DataTab }) {
  const [rows, setRows] = useState<(Row & { table: string })[]>([]);
  const [note, setNote] = useState("Inapakia...");

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) return setNote("Unganisha Supabase kwanza.");
    const results = await Promise.all(TABLES[tab].map(async (table) => {
      const { data, error } = await getBrowserClient().from(table).select("*").order("created_at", { ascending: false }).limit(200);
      return { error, rows: ((data ?? []) as Row[]).map((r) => ({ ...r, table })) };
    }));
    setRows(results.flatMap((r) => r.rows));
    setNote(results.some((r) => r.error) ? "Imeshindikana kupakia. Umeendesha admin_upgrade.sql?" : results.every((r) => !r.rows.length) ? "Hakuna kitu bado." : "");
  }, [tab]);
  useEffect(() => { void load(); }, [load]);

  async function toggle(r: Row) {
    const { error } = await getBrowserClient().rpc("set_stream_access", { target: r.id, allowed: !r.can_stream });
    if (error) setNote("Imeshindikana kubadili ruhusa."); else await load();
  }
  async function chat(r: Row) {
    const { error } = await getBrowserClient().rpc("set_chat_block", { target: r.id, blocked: !r.chat_blocked });
    if (error) setNote("Imeshindikana."); else await load();
  }
  async function remove(table: string, id: string) {
    if (!window.confirm("Futa ujumbe huu?")) return;
    const { error } = await getBrowserClient().from(table).delete().eq("id", id);
    if (error) setNote("Imeshindikana kufuta."); else await load();
  }

  return (
    <div>
      <p role="status" className="mb-3 text-sm text-ink-dim">{note}</p>
      <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
        {rows.map((r) => (
          <li key={`${r.table}-${r.id}`} className="flex items-start justify-between gap-3 px-4 py-3 text-sm">
            <div className="min-w-0 break-words">
              <p>{tab === "users" ? `${r.email} (${r.role})` : tab === "logs" ? `${r.actor}: ${r.action} ${r.target}` : String(r.subject ?? r.type)}</p>
              {tab === "messages" && <p className="text-ink-dim">{r.name ? `${r.name}, ${r.email}: ` : ""}{r.message}</p>}
              <p className="text-xs text-ink-faint">{new Date(String(r.created_at)).toLocaleString()}</p>
            </div>
            {tab === "users" && r.role !== "admin" && <button onClick={() => toggle(r)} className="shrink-0 text-gold">{r.can_stream ? "Ondoa ruhusa ya live" : "Ruhusu live"}</button>}
            {tab === "users" && r.role !== "admin" && <button onClick={() => chat(r)} className="shrink-0 text-red-300">{r.chat_blocked ? "Fungulia chat" : "Zuia chat"}</button>}
            {tab === "messages" && <button onClick={() => remove(r.table, String(r.id))} className="text-red-300">Futa</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}
