"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { MachineViewer } from "./MachineViewer";

/** Ouverture de la page machine : la vidéo d'abord, puis le choix de voir la machine en 3D. */
export function MachineIntro() {
  const t = useTranslations("Machine");
  const [open, setOpen] = useState(false);
  const viewer = useRef<HTMLElement>(null);

  function showViewer() {
    viewer.current?.scrollIntoView();
    viewer.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (open) showViewer();
  }, [open]);

  return (
    <>
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        text={t("hero.text")}
        video={{ name: "machine-tubes", caption: t("hero.videoCaption") }}
      >
        <button type="button" onClick={() => (open ? showViewer() : setOpen(true))} className="btn-primary appear-late mt-10">
          {t("hero.view3d")}
        </button>
      </PageHero>

      {open && (
        <section ref={viewer} tabIndex={-1} aria-label={t("viewer.label")} className="section scroll-mt-10 focus:outline-none">
          <div className="container-page"><MachineViewer /></div>
        </section>
      )}
    </>
  );
}
