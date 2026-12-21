"use client";
import ErrorState from "@/components/ui/ErrorState";
import { useLanguage } from "@/hooks/useLanguage";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  const { t } = useLanguage();
  return <ErrorState title={t.error.title} text={t.error.text} retryLabel={t.common.retry} onRetry={reset} />;
}
