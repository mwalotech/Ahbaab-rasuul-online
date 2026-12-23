"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS: Record<string, [string, string][]> = {
  General: [
    ["What is Ahbaab Rasuul?", "Ahbaab Rasuul is an Islamic online platform for learning, listening, and watching Islamic content - including videos, audio books, Qur'an, duas, live sessions, news and events."],
    ["Is Ahbaab Rasuul free to use?", "Yes, everything is free. Guests can preview videos, audios and books. A free account unlocks full videos, full audio, whole books, downloads and live chat. No payment, no card."],
    ["Who is this platform for?", "For everyone who wants to learn Islam - students, teachers, and anyone who loves the Prophet Muhammad ﷺ and wants beneficial knowledge."],
  ],
  "Ahbaab TV": [
    ["How do I watch videos on Ahbaab TV?", "Go to Ahbaab TV page. A trailer will play automatically at the top. Click the Play button to watch the full video."],
    ["What is the difference between the trailer and the full video?", "The trailer is a short preview that plays automatically. Click Play for the video: guests see the first 30 seconds, members see all of it."],
    ["Why are videos arranged in rows?", "We arrange videos in rows like Netflix so you can easily find videos by category - Lectures, Seerah, Duas, and more."],
  ],
  "Audio Books": [
    ["Which audio books are available?", "Currently we have Burdah, Al-Hikam, Twayibal Asmaa, Balagha, and more books will be added."],
    ["How do I listen to a book?", "Go to Audio page and click a book to see its audios. Guests can hear 30 seconds of the first audio; a free account unlocks them all."],
    ["Can I listen while using other pages?", "Yes, our audio player stays at the bottom like Spotify, so you can continue listening while you browse."],
  ],
  Library: [
    ["What books are in the Library?", "We have Qur'an Soft Copy, Burdah, Twayyibal Asmaa, Ahbaab Duas, and other Islamic books."],
    ["How do I read the Qur'an online?", "Go to Library, open Qur'an Soft Copy, choose a Surah, and read it there. More features will be added."],
    ["Can I download books?", "Yes, with a free account. Guests can read the first 2 pages of a book."],
  ],
  "Online Session": [
    ["How do I join an Online Session?", "Go to Online Session page. If a session is LIVE, you will see a red LIVE badge. Click to join."],
    ["Can I like, comment, and subscribe during Live?", "Yes, with a free account. Guests can watch the live video muted. Members can like, comment, ask questions and follow."],
    ["What if I miss a live session?", "Don't worry, the recorded session will be uploaded to Ahbaab TV so you can watch it later."],
  ],
  Account: [
    ["How do I create an account?", "Tap Join Free, then continue with Google or fill your name, email and password."],
    ["Can I login with Google?", 'Yes, click "Continue with Google" on the Login page for faster login.'],
    ["I forgot my password, what do I do?", 'Click "Forget My Password" on the Login page and follow the instructions sent to your email.'],
  ],
  "News & Contact": [
    ["Where can I see News and Events?", "Go to News & Events page. All new announcements and upcoming events are shown there as cards."],
    ["How do I contact Ahbaab Rasuul?", "Go to Contact page, fill your name, email, phone, subject, and write your message or feedback, then click Send."],
    ["How do I know my message was received?", 'After sending, you will see an animated popup with a tick icon saying "Message Received Successfully!"'],
  ],
};

export default function FaqPage() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState("");
  const items = Object.entries(FAQS).flatMap(([c, list]) => (cat === "All" || cat === c ? list : [])).filter(([a]) => a.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title mb-4">FAQ</h1>
      <input type="search" aria-label="Search questions" placeholder="Search questions..." value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3" />
      <div className="my-4 flex flex-wrap gap-2">
        {["All", ...Object.keys(FAQS)].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border border-emerald/40 px-4 py-1.5 text-sm ${cat === c ? "bg-emerald text-obsidian-950" : ""}`}>{c}</button>)}
      </div>
      {!items.length && <p className="text-ink-dim">No questions found.</p>}
      <div className="space-y-3">
        {items.map(([question, answer]) => (
          <motion.div key={question} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl border border-white/10 bg-white/5">
            <button aria-expanded={open === question} onClick={() => setOpen(open === question ? "" : question)} className="flex w-full items-center justify-between gap-3 p-4 text-start">
              {question}
              <ChevronDown className={`shrink-0 text-emerald-glow transition-transform ${open === question ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === question && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                  <p className="px-4 pb-4 text-sm text-ink-dim">{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <p className="mb-3 text-ink-dim">Still have questions?</p>
        <Link href="/contact" className="inline-block rounded-lg bg-emerald px-6 py-3 font-semibold text-obsidian-950">Contact us</Link>
      </div>
    </div>
  );
}
