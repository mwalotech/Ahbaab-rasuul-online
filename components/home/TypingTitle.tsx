"use client";
import { useEffect, useState } from "react";

// Types the two title lines, holds, then types them again.
export default function TypingTitle({ lead, accent }: { lead: string; accent: string }) {
  const a = Array.from(lead), b = Array.from(accent);
  const total = a.length + b.length;
  const [n, setN] = useState(0);
  const [erasing, setErasing] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => { setN(0); setErasing(false); }, [lead, accent]);
  useEffect(() => { setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (still) return;
    // The first delay lets the preloader finish.
    const wait = erasing ? (n === 0 ? 500 : 45) : n === 0 ? 1600 : n === total ? 4000 : 110;
    const id = setTimeout(() => {
      if (!erasing && n >= total) setErasing(true);
      else if (erasing && n <= 0) { setErasing(false); setN(1); }
      else setN(n + (erasing ? -1 : 1));
    }, wait);
    return () => clearTimeout(id);
  }, [n, erasing, total, still]);

  const count = still ? total : n;
  const inAccent = count > a.length;
  // The untyped part stays in place but invisible, so the page does not jump while typing.
  const line = (chars: string[], shown: number, caret: boolean) => (
    <>
      <span>{chars.slice(0, shown).join("")}</span>
      {caret && !still && <span className="type-caret" />}
      <span className="invisible">{chars.slice(shown).join("")}</span>
    </>
  );

  return (
    <>
      <span className="sr-only">{`${lead} ${accent}`}</span>
      <span aria-hidden className="block">{line(a, Math.min(count, a.length), !inAccent)}</span>
      <span aria-hidden className="mt-1 block italic text-gold">{line(b, Math.max(0, count - a.length), inAccent)}</span>
    </>
  );
}
