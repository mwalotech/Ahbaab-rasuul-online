// Best-effort in-memory limiter (per server instance). For production scale, use a shared store (e.g. Upstash).
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}
