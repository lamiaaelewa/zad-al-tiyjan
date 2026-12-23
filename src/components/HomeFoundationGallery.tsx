"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { Gallery, type GalleryLabels } from "@/components/motion/Gallery";
import { images } from "@/config/images";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Tabs = Dictionary["homeFoundationPage"]["tabs"];
type TabKey = keyof Tabs;

type Props = { tabs: Tabs; labels: GalleryLabels; children: ReactNode };

/** Category tabs: the panel keeps the same text, the photo grid changes with the tab. */
export function HomeFoundationGallery({ tabs, labels, children }: Props) {
  const [active, setActive] = useState<TabKey>("bedrooms");
  const indicator = useId();

  return (
    <MotionConfig reducedMotion="user">
      <div role="tablist" className="mx-auto grid max-w-full grid-cols-2 gap-1.5 rounded-[32px] sm:flex sm:w-fit sm:flex-wrap sm:justify-center bg-sand p-2">
        {(Object.keys(tabs) as TabKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={key === active}
            onClick={() => setActive(key)}
            className={`relative isolate rounded-full px-2 py-2.5 text-[15px] sm:px-5 font-semibold transition-colors duration-300 ${
              key === active ? "text-lime" : "text-ink hover:bg-white"
            }`}
          >
            {/* The dark highlight slides from the old tab to the new one. */}
            {key === active && (
              <motion.span
                aria-hidden
                layoutId={indicator}
                className="absolute inset-0 -z-10 rounded-full bg-ink"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            {tabs[key]}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-5 rounded-[36px] border border-line bg-white p-3 pt-8 sm:mt-8 sm:p-10">
        {children}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="mt-6 sm:mt-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Gallery
              sources={images.homeFoundation[active]}
              alt={tabs[active]}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 max-sm:[&>:last-child:nth-child(odd)]:col-span-2"
              frame="aspect-[3/2] rounded-2xl bg-sand sm:rounded-3xl"
              labels={labels}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
