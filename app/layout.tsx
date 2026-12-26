import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ContentProvider } from "@/contexts/ContentContext";
import { AudioPlayerProvider } from "@/contexts/AudioPlayerContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { LockProvider } from "@/contexts/LockContext";
import JoinBanner from "@/components/auth/JoinBanner";
import { isLocale, LOCALES } from "@/data/translations";
import Logo from "@/components/layout/Logo";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MainShell from "@/components/layout/MainShell";
import PersistentAudioPlayer from "@/components/media/PersistentAudioPlayer";

export const metadata: Metadata = { title: "Ahbaab Rasuul Online", appleWebApp: { capable: true, title: "Ahbaab Rasuul", statusBarStyle: "black" }, description: "Videos, audios, library and live sessions for the Ahbaab Rasuul community." };
export const viewport: Viewport = { themeColor: "#031503" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const c = (await cookies()).get("lang")?.value;
  const locale = isLocale(c) ? c : "en";
  const dir = LOCALES.find((l) => l.code === locale)?.dir ?? "ltr";
  return (
    <html lang={locale} dir={dir}>
      <body>
        {/* The browser may offer installation before React starts, so keep the event here. */}
        <script dangerouslySetInnerHTML={{ __html: "addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.installPrompt=e})" }} />
        <LanguageProvider initial={locale}>
          <AuthProvider><LockProvider><ContentProvider>
            <AudioPlayerProvider>
              <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-emerald focus:px-3 focus:py-2 focus:text-obsidian-950">Skip to content</a>
              <Navbar />
              <MainShell><div className="preloader" aria-hidden><Logo size={160} label="" /></div>{children}</MainShell>
              <Footer />
              <PersistentAudioPlayer />
              <JoinBanner />
            </AudioPlayerProvider>
          </ContentProvider></LockProvider></AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
