"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useContent } from "@/contexts/ContentContext";
import { Trailer } from "@/components/tv/Netflix";
import Modal from "@/components/ui/Modal";
import { useStored, type HistoryItem } from "@/lib/userData";
import { useFavorites } from "@/lib/useFavorites";
import { useLiveInfo } from "@/lib/useLiveInfo";
import { matches } from "@/lib/interests";
import DailyCard from "./DailyCard";
import PrayerCard from "./PrayerCard";
import DhikrCard from "./DhikrCard";
import LiveBanner from "./LiveBanner";
import Duas from "./Duas";
import Community from "./Community";
import MediaRow, { type RowItem } from "./MediaRow";

const Fade = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <motion.div id={id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} className="scroll-mt-24">{children}</motion.div>
);

export default function HomeSections() {
  const { user, isGuest } = useAuth();
  const { state } = useContent();
  const router = useRouter();
  const { items: favs } = useFavorites();
  const { live } = useLiveInfo();
  const history = useStored<HistoryItem[]>(user ? `history:${user.id}` : null, []);
  const [info, setInfo] = useState(false);
  const [welcome, setWelcome] = useState("");

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    try {
      const name = sessionStorage.getItem("welcome");
      if (name) { sessionStorage.removeItem("welcome"); setWelcome(name); id = setTimeout(() => setWelcome(""), 6000); }
    } catch {}
    return () => clearTimeout(id);
  }, []);

  const videos = [...state.videos].reverse();
  const featured = state.videos.find((v) => v.featured) ?? videos[0];
  const videoCard = (v: (typeof videos)[number], badge?: string): RowItem => ({ key: v.id, title: v.title, sub: v.category, href: `/ahbaab-tv?v=${v.id}`, badge });
  const bookCard = (b: (typeof state.library)[number]): RowItem => ({ key: b.id, title: b.title, sub: b.author ?? "", href: `/library?b=${b.id}` });

  const trending: RowItem[] = [
    ...(live ? [{ key: live.id, title: live.title, href: "/live-session", badge: "LIVE" }] : []),
    ...[...videos].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)).slice(0, 10).map((v) => videoCard(v, v.featured ? "TRENDING" : videos.indexOf(v) < 3 ? "NEW" : undefined)),
  ];
  const wanted = user ? [...user.interests, ...user.books] : [];
  const recommended: RowItem[] = [
    ...videos.filter((v) => matches(wanted, v.title, v.category)).map((v) => videoCard(v)),
    ...state.audioTracks.filter((a) => matches(wanted, a.title, a.series)).slice(0, 8).map((a) => ({ key: a.id, title: a.title, sub: a.series, href: `/audios/${encodeURIComponent(a.series)}` })),
    ...state.library.filter((b) => matches(wanted, b.title, b.section === "quran" ? "Qur'an" : b.section)).map(bookCard),
  ].slice(0, 14);
  const unfinished = history.filter((h) => h.kind !== "book" && (!h.duration || h.pos < h.duration - 10))
    .map((h) => ({ key: h.id, title: h.title, href: h.href, sub: h.kind === "audio" ? "Continue Listening" : "Continue Watching", progress: h.duration ? h.pos / h.duration : 0 }));

  return (
    <div className="container-wide space-y-10 py-10">
      {welcome && <p role="status" className="fixed inset-x-3 top-24 z-50 mx-auto w-fit rounded-full border border-emerald bg-obsidian-950 px-5 py-3 text-sm shadow-glow">Welcome {welcome}, tap any video to watch full</p>}
      <Fade><DailyCard /></Fade>
      <LiveBanner />
      {featured && <Fade><Trailer video={featured} onPlay={() => router.push(`/ahbaab-tv?v=${featured.id}`)} onInfo={() => setInfo(true)} /></Fade>}
      <Modal open={info} onClose={() => setInfo(false)} title={featured?.title ?? ""}><p className="text-sm text-ink-dim">{featured?.description}</p></Modal>

      {user && <Fade><MediaRow title="Continue Watching / Listening" items={unfinished} empty="Ukianza kutazama au kusikiliza, utaendelea kutoka hapa." /></Fade>}
      {isGuest && (
        <Fade>
          <section aria-label="Continue Watching" className="relative min-h-44 overflow-hidden rounded-2xl">
            <div aria-hidden className="flex gap-4 overflow-hidden p-2 blur-md">{[1, 2, 3, 4, 5].map((n) => <div key={n} className="h-36 w-56 shrink-0 rounded-2xl bg-gradient-to-br from-emerald-deep to-obsidian-900" />)}</div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-obsidian-950/50 p-3 text-center">
              <Lock className="text-emerald-glow" />
              <p>Register to see your continue list</p>
              <Link href="/register" className="btn-primary">Register FREE to Unlock</Link>
            </div>
          </section>
        </Fade>
      )}

      <Fade><MediaRow title="Trending Now" items={trending} /></Fade>
      {user ? <Fade><MediaRow title="Recommended For You" items={recommended} empty="Chagua unachopenda kwenye Profile ili tukupendekezee." /></Fade>
        : <Fade><MediaRow title="Popular Books" items={state.library.slice(0, 10).map(bookCard)} /></Fade>}
      {user && <Fade><MediaRow title="My List" items={favs.map((f) => ({ key: f.item_id, title: f.title, href: f.href }))} empty="Bonyeza + My List kwenye video ili ionekane hapa." /></Fade>}

      <Fade><div className="grid gap-5 md:grid-cols-2"><PrayerCard /><DhikrCard /></div></Fade>
      <Fade id="duas"><Duas /></Fade>
      <Community />
    </div>
  );
}
