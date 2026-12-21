import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation/schemas";
import { checkDemoCredentials, demoEnabled } from "@/lib/auth/demoUsers";
import { SESSION_COOKIE, signSession } from "@/lib/auth/session";

export async function POST(req: Request) {
  if (!demoEnabled()) return NextResponse.json({ ok: false, error: "disabled" }, { status: 404 });
  const parsed = loginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  const user = checkDemoCredentials(parsed.data.identifier, parsed.data.password);
  if (!user) return NextResponse.json({ ok: false, error: "invalid" }, { status: 401 });
  const token = await signSession({ sub: user.id, name: user.name, email: user.email, role: user.role, exp: Date.now() + 1000 * 60 * 60 * 8 });
  const res = NextResponse.json({ ok: true, user });
  res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 8 });
  return res;
}
