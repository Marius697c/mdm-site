import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/page-metadata";
import { MACHINE_DIMENSIONS_CM } from "@/lib/site";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { Section } from "@/components/ui/Section";
import { CardGrid } from "@/components/ui/CardGrid";
import { SafeImage } from "@/components/ui/SafeImage";
import { MachineIntro } from "@/components/machine/MachineIntro";

type Item = { title: string; text: string; tag?: string };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return buildMetadata((await params).locale, "machine");
}

export default async function MachinePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Machine");
  const tc = await getTranslations("Common");
  const alts = t.raw("gallery.alts") as string[];
  const tests = t.raw("detects.items") as Item[];
  const otherTests = tests.slice(0, -1);
  const bacteria = tests[tests.length - 1];
  const { length, width, height } = MACHINE_DIMENSIONS_CM;
  const specs = [
    [t("specs.length"), length],
    [t("specs.width"), width],
    [t("specs.height"), height],
  ] as const;

  return (
    <>
      <MachineIntro />

      <Section id="detects" tone="soft" eyebrow={t("detects.eyebrow")} title={t("detects.title")} text={t("detects.text")}>
        <CardGrid items={otherTests} />
        <article className="card mt-6 grid overflow-hidden border-t-4 border-t-cyan-400 !p-0 md:grid-cols-2">
          <div className="relative aspect-video md:aspect-auto md:min-h-[320px]">
            <BackgroundVideo name="test-culture" caption={t("detects.videoCaption")} className="object-[25%_50%]" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            {bacteria.tag && <p className="mb-2 text-sm font-semibold text-navy-500">{bacteria.tag}</p>}
            <h3 className="text-2xl font-bold">{bacteria.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-navy-700">{bacteria.text}</p>
          </div>
        </article>
      </Section>

      <Section id="gallery" eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} text={t("gallery.text")}>
        <ul className="grid gap-5 sm:grid-cols-2">
          {alts.map((alt, i) => (
            <li key={alt} className="overflow-hidden rounded-2xl shadow-soft">
              <SafeImage src={`/images/machine-${i + 1}.jpg`} alt={alt} placeholderLabel={tc("placeholderImage")} className="aspect-[4/3] w-full" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="specs" tone="dark" eyebrow={t("specs.eyebrow")} title={t("specs.title")}>
        <dl className="grid gap-6 sm:grid-cols-3">
          {specs.map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/15">
              <dt className="text-sm font-semibold uppercase tracking-widest text-cyan-300">{label}</dt>
              <dd className="mt-2 text-4xl font-extrabold">{value} <span className="text-xl font-semibold text-navy-200">{t("specs.unit")}</span></dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-navy-200">{t("specs.note")}</p>
      </Section>
    </>
  );
}
