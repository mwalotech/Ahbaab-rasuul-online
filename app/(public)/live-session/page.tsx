"use client";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { demoLiveAdapter } from "@/lib/services/liveService";
import { uid } from "@/lib/utils";
import type { LiveComment, LiveStatus } from "@/types";
import LiveVideoStage from "@/components/live/LiveVideoStage";
import LiveChat from "@/components/live/LiveChat";
import ReactionBar from "@/components/live/ReactionBar";

const FAKE = ["Viewer A", "Viewer B", "Viewer C"];

export default function LiveSessionPage() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<LiveStatus>("offline");
  const [viewers, setViewers] = useState(0);
  const [comments, setComments] = useState<LiveComment[]>([]);
  const stop = useRef<(() => void) | null>(null);

  useEffect(() => () => stop.current?.(), []);
  useEffect(() => {
    if (status !== "live") return;
    const i = setInterval(() => setComments((c) => [...c.slice(-40), { id: uid("c"), author: FAKE[Math.floor(Math.random() * 3)], text: `${t.common.demo}` }]), 4000);
    return () => clearInterval(i);
  }, [status, t.common.demo]);

  const start = () => { stop.current?.(); stop.current = demoLiveAdapter.connect(setStatus, setViewers); };
  const end = () => { stop.current?.(); stop.current = null; setStatus("ended"); };

  return (
    <div>
      <h1 className="page-title">{t.live.title}</h1>
      <p role="note" className="mb-6 rounded-lg border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm text-amber-200">{t.live.demoBanner}</p>
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div>
          <LiveVideoStage status={status} viewers={viewers} onStart={start} onStop={end} />
          <ReactionBar disabled={status !== "live"} />
        </div>
        <LiveChat comments={comments} disabled={status !== "live"} onSend={(text) => setComments((c) => [...c, { id: uid("c"), author: "You", text }])} />
      </div>
    </div>
  );
}
