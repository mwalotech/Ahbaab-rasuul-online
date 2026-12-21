"use client";
import { useLanguage } from "@/hooks/useLanguage";
import LivePanel from "@/components/live/LivePanel";

export default function LiveSessionPage() {
  const { t } = useLanguage();
  return (<div><h1 className="page-title mb-6">{t.live.title}</h1><LivePanel /></div>);
}
