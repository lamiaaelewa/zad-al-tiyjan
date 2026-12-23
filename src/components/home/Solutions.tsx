import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { boothIndustryHref, theatresHref, eventPlanningHref, groupActivitiesHref, avSystemHref, hospitalityHref, ledScreensHref, eventOpeningsHref, exhibitionConferencesHref, internationalEventsHref, seminarsHref, standProductionHref } from "@/lib/routes";

export function Solutions({ t, lang }: { t: Dictionary["solutions"]; lang: string }) {
  /** Detail pages, in the same order as the cards. */
  const pages = [
    internationalEventsHref(lang),
    seminarsHref(lang),
    exhibitionConferencesHref(lang),
    boothIndustryHref(lang),
    standProductionHref(lang),
    eventOpeningsHref(lang),
    ledScreensHref(lang),
    avSystemHref(lang),
    hospitalityHref(lang),
    groupActivitiesHref(lang),
    theatresHref(lang),
    eventPlanningHref(lang),
  ];

  return (
    <section className="py-12 sm:py-20">
      <div className="wrap">
        <div className="grid items-end gap-4 sm:gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal as="h2" className="heading max-w-xl">
            {t.title}
          </Reveal>
          <Reveal as="p" delay={0.1} className="text-[16px] leading-7 text-mist sm:leading-8">
            {t.subtitle}
          </Reveal>
        </div>

        <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((title, i) => (
            <Reveal
              as="article"
              key={title}
              delay={(i % 3) * 0.1}
              className="on-dark group lift relative aspect-[16/10] overflow-hidden rounded-[28px] bg-ink text-white sm:aspect-[5/6]"
            >
              <Image
                src={images.solutions[i].src}
                style={{ objectPosition: images.solutions[i].position }}
                unoptimized
                alt={title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
              <span className="absolute start-4 top-4 rounded-full bg-white px-3 py-1 font-display text-sm font-bold text-ink" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <h3 className="font-display text-[20px] font-bold leading-snug">{title}</h3>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:-rotate-45 rtl:group-hover:rotate-45">
                  <FaArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </span>
              </div>
              {pages[i] && <Link href={pages[i]} aria-label={title} className="absolute inset-0 z-10 rounded-[28px]" />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
