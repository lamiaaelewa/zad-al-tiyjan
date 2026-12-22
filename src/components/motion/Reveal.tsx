"use client";

import { animate, inView } from "motion/react";
import { useLayoutEffect, useRef, type ElementType, type FormEvent, type HTMLAttributes } from "react";

type Props = Omit<HTMLAttributes<HTMLElement>, "onSubmit"> & {
  /** For as="button" and as="form". */
  type?: "button" | "submit";
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
  as?: ElementType;
  /** Where the element comes from. "start"/"end" follow the text direction (LTR or RTL). */
  from?: "up" | "start" | "end";
  /** Seconds; use it to make siblings appear one after another. */
  delay?: number;
};

/**
 * Reveals its element when it scrolls into view.
 * The server HTML is always visible: only elements still below the screen are hidden, by script,
 * so nothing stays invisible if JavaScript or the animation fails.
 */
export function Reveal({ as: Tag = "div", from = "up", delay = 0, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const clear = () => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
    };
    const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    const x = from === "up" ? 0 : (from === "start" ? -32 : 32) * dir;
    const hidden = `translate3d(${x}px, ${from === "up" ? 24 : 0}px, 0)`;

    el.style.opacity = "0";
    el.style.transform = hidden;

    let controls: ReturnType<typeof animate> | undefined;
    const stop = inView(
      el,
      () => {
        try {
          controls = animate(
            el,
            { opacity: [0, 1], transform: [hidden, "translate3d(0px, 0px, 0)"] },
            { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
          );
          controls.then(() => requestAnimationFrame(clear), clear);
        } catch {
          clear();
        }
      },
      { amount: "some", margin: "0px 0px -24px 0px" },
    );

    return () => {
      stop();
      controls?.stop();
      clear();
    };
  }, [from, delay]);

  return (
    <Tag ref={ref} data-reveal="" {...rest}>
      {children}
    </Tag>
  );
}
