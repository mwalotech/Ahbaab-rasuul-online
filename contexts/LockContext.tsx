"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LockModal from "@/components/auth/LockModal";
import { useAuth } from "./AuthContext";

export type LockType = "watch" | "listen" | "read" | "download" | "save" | "live" | "notify";
const SNOOZE = 5 * 60 * 1000;

interface LockValue {
  /** Guest hit a members-only action. Returns true if it is locked (the caller must stop). */
  guard: (type: LockType) => boolean;
}
const Ctx = createContext<LockValue | null>(null);

// Rules: the big modal appears once per session for each content type, and not at all for
// 5 minutes after "Maybe Later". After that a small hint is shown; the content stays locked.
export function LockProvider({ children }: { children: ReactNode }) {
  const { isGuest } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState<LockType | null>(null);
  const [hint, setHint] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const guard = useCallback((type: LockType) => {
    if (!isGuest) return false;
    let show = true;
    try {
      show = !sessionStorage.getItem(`lock:${type}`) && Date.now() > Number(sessionStorage.getItem("lock:snooze") ?? 0);
      if (show) sessionStorage.setItem(`lock:${type}`, "1");
    } catch {}
    if (show) setOpen(type);
    else {
      setHint(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setHint(false), 4000);
    }
    return true;
  }, [isGuest]);

  useEffect(() => { setOpen(null); setHint(false); }, [pathname]);

  const later = useCallback(() => {
    try { sessionStorage.setItem("lock:snooze", String(Date.now() + SNOOZE)); } catch {}
    setOpen(null);
  }, []);

  const value = useMemo(() => ({ guard }), [guard]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <LockModal type={open} onLater={later} onClose={() => setOpen(null)} />
      {hint && (
        <p role="status" className="fixed inset-x-3 top-24 z-[70] mx-auto w-fit rounded-full border border-emerald bg-obsidian-950 px-5 py-3 text-sm shadow-glow">
          🔒 Register FREE to Unlock · <Link href="/register" className="font-semibold text-emerald-glow underline">Join Free</Link>
        </p>
      )}
    </Ctx.Provider>
  );
}

export function useLock(): LockValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLock must be used inside LockProvider");
  return ctx;
}
