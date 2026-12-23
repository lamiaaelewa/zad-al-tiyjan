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

/** Splits "🌍 One. 🎯 Two." or "• One • Two" before each symbol, so phones can show one item per line. */
function includeParts(text: string) {
  return text.split(/(?=•|\p{Extended_Pictographic})/u);
}

/** Layout of a "Comprehensive Solutions" detail page. */
export function SolutionPage({ lang, dict, t, gallery, projects }: Props) {
  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-12 sm:pb-16">
        <div className="max-sm:-mt-[88px] sm:px-5">
          <div className="on-dark relative mx-auto flex min-h-[260px] max-w-[1400px] items-end overflow-hidden rounded-[32px] max-sm:rounded-t-none bg-gradient-to-br from-ink via-petrol to-teal text-white">
            <span aria-hidden className="absolute -end-14 -top-8 size-48 rounded-full border-[24px] sm:-end-16 sm:-top-24 sm:size-72 sm:border-[36px] border-lime/80" />
            <div className="wrap relative pt-44 pb-8 sm:pt-20 sm:pb-10">
              <h1 className="enter heading max-w-3xl">{t.title}</h1>
              <span aria-hidden className="mt-6 block h-1.5 w-20 rounded-full bg-lime" />
            </div>
          </div>
        </div>

        <div className="wrap mt-10 sm:mt-14">
          <div className="grid gap-4 sm:gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
            <h2 className="enter font-display text-[23px] font-bold leading-snug [animation-delay:0.15s] sm:text-[32px]">{t.heading}</h2>
            <p className="enter text-[16px] leading-7 text-mist sm:text-[17px] sm:leading-8 [animation-delay:0.25s]">{t.intro}</p>
          </div>

          <div className="mt-8 rounded-[28px] border border-line bg-white p-5 sm:mt-12 sm:p-10">
            <Reveal as="h3" className="font-display text-[22px] font-bold">
              {t.includeTitle}
            </Reveal>
            <Reveal as="p" className="mt-4 text-[15px] leading-7 whitespace-pre-wrap max-sm:space-y-3 sm:mt-5 sm:text-[16px] sm:leading-9">
              {includeParts(t.includeText).map((part) => (
                <span key={part} className="max-sm:block">
                  {part}
                </span>
              ))}
            </Reveal>
          </div>

          <Gallery sources={gallery} alt={t.title} columns={2} className="mt-3 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-5" frame="aspect-[3/2] rounded-[28px] bg-sand" labels={dict.common} />

          <Reveal as="h3" className="heading mt-14 sm:mt-20">
            {dict.projectsDelivered.title}
          </Reveal>
          <Reveal as="p" className="mt-3 max-w-2xl text-[16px] leading-7 sm:mt-4 sm:leading-8 text-mist">
            {dict.projectsDelivered.text}
          </Reveal>

          <Gallery sources={projects} alt={dict.projectsDelivered.title} className="mt-6 grid grid-cols-2 sm:mt-9 gap-3 md:grid-cols-3" frame="aspect-[218/147] rounded-2xl bg-sand" labels={dict.common} />

          <ContactSection t={dict.contactSection} />
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
