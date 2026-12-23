"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { BOOKS, INTERESTS } from "@/lib/interests";

// Three skippable steps after sign-up.
export default function WelcomePage() {
  const router = useRouter();
  const { user, loading, saveProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [interests, setInterests] = useState<string[]>([]);
  const [books, setBooks] = useState<string[]>([]);

  useEffect(() => {
    if (!loading && !user) router.replace("/login?next=/welcome");
    else if (user?.onboarded) router.replace("/");
  }, [loading, user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function finish(skipped: boolean) {
    await saveProfile({ interests, books, onboarded: true });
    if (skipped) try { sessionStorage.setItem("welcome", user?.name ?? ""); } catch {}
    router.push("/");
  }
  if (!user || user.onboarded) return <p className="text-center text-ink-dim">Inapakia...</p>;

  const pick = (list: string[], set: (v: string[]) => void, options: readonly string[]) => (
    <div className="mt-5 flex flex-wrap justify-center gap-3">
      {options.map((o) => <button key={o} aria-pressed={list.includes(o)} onClick={() => set(list.includes(o) ? list.filter((x) => x !== o) : [...list, o])} className={list.includes(o) ? "btn-primary" : "btn-ghost"}>{o}</button>)}
    </div>
  );
  return (
    <div className="glass relative mx-auto max-w-lg rounded-3xl border border-emerald/40 p-8 text-center shadow-glow">
      <button aria-label="Skip" onClick={() => void finish(true)} className="absolute right-3 top-3 p-3"><X size={20} /></button>
      <p className="text-xs text-emerald-glow">Step {step} of 3</p>
      {step === 1 && <><h1 className="mt-2 font-display text-2xl">What do you love?</h1>{pick(interests, setInterests, INTERESTS)}</>}
      {step === 2 && <><h1 className="mt-2 font-display text-2xl">Pick your favorite books</h1>{pick(books, setBooks, BOOKS)}</>}
      {step === 3 && <><h1 className="mt-2 font-display text-2xl">Done, {user.name}!</h1><p className="mt-2 text-ink-dim">Tumekuandalia “Recommended For You” kwenye Home.</p></>}
      <div className="mt-8 flex justify-center gap-3">
        {step < 3 ? <><button className="btn-ghost" onClick={() => setStep(step + 1)}>Skip</button><button className="btn-primary" onClick={() => setStep(step + 1)}>Next</button></>
          : <button className="btn-primary" onClick={() => void finish(false)}>Start Learning</button>}
      </div>
    </div>
  );
}
