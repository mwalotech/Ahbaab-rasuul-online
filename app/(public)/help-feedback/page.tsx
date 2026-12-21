"use client";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { feedbackSchema, type FeedbackValues } from "@/lib/validation/schemas";
import { submitFeedback } from "@/lib/services/contactService";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { matchesQuery } from "@/lib/utils";
import { Input, Textarea } from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";

export default function HelpFeedbackPage() {
  const { t } = useLanguage();
  const { state } = useContent();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sending, setSending] = useState(false);
  const [demo, setDemo] = useState(true);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FeedbackValues>({ resolver: zodResolver(feedbackSchema), defaultValues: { type: "idea" } });
  const list = useMemo(() => state.faqs.filter((f) => matchesQuery(q, f.question, f.answer)), [state.faqs, q]);
  const tr = (k?: string) => (k ? (t.common as Record<string, string>)[k] : undefined);

  async function onSubmit(v: FeedbackValues) {
    setSending(true);
    const r = await submitFeedback(v);
    setSending(false);
    if (!r.ok) { setFailed(true); return; }
    setFailed(false); setDemo(r.demo); setDone(true); reset({ type: "idea", message: "" });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">{t.help.title}</h1>
        <Button onClick={() => { setDone(false); setOpen(true); }}>{t.help.openFeedback}</Button>
      </div>
      <h2 className="mt-6 mb-3 font-display text-xl">{t.help.faqTitle}</h2>
      <Input label={t.help.searchFaq} type="search" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-4 space-y-2">
        {list.length === 0 ? <EmptyState message={t.common.noResults} /> : list.map((f) => (
          <details key={f.id} className="glass group rounded-xl px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium">
              {f.question}<ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-2 text-sm text-ink-dim">{f.answer}</p>
          </details>
        ))}
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={t.help.feedbackTitle}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <Select label={t.help.feedbackType} {...register("type")} options={[{ value: "idea", label: t.help.feedbackIdea }, { value: "problem", label: t.help.feedbackProblem }, { value: "praise", label: t.help.feedbackPraise }]} />
          <Textarea label={t.help.feedbackMessage} error={tr(errors.message?.message)} {...register("message")} />
          <div aria-live="polite" className="min-h-5 text-sm">{done && <p className="text-emerald-glow">{demo ? t.help.feedbackSuccess : t.help.feedbackSuccessLive}</p>}{failed && <p className="text-red-300">{t.contact.failure}</p>}</div>
          <Button type="submit" disabled={sending}>{sending ? t.contact.sending : t.help.feedbackSubmit}</Button>
        </form>
      </Modal>
    </div>
  );
}
