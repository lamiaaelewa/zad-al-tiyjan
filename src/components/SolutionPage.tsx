import { ContactSection } from "@/components/ContactSection";
import { Gallery } from "@/components/motion/Gallery";
import { Reveal } from "@/components/motion/Reveal";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buildNav } from "@/lib/routes";

type Props = {
  lang: string;
  dict: Dictionary;
  /** Text of this solution. */
  t: Dictionary["internationalEvents"];
  gallery: readonly string[];
  projects: readonly string[];
};

/** Layout of a "Comprehensive Solutions" detail page. */
export function SolutionPage({ lang, dict, t, gallery, projects }: Props) {
  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-16">
        <div className="px-3 sm:px-5">
          <div className="on-dark relative mx-auto flex min-h-[260px] max-w-[1400px] items-end overflow-hidden rounded-[32px] bg-gradient-to-br from-ink via-petrol to-teal text-white">
            <span aria-hidden className="absolute -end-16 -top-24 size-72 rounded-full border-[36px] border-lime/80" />
            <div className="wrap relative pt-20 pb-10">
              <h1 className="enter heading max-w-3xl">{t.title}</h1>
              <span aria-hidden className="mt-6 block h-1.5 w-20 rounded-full bg-lime" />
            </div>
          </div>
        </div>

        <div className="wrap mt-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
            <h2 className="enter font-display text-[26px] font-bold leading-snug [animation-delay:0.15s] sm:text-[32px]">{t.heading}</h2>
            <p className="enter text-[17px] leading-8 text-mist [animation-delay:0.25s]">{t.intro}</p>
          </div>

          <div className="mt-12 rounded-[28px] border border-line bg-white p-6 sm:p-10">
            <Reveal as="h3" className="font-display text-[22px] font-bold">
              {t.includeTitle}
            </Reveal>
            <Reveal as="p" className="mt-5 text-[16px] leading-9 whitespace-pre-wrap">
              {t.includeText}
            </Reveal>
          </div>

          <Gallery sources={gallery} alt={t.title} columns={2} className="mt-5 grid gap-5 sm:grid-cols-2" frame="aspect-[3/2] rounded-[28px] bg-sand" labels={dict.common} />

          <Reveal as="h3" className="heading mt-20">
            {dict.projectsDelivered.title}
          </Reveal>
          <Reveal as="p" className="mt-4 max-w-2xl text-[16px] leading-8 text-mist">
            {dict.projectsDelivered.text}
          </Reveal>

          <Gallery sources={projects} alt={dict.projectsDelivered.title} className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3" frame="aspect-[218/147] rounded-2xl bg-sand" labels={dict.common} />

          <ContactSection t={dict.contactSection} />
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
