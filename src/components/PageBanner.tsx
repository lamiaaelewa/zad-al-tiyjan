import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/motion/Parallax";
import { images } from "@/config/images";

type Props = {
  title: string;
  homeLabel?: string;
  homeHref?: string;
  current?: string;
  /** A sentence under the title. */
  intro?: string;
  /** Background photo; defaults to the service banner. */
  image?: string;
};

/** Inset photo panel with the page title, breadcrumb or intro. */
export function PageBanner({ title, homeLabel, homeHref, current, intro, image = images.serviceBanner }: Props) {
  return (
    <div className="max-sm:-mt-[88px] sm:px-5">
      <div className="on-dark relative mx-auto flex min-h-[360px] max-w-[1400px] items-end overflow-hidden rounded-[32px] bg-ink max-sm:min-h-[380px] max-sm:rounded-t-none text-white">
        <Parallax>
          <Image src={image} alt="" fill preload unoptimized className="object-cover object-[center_35%] opacity-60" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
        <div className="wrap relative pb-8 pt-36 sm:pt-24 sm:pb-14">
          {homeHref && (
            <p className="enter inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold backdrop-blur">
              <Link href={homeHref} className="text-lime hover:underline">
                {homeLabel}
              </Link>
              <span aria-hidden className="text-white/40">
                /
              </span>
              <span>{current}</span>
            </p>
          )}
          <h1 className="enter heading mt-4 max-w-3xl [animation-delay:0.1s]">{title}</h1>
          {intro && <p className="enter mt-4 max-w-2xl text-[16px] leading-7 text-white/80 [animation-delay:0.2s]">{intro}</p>}
          <span aria-hidden className="mt-6 block h-1.5 w-20 rounded-full bg-lime" />
        </div>
      </div>
    </div>
  );
}
