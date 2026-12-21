import type { ContactValues, FeedbackValues } from "@/lib/validation/schemas";

export interface SubmitResult { ok: boolean; demo: boolean }

async function post(url: string, body: unknown): Promise<SubmitResult> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  if (!res || !res.ok) return { ok: false, demo: false };
  const d = (await res.json()) as { demo?: boolean };
  return { ok: true, demo: Boolean(d.demo) };
}

// Saves to Supabase (tables contact_messages / feedback) when configured; otherwise a labelled demo.
export const submitContact = (v: ContactValues) => post("/api/contact", v);
export const submitFeedback = (v: FeedbackValues) => post("/api/feedback", v);
