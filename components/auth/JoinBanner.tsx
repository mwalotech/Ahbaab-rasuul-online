"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

// Mobile only, 20 seconds after a guest arrives. Closing it keeps it closed for the session.
export default function JoinBanner() {
  const { isGuest } = useAuth();
  const { current } = useAudioPlayer();
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!isGuest) return setShow(false);
    let start = Date.now();
    try {
      if (sessionStorage.getItem("banner:closed")) return;
      start = Number(sessionStorage.getItem("banner:start")) || start;
      sessionStorage.setItem("banner:start", String(start));
    } catch {}
    const id = setTimeout(() => setShow(true), Math.max(0, 20000 - (Date.now() - start)));
    return () => clearTimeout(id);
  }, [isGuest]);
  if (!show || !isGuest || ["/register", "/login", "/welcome"].includes(path)) return null;
  return (
    <aside className={`fixed inset-x-3 z-40 flex items-center gap-3 rounded-2xl border border-emerald bg-obsidian-950/95 p-3 shadow-glow md:hidden ${current ? "bottom-36" : "bottom-3"}`}>
      <p className="min-w-0 flex-1 text-sm">You’re watching as Guest. Register FREE to unlock full videos + downloads</p>
      <Link href="/register" className="btn-primary shrink-0">Join Free</Link>
      <button aria-label="Close" className="shrink-0 p-2" onClick={() => { setShow(false); try { sessionStorage.setItem("banner:closed", "1"); } catch {} }}><X size={20} /></button>
    </aside>
  );
}
