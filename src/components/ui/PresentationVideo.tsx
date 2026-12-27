"use client";

import { useRef, useState } from "react";

type Props = {
  /** Nom du fichier dans /public/videos, sans extension. L'affiche commune est presentation.jpg. */
  name: string;
  /** Décrit la vidéo pour les lecteurs d'écran. */
  label: string;
  playLabel: string;
  duration: string;
};

/** Vidéo de présentation avec son : ne se charge qu'au clic, puis affiche les commandes du navigateur. */
export function PresentationVideo({ name, label, playLabel, duration }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    ref.current?.focus();
    ref.current?.play().catch(() => {});
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy-950 shadow-soft">
      <video
        ref={ref}
        src={`/videos/${name}.mp4`}
        poster="/videos/presentation.jpg"
        controls={started}
        playsInline
        preload="none"
        aria-label={label}
        tabIndex={started ? 0 : -1}
        className="h-full w-full"
      />
      {!started && (
        <button type="button" onClick={start} className="group absolute inset-0 flex items-end p-4 text-left sm:p-8">
          <span className="flex items-center gap-3 rounded-full bg-cyan-400 py-2 pl-2 pr-5 font-semibold text-navy-950 transition-colors group-hover:bg-cyan-300 sm:gap-4 sm:py-3 sm:pl-3 sm:pr-7 sm:text-lg">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 text-white sm:h-12 sm:w-12">
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 fill-current sm:h-5 sm:w-5"><path d="M4 2l10 6-10 6z" /></svg>
            </span>
            {playLabel}
            <span className="font-medium">{duration}</span>
          </span>
        </button>
      )}
    </div>
  );
}
