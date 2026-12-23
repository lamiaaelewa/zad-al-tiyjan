import { Parallax } from "@/components/motion/Parallax";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section className="max-sm:-mt-[88px] sm:px-5 laptop:px-0">
      <div className="on-dark relative mx-auto flex h-[calc(100svh-136px)] max-h-[860px] min-h-[500px] max-w-[1400px] items-end overflow-hidden rounded-[32px] max-sm:h-[calc(100svh-36px)] max-sm:max-h-none max-sm:min-h-[520px] max-sm:rounded-t-none bg-ink text-white laptop:h-[calc(100svh-132px)] laptop:max-h-none laptop:min-h-[420px] laptop:max-w-none laptop:rounded-none">
        <Parallax>
          <video
            className="absolute inset-0 size-full object-cover"
            src={images.hero.video}
            poster={images.hero.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />

        <div className="wrap relative pb-20 sm:pb-14 lg:pb-20 laptop:pb-[min(5rem,9svh)]">
          <h1 className="font-display font-bold tracking-tight">
            <span className="enter inline-block rounded-full bg-lime px-4 py-1.5 text-[15px] text-ink sm:text-lg">{t.lineOne}</span>
            <span className="enter mt-4 block max-w-4xl text-[min(13.5vw,72px)] leading-[1.04] [animation-delay:0.15s] sm:text-7xl lg:text-[92px] laptop:text-[min(92px,11svh)]">
              {t.lineTwo}
            </span>
          </h1>
          <p className="enter mt-5 max-w-2xl border-s-4 border-lime ps-4 text-[17px] leading-7 sm:mt-6 text-white/85 [animation-delay:0.3s] sm:text-2xl sm:leading-10">
            {t.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
