"use client";

import { Pause, Play } from "lucide-react";
import { btnIcon, caption, iconGlyph } from "./ui";
import { useEffect, useRef, useState } from "react";

export function CinematicLandscapeVideo({
  className = "",
}: {
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setRevealed(entry?.isIntersecting ?? false);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!revealed || reduceMotion || userPaused.current) {
      if (!video.paused) video.pause();
      return;
    }

    if (!video.getAttribute("src")) {
      video.src = "/videos/Yunnan.mp4";
      video.load();
    }

    void video.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  }, [revealed, reduceMotion]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPaused.current = false;
      if (!video.getAttribute("src")) {
        video.src = "/videos/Yunnan.mp4";
        video.load();
      }
      void video.play().then(
        () => setPlaying(true),
        () => setPlaying(false)
      );
      return;
    }

    userPaused.current = true;
    video.pause();
    setPlaying(false);
  }

  return (
    <section
      id="life-in-motion"
      ref={sectionRef}
      className={`scroll-mt-8 min-w-0 max-w-full ${className}`}
      aria-labelledby="yunnan-video-caption"
    >
      <figure data-keep-clear className="w-full min-w-0 max-w-full">
        <div className="relative aspect-video w-full max-w-full overflow-hidden rounded-2xl bg-foreground/10 shadow-[0_22px_44px_-24px_rgba(43,39,35,0.45)] ring-1 ring-foreground/10">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            poster="/videos/yunnan-still.jpg"
            muted
            loop
            playsInline
            preload="none"
            aria-label="Moments from Yunnan, China"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <button
            type="button"
            onClick={togglePlayback}
            aria-pressed={playing}
            aria-label={playing ? "Pause film" : "Play film"}
            className={`${btnIcon} absolute right-3 bottom-3 border-white/50 bg-ivory/88 backdrop-blur-md hover:bg-ivory`}
          >
            {playing ? (
              <Pause className={iconGlyph} strokeWidth={1.75} aria-hidden />
            ) : (
              <Play className={iconGlyph} strokeWidth={1.75} aria-hidden />
            )}
          </button>
        </div>
        <figcaption
          id="yunnan-video-caption"
          className={`${caption} mt-3 block md:mt-4`}
        >
          Moments from Yunnan, China.
        </figcaption>
      </figure>
    </section>
  );
}
