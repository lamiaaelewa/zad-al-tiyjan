import Image from "next/image";
import { FaCheck, FaRegEnvelope } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const galleryShape = [
  "h-[240px] sm:h-[380px]", // shortest, sits lowest
  "h-[300px] sm:h-[470px]",
  "h-[360px] sm:h-[560px]", // tallest
];

export function AboutIntro({ t }: { t: Dictionary["about"] }) {
  return (
    <section className="overflow-hidden py-14 sm:py-20 lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal from="start">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="heading mt-6">{t.title}</h2>
          <p className="mt-5 max-w-xl text-[16px] leading-7 sm:mt-6 sm:text-[17px] sm:leading-8 text-mist">{t.text}</p>

          <ul className="mt-8 border-t border-line">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-4 border-b border-line py-4 font-display text-[17px] font-semibold">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lime">
                  <FaCheck className="size-3" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <a href={`mailto:${site.email}`} className="btn btn-ink mt-8">
            <FaRegEnvelope className="size-4" aria-hidden />
            {site.email}
          </a>
        </Reveal>

        <div className="grid grid-cols-3 items-end gap-3">
          {images.about.gallery.map((src, i) => (
            <Reveal key={src} delay={i * 0.12} className={`group relative overflow-hidden rounded-full ${galleryShape[i]}`}>
              {/* unoptimized: serve the original file, with no resizing or recompression */}
              <Image src={src} alt="" fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
