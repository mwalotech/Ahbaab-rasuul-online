import type { Role } from "@/types";

// DEMO AUTH. Signed cookie using Web Crypto (works in middleware/edge and Node).
// Not a replacement for a real provider. Swap this module when connecting one.
export const SESSION_COOKIE = "ar_session";

export interface Session { sub: string; name: string; email: string; role: Role; exp: number }

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET must be set in production");
  return "dev-only-secret-do-not-use";
}

const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function hmac(data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

export async function signSession(s: Session): Promise<string> {
  const body = btoa(unescape(encodeURIComponent(JSON.stringify(s)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  return `${body}.${await hmac(body)}`;
}

export async function verifySession(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig || (await hmac(body)) !== sig) return null;
  try {
    const json = decodeURIComponent(escape(atob(body.replace(/-/g, "+").replace(/_/g, "/"))));
    const s = JSON.parse(json) as Session;
    return s.exp > Date.now() ? s : null;
  } catch { return null; }
}
