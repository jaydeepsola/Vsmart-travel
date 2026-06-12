import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";
import goa from "@/assets/hero-goa.jpg";
import manali from "@/assets/hero-manali.jpg";
import udaipur from "@/assets/hero-udaipur.jpg";
import jaisalmer from "@/assets/hero-jaisalmer.jpg";
import mountabu from "@/assets/dest-mountabu.jpg";

type Slide = {
  img: string;
  video?: string;
  place: string;
  caption: string;
  audio: string;
};

// Royalty-free Pexels MP4s + Pixabay CDN ambient loops.
// If a URL ever 404s, the slide gracefully falls back to its still image.
const slides: Slide[] = [
  {
    img: goa,
    video: "https://videos.pexels.com/video-files/1409899/1409899-hd_1920_1080_25fps.mp4",
    place: "Goa",
    caption: "Where sunsets meet the sea",
    audio: "https://assets.mixkit.co/active_storage/sfx/1196/1196-preview.mp3",
  },
  {
    img: manali,
    video: "https://videos.pexels.com/video-files/11469069/11469069-hd_1920_1080_24fps.mp4",
    place: "Manali",
    caption: "Snow-kissed Himalayan trails",
    audio: "https://assets.mixkit.co/active_storage/sfx/2515/2515-preview.mp3",
  },
  {
    img: udaipur,
    video: "https://cdn.pixabay.com/video/2016/12/07/6694-194868587_large.mp4",
    place: "Udaipur",
    caption: "Palaces on still water",
    audio: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_270f49b85a.mp3?filename=calm-water-lake-ambience-6244.mp3",
  },
  {
    img: jaisalmer,
    video: "https://videos.pexels.com/video-files/12119036/12119036-hd_1920_1080_50fps.mp4",
    place: "Jaisalmer",
    caption: "Camel caravans at dusk",
    audio: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_dc39bde60c.mp3?filename=desert-wind-ambience-7126.mp3",
  },
  {
    img: mountabu,
    video: "https://videos.pexels.com/video-files/18840250/18840250-hd_1920_1080_30fps.mp4",
    place: "Mount Abu",
    caption: "Mist over Aravalli hills",
    audio: "https://assets.mixkit.co/active_storage/sfx/1216/1216-preview.mp3",
  },
];

const TARGET_VOLUME = 0.04;
const FADE_MS = 2200;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [muted, setMuted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const [videoFailed, setVideoFailed] = useState<Record<number, boolean>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimer = useRef<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 7500);
    return () => clearInterval(id);
  }, []);

  // Fade helper
  const fadeTo = (target: number) => {
    const el = audioRef.current;
    if (!el) return;
    if (fadeTimer.current) window.clearInterval(fadeTimer.current);
    const start = el.volume;
    const startTime = performance.now();
    fadeTimer.current = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - startTime) / FADE_MS);
      el.volume = start + (target - start) * t;
      if (t >= 1) {
        if (fadeTimer.current) window.clearInterval(fadeTimer.current);
        if (target === 0) el.pause();
      }
    }, 40);
  };

  // Unlock audio on first user gesture anywhere on the page
  useEffect(() => {
    if (unlocked) return;
    const unlock = () => {
      setUnlocked(true);
      const el = audioRef.current;
      if (el && !muted) {
        el.src = slides[i].audio;
        el.loop = true;
        el.volume = 0;
        el.play().then(() => fadeTo(TARGET_VOLUME)).catch(() => {});
      }
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("scroll", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true });
    window.addEventListener("scroll", unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("scroll", unlock);
    };
  }, [unlocked, muted, i]);

  // Swap audio source on slide change (with crossfade)
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (muted || !unlocked) return;
    fadeTo(0);
    const t = window.setTimeout(() => {
      el.src = slides[i].audio;
      el.loop = true;
      el.volume = 0;
      el.play().then(() => fadeTo(TARGET_VOLUME)).catch(() => {});
    }, FADE_MS);
    return () => window.clearTimeout(t);
  }, [i, muted, unlocked]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setUnlocked(true);
    const el = audioRef.current;
    if (!el) return;
    if (next) {
      fadeTo(0);
    } else {
      if (!el.src) el.src = slides[i].audio;
      el.loop = true;
      el.volume = 0;
      el.play().then(() => fadeTo(TARGET_VOLUME)).catch(() => {});
    }
  };

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <audio ref={audioRef} preload="none" />

      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {slides[i].video && !videoFailed[i] ? (
            <motion.video
              src={slides[i].video}
              poster={slides[i].img}
              autoPlay
              muted
              loop
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              onError={() => setVideoFailed((p) => ({ ...p, [i]: true }))}
              initial={{ scale: 1.04 }}
              animate={{ scale: 1.1 }}
              transition={{ duration: 14, ease: "linear" }}
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={slides[i].img}
              alt={slides[i].place}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              {...(i === 0 ? { fetchPriority: "high" as const } : {})}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/30" />
        </motion.div>
      </AnimatePresence>

      {/* Mute toggle */}
      <button
        onClick={toggleMute}
        aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
        className="glass absolute right-5 top-24 z-20 flex h-11 w-11 items-center justify-center rounded-full text-white transition-all hover:scale-105 hover:bg-white/20 sm:right-8 sm:top-28"
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>

      <div className="relative z-10 flex h-full flex-col px-6 pt-28 sm:pt-32 md:pt-36 text-center text-white">
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center">
          <div className="flex w-full max-w-5xl flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9 }}
              className="max-w-5xl text-balance font-display text-4xl leading-[1.02] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]"
            >
              Explore <em className="text-gradient-sunset not-italic">Incredible</em> Destinations
              <br className="hidden sm:block" /> With V-Smart <em className="text-gradient-sunset not-italic">Travel</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-5 max-w-2xl text-pretty text-sm text-white/85 sm:mt-6 sm:text-base md:text-lg"
            >
              Discover unforgettable, beautifully curated travel experiences across India — from Goan shores to Himalayan summits.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="mt-8 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row"
            >
              <Link
                to="/packages"
                className="min-h-12 w-full min-w-[220px] rounded-full bg-gradient-sunset px-7 py-3.5 text-center text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.04] sm:w-auto"
              >
                Explore Packages
              </Link>
              <Link
                to="/contact"
                className="glass min-h-12 w-full min-w-[220px] rounded-full px-7 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:w-auto"
              >
                Plan My Trip
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="pointer-events-none pb-16 sm:pb-20 md:pb-24 lg:pb-28">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 sm:gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={slides[i].place}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="max-w-[min(90vw,32rem)] text-center text-white"
              >
                <p className="text-balance font-display text-xl leading-none tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-2xl">
                  {slides[i].place}
                </p>
                <p className="mt-2 text-pretty text-xs italic text-white/75 sm:text-sm">
                  {slides[i].caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-auto flex items-center justify-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1 rounded-full transition-all duration-500 ${idx === i ? "w-10 bg-sunset" : "w-4 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 text-white/70"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
