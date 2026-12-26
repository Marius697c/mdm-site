import type { ReactNode } from "react";
import { BackgroundVideo } from "./BackgroundVideo";

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  /** Vidéo de fond : à droite du texte sur grand écran, au-dessus sur mobile. */
  video?: { name: string; className?: string; caption?: string };
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, text, video, children }: Props) {
  const spacing = video
    ? "pb-16 pt-[72vw] lg:flex lg:min-h-[calc(100svh-101px)] lg:items-center lg:py-28"
    : "py-20 sm:py-28";
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 text-white ${spacing}`}>
      {video && (
        <div className="absolute inset-x-0 top-0 h-[75vw] lg:h-full">
          <BackgroundVideo name={video.name} caption={video.caption} className={`video-fade ${video.className ?? ""}`} />
        </div>
      )}
      <div className="container-page relative">
        <div className={video ? "lg:max-w-[46%]" : undefined}>
          <p className="eyebrow !text-cyan-300">{eyebrow}</p>
          <h1 className="h1 max-w-3xl">{title}</h1>
          <p className="lead mt-6 !text-navy-100">{text}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
