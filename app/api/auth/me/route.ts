import { NextResponse } from "next/server";
import { getRole } from "@/lib/auth/getRole";

export async function GET() {
  return NextResponse.json({ role: await getRole() }, { headers: { "Cache-Control": "no-store" } });
}
