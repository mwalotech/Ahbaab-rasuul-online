"use client";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";

type Prompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
type Win = Window & { installPrompt?: Prompt | null };

// "Pakua App" button. Android and desktop Chrome/Edge install directly;
// iPhone and in-app browsers (WhatsApp, Instagram) get short instructions.
export default function InstallApp({ className = "btn-primary" }: { className?: string }) {
  const [hidden, setHidden] = useState(true);
  const [help, setHelp] = useState<"" | "ios" | "other">("");

  useEffect(() => {
    navigator.serviceWorker?.register("/sw.js").catch(() => undefined);
    setHidden(window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true);
    const done = () => setHidden(true);
    window.addEventListener("appinstalled", done);
    return () => window.removeEventListener("appinstalled", done);
  }, []);

  async function install() {
    const w = window as Win;
    const prompt = w.installPrompt;
    if (prompt) {
      w.installPrompt = null;
      await prompt.prompt();
      if ((await prompt.userChoice).outcome === "accepted") setHidden(true);
      return;
    }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setHelp(ios ? "ios" : "other");
  }

  if (hidden) return null;
  return (
    <div>
      <button type="button" onClick={() => void install()} className={className}><Download size={18} aria-hidden />Pakua App</button>
      {help && (
        <p role="status" className="mt-2 max-w-sm text-sm text-ink-dim">
          {help === "ios"
            ? "iPhone: fungua site kwenye Safari, bonyeza Share, kisha “Add to Home Screen”."
            : "Fungua site kwenye Chrome, bonyeza ⋮ juu kulia, kisha “Add to Home screen” au “Install app”."}
        </p>
      )}
    </div>
  );
}
