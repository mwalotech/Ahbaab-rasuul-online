"use client";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function LockOverlay({ text = "Register FREE to Unlock", href = "/register" }: { text?: string; href?: string }) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-xl bg-obsidian-950/75 p-4 text-center backdrop-blur-md">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald text-obsidian-950"><Lock /></span>
      <p className="font-display text-lg">{text}</p>
      <Link href={href} className="btn-primary">Join Free</Link>
    </div>
  );
}
