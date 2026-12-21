"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Radio, Headphones, Tv } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useContent } from "@/contexts/ContentContext";

export default function HeroSection() {
  const { t } = useLanguage();
  const { state } = useContent();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ref = useRef<HTMLElement>(null);

  // 1. Scroll parallax: slow zoom while scrolling down
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  // 2. Mouse parallax: image drifts opposite to the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 30, stiffness: 120, mass: 0.8 });
  const sy = useSpring(my, { damping: 30, stiffness: 120, mass: 0.8 });
  const onMove = (e: React.MouseEvent) => {
    if (reduced) return;
    mx.set((e.clientX / window.innerWidth - 0.5) * -40);
    my.set((e.clientY / window.innerHeight - 0.5) * -40);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const ease = [0.22, 1, 0.36, 1] as const;
  const enter = (delay: number, y = 24) => (reduced ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } });

  const audio = state.audioTracks[state.audioTracks.length - 1];
  const video = state.videos[state.videos.length - 1];
  const panel = [
    { icon: Radio, label: t.home.panelLive, text: t.home.panelLiveText, href: "/live-session" },
    { icon: Headphones, label: t.home.panelAudio, text: audio?.title ?? t.home.panelEmpty, href: "/audios" },
    { icon: Tv, label: t.home.panelVideo, text: video?.title ?? t.home.panelEmpty, href: "/ahbaab-tv" },
  ];

  return (
    <section ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-black pb-32 pt-28 lg:items-center lg:pb-40">
      <motion.div style={reduced ? undefined : { scale: scrollScale, y: scrollY }} className="absolute inset-0 will-change-transform">
        <motion.div style={reduced ? undefined : { x: sx, y: sy }} className="absolute -inset-8 will-change-transform">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            src="/images/mosque-inside.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
            initial={{ scale: 1.15, x: "-3%" }}
            animate={reduced ? { scale: 1.1, x: "0%" } : { scale: [1.15, 1.0, 1.15], x: ["-3%", "3%", "-3%"] }}
            transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/10 to-black/30" aria-hidden />

      <div className="globe pointer-events-none absolute -right-24 top-24 h-72 w-72 opacity-60 sm:h-[30rem] sm:w-[30rem]" aria-hidden />

      <div className="container-wide relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div {...enter(0.1)} className="mb-4"><span className="spin3d"><img src="/images/logo.png" alt="" width={120} /></span></motion.div>
          <motion.h1 {...enter(0.2, 30)} className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
            {t.home.titleLead}
            <span className="mt-1 block italic text-gold">{t.home.titleAccent}</span>
          </motion.h1>
          <motion.span {...enter(0.5, 0)} className="mt-3 block h-px w-40 bg-gradient-to-r from-gold to-transparent" aria-hidden />
          <motion.p {...enter(0.45)} className="mt-6 max-w-md text-lg leading-relaxed text-white/80">{t.home.subtitle}</motion.p>
          <motion.div {...enter(0.65)} className="mt-9 flex flex-wrap gap-3">
            <Link href="/ahbaab-tv" className="rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-obsidian-950 shadow-gold transition-colors hover:bg-gold-light">{t.home.ctaTv}</Link>
            <Link href="/library" className="rounded-lg border border-white/30 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10">{t.home.ctaLibrary}</Link>
          </motion.div>
        </div>

        <motion.aside {...enter(0.8)} aria-label={t.home.panelTitle} className="rounded-3xl border border-white/10 bg-black/45 p-5 shadow-2xl backdrop-blur-xl lg:ms-auto lg:w-full lg:max-w-md">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wide text-gold"><span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />{t.home.panelTitle}</p>
          <ul className="space-y-2.5">
            {panel.map(({ icon: Icon, label, text, href }) => (
              <li key={href}>
                <Link href={href} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-gold/50 hover:bg-white/[0.08]">
                  <Icon size={20} className="shrink-0 text-emerald-glow" aria-hidden />
                  <span className="min-w-0"><span className="block text-xs text-white/60">{label}</span><span className="block truncate font-display text-lg text-white">{text}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
