"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ContentKind, ContentState } from "@/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getBrowserClient } from "@/lib/supabase/browser";
import { uid } from "@/lib/utils";

type Data = Record<string, unknown>;
type Row = { id: string } & Data;
const KINDS: ContentKind[] = ["videos", "archive", "library", "audioTracks", "updates", "faqs"];

interface ContentValue {
  state: ContentState;
  mode: "demo" | "live";
  loading: boolean;
  loadFailed: boolean;
  /** Each returns an error message key or null on success. */
  create: (kind: ContentKind, data: Data) => Promise<string | null>;
  update: (kind: ContentKind, id: string, data: Data) => Promise<string | null>;
  remove: (kind: ContentKind, id: string) => Promise<string | null>;
}
const ContentContext = createContext<ContentValue | null>(null);

const EMPTY: ContentState = { videos: [], archive: [], library: [], audioTracks: [], updates: [], faqs: [] };

// Demo mode: in-memory sample data. Live mode (Supabase configured): rows in public.content_items.
// In live mode the database is the authority: RLS only lets admins write.
export function ContentProvider({ children }: { children: ReactNode }) {
  const live = isSupabaseConfigured;
  const [state, setState] = useState<ContentState>(EMPTY);
  const [loading, setLoading] = useState(live);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (!live) return;
    let active = true;
    (async () => {
      const { data, error } = await getBrowserClient().from("content_items").select("id, kind, data").order("created_at", { ascending: true });
      if (!active) return;
      if (error || !data) { setLoadFailed(true); setLoading(false); return; }
      const next: ContentState = { videos: [], archive: [], library: [], audioTracks: [], updates: [], faqs: [] };
      for (const r of data as { id: string; kind: string; data: Data }[]) {
        if ((KINDS as string[]).includes(r.kind)) (next[r.kind as ContentKind] as unknown[]).push({ ...r.data, id: r.id });
      }
      setState(next); setLoading(false);
    })();
    return () => { active = false; };
  }, [live]);

  const put = useCallback((kind: ContentKind, rows: (r: Row[]) => Row[]) => {
    setState((s) => ({ ...s, [kind]: rows(s[kind] as unknown as Row[]) }) as ContentState);
  }, []);

  // Futa mafaili ya Storage ambayo content hii ilikuwa inatumia peke yake.
  const cleanup = useCallback(async (old: Data | undefined, keep: Data = {}) => {
    const mark = "/storage/v1/object/public/media/";
    const kept = Object.values(keep);
    const others = Object.values(state).flat() as unknown as Row[];
    const paths = Object.values(old ?? {}).filter((v): v is string => typeof v === "string" && v.includes(mark) && !kept.includes(v))
      .filter((v) => others.filter((r) => Object.values(r).includes(v)).length < 2)
      .map((v) => decodeURIComponent(v.split(mark)[1]));
    if (paths.length) await getBrowserClient().storage.from("media").remove(paths);
  }, [state]);
  const find = useCallback((kind: ContentKind, id: string) => (state[kind] as unknown as Row[]).find((r) => r.id === id), [state]);

  const create = useCallback(async (kind: ContentKind, data: Data) => {
    if (!live) { put(kind, (r) => [...r, { ...data, id: uid(kind), isSample: false }]); return null; }
    const { data: row, error } = await getBrowserClient().from("content_items").insert({ kind, data }).select("id").single();
    if (error || !row) return "saveError";
    put(kind, (r) => [...r, { ...data, id: row.id as string }]);
    return null;
  }, [live, put]);

  const update = useCallback(async (kind: ContentKind, id: string, data: Data) => {
    if (live) {
      const { error } = await getBrowserClient().from("content_items").update({ data, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) return "saveError";
      await cleanup(find(kind, id), data);
    }
    put(kind, (r) => r.map((x) => (x.id === id ? { ...x, ...data, id } : x)));
    return null;
  }, [live, put, cleanup, find]);

  const remove = useCallback(async (kind: ContentKind, id: string) => {
    if (live) {
      const { error } = await getBrowserClient().from("content_items").delete().eq("id", id);
      if (error) return "saveError";
      await cleanup(find(kind, id));
    }
    put(kind, (r) => r.filter((x) => x.id !== id));
    return null;
  }, [live, put, cleanup, find]);

  const value = useMemo(() => ({ state, mode: live ? "live" as const : "demo" as const, loading, loadFailed, create, update, remove }), [state, live, loading, loadFailed, create, update, remove]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentValue {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside ContentProvider");
  return ctx;
}
