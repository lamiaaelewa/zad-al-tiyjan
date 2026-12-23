"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { locales, localeInfo, type Locale } from "@/i18n/config";
import { ArabFlag, UkFlag } from "@/components/icons";

const flags: Record<Locale, typeof UkFlag> = { en: UkFlag, ar: ArabFlag };
/** Order of the list in the popup. */
const order: Locale[] = ["ar", "en"];

type Props = { lang: string; label: string; closeLabel: string };

/** Flag button in the top bar; opens a small centred list of languages over a dimmed page. */
export function LanguageSwitcher({ lang, label, closeLabel }: Props) {
  const [open, setOpen] = useState(false);
  const current = locales.find((l) => l === lang) ?? "en";
  const Flag = flags[current];

  // Next.js keeps left pages alive: close the popup when this one is hidden.
  useLayoutEffect(() => () => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 py-2 text-[13px] font-semibold text-white transition-colors hover:text-lime"
      >
        <Flag className="h-[14px] w-[21px] rounded-[3px]" />
        <span>{localeInfo[current].label}</span>
        <span className="text-[9px]" aria-hidden>
          ▼
        </span>
      </button>
      <AnimatePresence>
        {open && <Popup current={current} label={label} closeLabel={closeLabel} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function Popup({ current, label, closeLabel, onClose }: { current: Locale; label: string; closeLabel: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  /** Same page in another language: swap the first path segment. */
  const switchTo = (target: Locale) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + pathname.replace(/^\/[^/]+/, `/${target}`);

  return (
    <motion.dialog
      ref={ref}
      aria-label={label}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none items-center justify-center border-0 bg-ink/80 p-0 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <ul dir="ltr" className="w-[220px] space-y-1 rounded-3xl bg-paper p-3 text-[15px] font-semibold text-ink shadow-2xl">
        {order.map((l) => {
          const Flag = flags[l];
          return (
            <li key={l}>
              {/* A full page load, so direction and fonts switch cleanly. */}
              <a
                href={switchTo(l)}
                hrefLang={l}
                aria-current={l === current ? "true" : undefined}
                onClick={l === current ? (e) => (e.preventDefault(), onClose()) : undefined}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors ${l === current ? "bg-ink text-lime" : "hover:bg-sand"}`}
              >
                <Flag className="h-4 w-6 rounded-[3px]" />
                {localeInfo[l].label}
              </a>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={onClose} className="sr-only">
        {closeLabel}
      </button>
    </motion.dialog>
  );
}
