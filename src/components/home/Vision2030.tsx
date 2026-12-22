import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { RichText } from "@/components/RichText";

export function Vision2030({ t, logoAlt }: { t: Dictionary["vision2030"]; logoAlt: string }) {
  return (
    <section className="px-3 pt-10 pb-20 sm:px-5">
      <div className="on-dark mx-auto max-w-[1400px] overflow-hidden rounded-[40px] bg-gradient-to-br from-petrol via-petrol to-teal py-16 text-white lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="heading text-lime">{t.title}</h2>
            <div className="mt-8 space-y-6 text-[16px] leading-8 text-white/85">
              {t.paragraphs.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal from="end" delay={0.2} className="flex flex-col items-center justify-center gap-10 rounded-[28px] border border-white/15 bg-ink/40 p-10">
            <Image {...images.brand.vision2030Logo} alt={t.logoAlt} unoptimized className="h-auto w-52" />
            <span aria-hidden className="h-px w-24 bg-white/25" />
            <Image {...images.brand.logo} alt={logoAlt} className="logo-light h-auto w-36" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
