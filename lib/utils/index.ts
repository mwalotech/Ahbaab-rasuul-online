export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function matchesQuery(q: string, ...fields: string[]): boolean {
  const needle = q.trim().toLowerCase();
  return !needle || fields.some((f) => f.toLowerCase().includes(needle));
}

export function uid(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function catLabel(categories: Record<string, string>, key: string): string {
  return categories[key] ?? key;
}
