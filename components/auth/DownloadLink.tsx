"use client";
import { useAuth } from "@/contexts/AuthContext";
import { useLock } from "@/contexts/LockContext";
import { saveDownload } from "@/lib/userData";

export default function DownloadLink({ url, title, label = "Download PDF", className = "py-1.5 text-emerald-glow" }: { url: string; title: string; label?: string; className?: string }) {
  const { user } = useAuth();
  const { guard } = useLock();
  if (!user) return <button className={className} onClick={() => guard("download")}>🔒 {label}</button>;
  return <a href={`${url}${url.includes("?") ? "&" : "?"}download=`} onClick={() => saveDownload(user.id, title, url)} className={className}>{label}</a>;
}
