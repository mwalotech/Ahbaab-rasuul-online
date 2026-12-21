"use client";
import { useLanguage } from "@/hooks/useLanguage";
import SiteInfo from "@/components/SiteInfo";

export default function AboutPage() {
  const { t } = useLanguage();
  return (<article className="mx-auto max-w-2xl"><h1 className="page-title mb-6">{t.about.title}</h1><SiteInfo keys={["about", "mission", "values"]} /></article>);
}
