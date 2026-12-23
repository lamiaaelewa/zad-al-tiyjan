import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { PageBanner } from "@/components/PageBanner";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/RichText";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buildNav, contractingHref, eventHref, exhibitionHref, localHref } from "@/lib/routes";

type Props = {
  lang: string;
  dict: Dictionary;
  /** Title, intro and sections of this service. */
  t: Dictionary["contracting"];
  /** Draw the thin rule between the intro and the first section. */
  divider?: boolean;
};

/** Layout shared by the service detail pages. */
export function ServicePage({ lang, dict, t, divider = false }: Props) {
  /** Sidebar links, same order as dict.serviceSidebar.items. */
  const sidebarHrefs = [
    contractingHref(lang),
    eventHref(lang),
    exhibitionHref(lang),
    localHref(lang, "homeFoundation"),
  ];

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-12 sm:pb-20">
        <PageBanner title={t.title} homeLabel={t.breadcrumbParent} homeHref={localHref(lang, "services")} current={t.title} />

        <div className="wrap mt-10 grid gap-8 sm:mt-14 sm:gap-10 lg:grid-cols-[1fr_320px] lg:gap-14">
          <article>
            <p className="enter font-display text-[17px] leading-[1.8] [animation-delay:0.25s] sm:text-[22px] sm:leading-10">{t.intro}</p>

            <div className={`mt-8 space-y-3 sm:mt-12 sm:space-y-4 ${divider ? "border-t border-line pt-8 sm:pt-12" : ""}`}>
              {t.sections.map((section, i) => (
                <Reveal as="section" key={section.title} className="rounded-[28px] border border-line bg-white p-5 sm:p-8">
                  <span className="font-display text-sm font-bold text-teal" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-[21px] font-bold leading-snug sm:text-[24px] sm:leading-normal">{section.title}</h2>
                  <p className="mt-2 text-[15px] leading-7 sm:mt-3 sm:leading-8 text-mist">
                    <RichText text={section.text} />
                  </p>
                </Reveal>
              ))}
            </div>
          </article>

          <Reveal as="aside" from="end">
            <div className="on-dark rounded-[28px] bg-ink p-6 text-white lg:sticky lg:top-40">
              <h2 className="font-display text-xl font-bold">{dict.serviceSidebar.title}</h2>
              <ul className="mt-4">
                {dict.serviceSidebar.items.map((label, i) => (
                  <li key={label} className="border-t border-white/12">
                    <Link href={sidebarHrefs[i]} className="group flex items-center justify-between gap-3 py-4 text-[15px] font-semibold transition-colors hover:text-lime">
                      {label}
                      <FaArrowRight className="size-3.5 shrink-0 text-lime transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
