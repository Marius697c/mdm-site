import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/page-metadata";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { Section } from "@/components/ui/Section";
import { Steps } from "@/components/ui/Steps";
import { CardGrid } from "@/components/ui/CardGrid";
import { PresentationVideo } from "@/components/ui/PresentationVideo";
import { MachineIllustration } from "@/components/ui/MachineIllustration";

type Item = { title: string; text: string };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return buildMetadata((await params).locale, "home");
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const tc = await getTranslations("Common");

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 text-white">
        <BackgroundVideo name="accueil-sang" className="opacity-60 brightness-50 saturate-150" />
        <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="eyebrow !text-cyan-300">{t("hero.eyebrow")}</p>
            <h1 className="h1">{t("hero.title")}</h1>
            <p className="lead mt-6 !text-navy-100">{t("hero.text")}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href={{ pathname: "/contact", query: { profile: "investor" } }} className="btn-primary">{t("hero.investor")}</Link>
              <Link href={{ pathname: "/contact", query: { profile: "pharmacist" } }} className="btn-secondary">{t("hero.pharmacist")}</Link>
            </div>
          </div>
          <MachineIllustration alt={t("hero.visualAlt")} />
        </div>
      </section>

      <Section id="problem" eyebrow={t("problem.eyebrow")} title={t("problem.title")} text={t("problem.text")}>
        <CardGrid items={t.raw("problem.items") as Item[]} />
      </Section>

      <Section id="solution" tone="soft" eyebrow={t("solution.eyebrow")} title={t("solution.title")} text={t("solution.text")}>
        <Steps items={t.raw("solution.steps") as Item[]} label={t("solution.stepLabel")} />
      </Section>

      <Section id="video" eyebrow={t("video.eyebrow")} title={t("video.title")}>
        <PresentationVideo name={`presentation-${locale}`} label={t("video.label")} playLabel={tc("playVideo")} duration={t("video.duration")} />
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/machine" className="btn-dark">{tc("discoverMachine")}</Link>
          <Link href="/mdiag" className="btn-dark">{tc("discoverApp")}</Link>
        </div>
      </Section>
    </>
  );
}
