import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { contractingHref, eventHref, exhibitionHref } from "@/lib/routes";

export function OurServices({ t, lang }: { t: Dictionary["services"]; lang: string }) {
  return (
    <section id="services" className="py-12 sm:py-20">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="heading mt-5 max-w-3xl">{t.subtitle}</h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
          {t.items.map((item, i) => (
            <Reveal
              as="article"
              delay={i * 0.12}
              key={item.title}
              className="group lift mx-auto flex w-full sm:max-w-[460px] flex-col rounded-[32px] border border-line bg-white p-3"
            >
              <div className="relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden rounded-[22px] bg-sand">
                <Image src={images.services[i]} alt={item.title} fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute start-3 top-3 rounded-full bg-lime px-3 py-1 font-display text-sm font-bold" dir="ltr">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-3 pt-5 pb-2">
                <h3 className="font-display text-[22px] font-bold leading-tight">{item.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-7 text-mist">{item.text}</p>
                <Link href={[contractingHref(lang), exhibitionHref(lang), eventHref(lang)][i]} className="btn btn-ink mt-6 !justify-between">
                  {t.detailsButton}
                  <FaArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
