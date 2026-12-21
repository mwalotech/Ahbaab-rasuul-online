import type { LiveStatus } from "@/types";

// Adapter boundary for a future HLS/WebRTC provider. Secrets stay server-side.
export interface LiveAdapter {
  readonly isDemo: boolean;
  connect(onStatus: (s: LiveStatus) => void, onViewers: (n: number) => void): () => void;
}

export const demoLiveAdapter: LiveAdapter = {
  isDemo: true,
  connect(onStatus, onViewers) {
    onStatus("connecting");
    let viewers = 12;
    const t = setTimeout(() => { onStatus("live"); onViewers(viewers); }, 1200);
    const i = setInterval(() => { viewers = Math.max(1, viewers + Math.round((Math.random() - 0.4) * 4)); onViewers(viewers); }, 2500);
    return () => { clearTimeout(t); clearInterval(i); };
  },
};
