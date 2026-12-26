"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type Props = {
  /** Nom du fichier dans /public/videos, sans extension (.mp4 et .jpg requis). */
  name: string;
  /** Classes appliquées à la vidéo (cadrage, fondu, opacité). */
  className?: string;
  /** Précise ce que montre la vidéo quand elle sert d'illustration. */
  caption?: string;
};

/**
 * Vidéo décorative muette, en boucle, qui remplit son parent (position: relative).
 * Elle ne se charge et ne tourne que lorsqu'elle est visible, et reste en pause
 * si l'utilisateur a demandé moins d'animations.
 */
export function BackgroundVideo({ name, className = "", caption }: Props) {
  const t = useTranslations("Common");
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!pausedByUser.current) video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <video
        ref={ref}
        src={`/videos/${name}.mp4`}
        poster={`/videos/${name}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-3">
        {caption && <p className="rounded-full bg-navy-950/70 px-3 py-1.5 text-xs text-white">{caption}</p>}
        <button
          type="button"
          onClick={toggle}
          aria-label={t(playing ? "pauseVideo" : "playVideo")}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-950/70 text-white transition-colors hover:bg-navy-800"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 fill-current">
            {playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
          </svg>
        </button>
      </div>
    </>
  );
}
