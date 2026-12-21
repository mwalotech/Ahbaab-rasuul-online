"use client";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="py-20 text-center">
      <h1 className="page-title">{t.notFound.title}</h1>
      <p className="text-ink-dim">{t.notFound.text}</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-emerald px-4 py-2.5 text-sm font-medium text-obsidian-950">{t.notFound.home}</Link>
    </div>
  );
}
