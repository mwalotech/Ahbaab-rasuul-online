"use client";
import SiteInfo from "@/components/SiteInfo";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactValues } from "@/lib/validation/schemas";
import { submitContact } from "@/lib/services/contactService";
import { useLanguage } from "@/hooks/useLanguage";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function ContactPage() {
  const { t } = useLanguage();
  const [state, setState] = useState<"idle" | "sending" | "success" | "failure">("idle")
  const [demo, setDemo] = useState(true);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const tr = (k?: string) => (k ? (t.common as Record<string, string>)[k] : undefined);

  const [phone, setPhone] = useState("");
  async function onSubmit(v: ContactValues) {
    setState("sending");
    try { const r = await submitContact(phone ? { ...v, message: `Simu: ${phone}\n${v.message}` } : v); if (r.ok) { setDemo(r.demo); setState("success"); reset(); } else setState("failure"); }
    catch { setState("failure"); }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_18rem]">
      <div>
        <h1 className="page-title">{t.contact.title}</h1>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <Input label={t.contact.name} autoComplete="name" error={tr(errors.name?.message)} {...register("name")} />
          <Input label={t.contact.email} type="email" autoComplete="email" error={tr(errors.email?.message)} {...register("email")} />
          <label className="block text-sm">Phone Number<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} className="mt-1 w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5" /></label>
          <Input label={t.contact.subject} error={tr(errors.subject?.message)} {...register("subject")} />
          <Textarea label={t.contact.message} error={tr(errors.message?.message)} {...register("message")} />
          <div aria-live="polite" className="min-h-5 text-sm">
            {state === "success" && <p className="text-emerald-glow">{demo ? t.contact.success : t.contact.successLive}</p>}
            {state === "failure" && <p className="text-red-300">{t.contact.failure}</p>}
          </div>
          <Button type="submit" disabled={state === "sending"}>{state === "sending" ? t.contact.sending : t.contact.submit}</Button>
        </form>
      </div>
      <Card className="glass h-fit">
        <h2 className="font-display text-lg">{t.contact.info}</h2>
        <div className="mt-2"><SiteInfo keys={["phone", "email", "address", "social"]} /></div>
      </Card>
    </div>
  );
}
