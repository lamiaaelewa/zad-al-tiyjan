import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { RichText } from "@/components/RichText";

export function Vision2030({ t, logoAlt }: { t: Dictionary["vision2030"]; logoAlt: string }) {
  return (
    <section className="pt-6 pb-12 sm:px-5 sm:pt-10 sm:pb-20">
      <div className="on-dark mx-auto max-w-[1400px] overflow-hidden rounded-[40px] bg-gradient-to-br from-petrol via-petrol to-teal pt-12 pb-4 sm:py-16 text-white lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="heading text-lime">{t.title}</h2>
            <div className="mt-5 space-y-5 text-[16px] leading-7 sm:mt-8 sm:space-y-6 sm:leading-8 text-white/85">
              {t.paragraphs.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal from="end" delay={0.2} className="flex items-center justify-center gap-6 rounded-[28px] border border-white/15 bg-ink/40 p-6 sm:flex-col sm:gap-10 sm:p-10">
            <Image {...images.brand.vision2030Logo} alt={t.logoAlt} unoptimized className="h-auto w-[45%] sm:w-52" />
            <span aria-hidden className="h-16 w-px bg-white/25 sm:h-px sm:w-24" />
            <Image {...images.brand.logo} alt={logoAlt} className="logo-light h-auto w-[36%] sm:w-36" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
