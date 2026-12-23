import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/RichText";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { images } from "@/config/images";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav, localHref } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { aboutPage } = await getDictionary(lang);
  return { title: aboutPage.title };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.aboutPage;

  const paragraphs = (list: string[]) =>
    list.map((p) => (
      <p key={p}>
        <RichText text={p} />
      </p>
    ));

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-12 sm:pb-20 lg:pb-28">
        <PageBanner title={t.title} homeLabel={t.breadcrumbHome} homeHref={localHref(lang, "home")} current={t.title} />

        <div className="wrap mt-10 grid items-start gap-8 sm:mt-16 sm:gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Reveal as="section" from="start">
            <h2 className="heading flex items-center gap-3">
              <span aria-hidden>🌍</span> {t.valuesTitle}
            </h2>
            <p className="mt-4 text-[16px] leading-7 sm:mt-5 sm:leading-8 text-mist">{t.valuesIntro}</p>

            <ul className="mt-6 space-y-3 sm:mt-8">
              {t.values.map((v, i) => (
                <Reveal as="li" delay={i * 0.1} key={v.title} className="lift flex gap-4 rounded-[28px] border border-line bg-white p-4 sm:gap-5 sm:p-6">
                  <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-lime text-[20px]">
                    {v.icon}
                  </span>
                  <div>
                    <h3 className="font-display text-[20px] font-bold">{v.title}</h3>
                    <p className="mt-1 text-[15px] leading-7 text-mist">{v.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" from="end" className="on-dark rounded-[32px] bg-ink px-5 py-8 text-[16px] leading-7 sm:py-10 sm:leading-8 text-white/80 sm:px-10">
            <Image {...images.brand.logo} alt={dict.common.logoAlt} className="logo-light mx-auto h-auto w-full max-w-[180px] sm:max-w-[240px]" />
            <div className="mt-8 space-y-6">{paragraphs(t.company)}</div>
            <div className="mt-10 space-y-6 border-t border-white/15 pt-10">{paragraphs(t.vision)}</div>
          </Reveal>
        </div>

        <div className="wrap mt-12 grid items-center gap-3 sm:mt-20 sm:gap-10 lg:grid-cols-2">
          <Reveal from="start">
            <Image {...images.aboutMessage} alt="" unoptimized className="h-auto w-full rounded-[32px]" />
          </Reveal>
          <Reveal as="section" from="end" className="rounded-[32px] bg-lime p-6 sm:p-10">
            <h2 className="heading">{t.messageTitle}</h2>
            <div className="mt-4 space-y-5 text-[16px] font-medium leading-7 sm:mt-6 sm:space-y-6 sm:leading-8">{paragraphs(t.message)}</div>
          </Reveal>
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
