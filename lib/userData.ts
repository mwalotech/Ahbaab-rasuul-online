"use client";
import { useCallback, useEffect, useState } from "react";

// Per-user data kept in this browser: history (continue watching/listening), downloads, streak days.
export type HistoryItem = { id: string; kind: "video" | "audio" | "book"; title: string; href: string; pos: number; duration: number; at: number };
export type Download = { title: string; url: string; at: number };

const EVENT = "ar-data";
export function read<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(key); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
}
export function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); window.dispatchEvent(new Event(EVENT)); } catch {}
}
export function useStored<T>(key: string | null, fallback: T): T {
  const [value, setValue] = useState<T>(fallback);
  const load = useCallback(() => setValue(key ? read(key, fallback) : fallback), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { load(); window.addEventListener(EVENT, load); return () => window.removeEventListener(EVENT, load); }, [load]);
  return value;
}
export function saveHistory(userId: string, item: Omit<HistoryItem, "at">) {
  const list = read<HistoryItem[]>(`history:${userId}`, []).filter((h) => h.id !== item.id);
  write(`history:${userId}`, [{ ...item, at: Date.now() }, ...list].slice(0, 30));
}
export function saveDownload(userId: string, title: string, url: string) {
  const list = read<Download[]>(`downloads:${userId}`, []).filter((d) => d.url !== url);
  write(`downloads:${userId}`, [{ title, url, at: Date.now() }, ...list].slice(0, 50));
}
const day = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export function markVisit(userId: string) {
  const days = read<string[]>(`days:${userId}`, []);
  const today = day(new Date());
  if (!days.includes(today)) write(`days:${userId}`, [...days, today].slice(-400));
}
export function streakOf(days: string[]) {
  const d = new Date();
  let n = 0;
  while (days.includes(day(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
