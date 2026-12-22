"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";
import { Reveal } from "./Reveal";

export type GalleryLabels = { closeImage: string; previousImage: string; nextImage: string };

type Props = {
  sources: readonly string[];
  /** Alt text; each picture's number is added to it. */
  alt: string;
  /** Classes of the grid. */
  className: string;
  /** Classes of one tile (shape, rounding, border). */
  frame: string;
  columns?: number;
  labels: GalleryLabels;
};

/** Photo grid whose pictures open in a lightbox. */
export function Gallery({ sources, alt, className, frame, columns = 3, labels }: Props) {
  const [index, setIndex] = useState<number | null>(null);

  // Next.js keeps left pages alive: close the lightbox when this one is hidden.
  useLayoutEffect(() => () => setIndex(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className={className}>
        {sources.map((src, i) => (
          <Reveal
            as="button"
            type="button"
            key={src}
            delay={(i % columns) * 0.08}
            onClick={() => setIndex(i)}
            className={`group relative block w-full cursor-zoom-in overflow-hidden ${frame}`}
          >
            {/* unoptimized: serve the original file, with no resizing or recompression */}
            <Image
              src={src}
              alt={`${alt} ${i + 1}`}
              fill
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <Lightbox sources={sources} alt={alt} index={index} setIndex={setIndex} labels={labels} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

type LightboxProps = Pick<Props, "sources" | "alt" | "labels"> & {
  index: number;
  setIndex: (index: number | null) => void;
};

const control =
  "absolute flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-lime hover:text-ink";

function Lightbox({ sources, alt, index, setIndex, labels }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setIndex((index + by + sources.length) % sources.length);

  // A native modal dialog traps focus and returns it to the picture afterwards.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none items-center justify-center border-0 bg-ink/95 p-0 on-dark"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onCancel={(e) => {
        e.preventDefault();
        setIndex(null);
      }}
      onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const rtl = document.documentElement.dir === "rtl";
        step((e.key === "ArrowRight") !== rtl ? 1 : -1);
      }}
    >
      <motion.img
        key={sources[index]}
        src={sources[index]}
        alt={`${alt} ${index + 1}`}
        className="max-h-[82svh] max-w-[92vw] rounded-3xl object-contain"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <button type="button" aria-label={labels.closeImage} onClick={() => setIndex(null)} className={`${control} end-4 top-4`}>
        <FaXmark className="size-5" />
      </button>
      <button type="button" aria-label={labels.previousImage} onClick={() => step(-1)} className={`${control} start-3 bottom-5 sm:bottom-auto`}>
        <FaChevronLeft className="rtl:rotate-180" />
      </button>
      <button type="button" aria-label={labels.nextImage} onClick={() => step(1)} className={`${control} end-3 bottom-5 sm:bottom-auto`}>
        <FaChevronRight className="rtl:rotate-180" />
      </button>
      <p className="absolute bottom-8 font-sans text-sm text-white/80" dir="ltr">
        {index + 1} / {sources.length}
      </p>
    </motion.dialog>
  );
}
