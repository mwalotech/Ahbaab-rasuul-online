"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { Suspense } from "react";
import { loginSchema, type LoginValues } from "@/lib/validation/schemas";
import { useLanguage } from "@/hooks/useLanguage";
import { signIn } from "@/lib/services/authService";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Input } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

function LoginForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error" | "needEmail">("idle");
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });
  const tr = (k?: string) => (k ? (t.common as Record<string, string>)[k] : undefined);

  async function onSubmit(values: LoginValues) {
    setState("loading");
    const result = await signIn(values.identifier, values.password);
    if (result !== "ok") { setState(result === "needEmail" ? "needEmail" : "error"); return; }
    setState("success");
    const next = params.get("next");
    router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/");
    router.refresh();
  }

  return (
    <Card className="mx-auto max-w-md">
      <h1 className="page-title">{t.login.title}</h1>
      {!isSupabaseConfigured && <p className="mb-5 text-xs text-amber-300/90">{t.login.demoNote}</p>}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Input label={t.login.identifier} autoComplete="username" error={tr(errors.identifier?.message)} {...register("identifier")} />
        <div className="relative">
          <Input label={t.login.password} type={show ? "text" : "password"} autoComplete="current-password" error={tr(errors.password?.message)} {...register("password")} />
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? t.login.hide : t.login.show} className="absolute end-2 top-8 rounded p-1.5 text-ink-dim hover:text-ink">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <div aria-live="polite" className="min-h-5 text-sm">
          {state === "error" && <p className="text-red-300">{t.login.invalid}</p>}
          {state === "needEmail" && <p className="text-red-300">{t.login.needEmail}</p>}
          {state === "success" && <p className="text-emerald-glow">{t.login.success}</p>}
        </div>
        <Button type="submit" className="w-full" disabled={state === "loading" || state === "success"}>{state === "loading" ? t.login.loading : t.login.submit}</Button>
        {!isSupabaseConfigured && <p className="text-xs text-ink-faint">{t.login.demoHint}</p>}
      </form>
    </Card>
  );
}

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
