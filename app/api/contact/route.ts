import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/schemas";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabase } from "@/lib/supabase/server";
import { rateLimited } from "@/lib/utils/rateLimit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(`contact:${ip}`)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  if (!isSupabaseConfigured) return NextResponse.json({ ok: false, error: "setup" }, { status: 503 });
  const supabase = await createServerSupabase();
  const { error } = await supabase.from("contact_messages").insert(parsed.data);
  if (error) return NextResponse.json({ ok: false, error: "save" }, { status: 500 });
  return NextResponse.json({ ok: true, demo: false });
}
