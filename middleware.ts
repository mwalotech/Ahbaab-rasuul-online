import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SESSION_COOKIE, verifySession } from "@/lib/auth/session";
import { isSupabaseConfigured, SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/config";

// Server-side gate for /admin. Data writes are additionally protected by database RLS policies.
export async function middleware(req: NextRequest) {
  const deny = () => {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = "?next=/admin";
    return NextResponse.redirect(url);
  };

  if (!isSupabaseConfigured) {
    const s = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
    return s && s.role === "admin" ? NextResponse.next() : deny();
  }

  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return deny();
  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  return data?.role === "admin" ? res : deny();
}

export const config = { matcher: ["/admin/:path*"] };
