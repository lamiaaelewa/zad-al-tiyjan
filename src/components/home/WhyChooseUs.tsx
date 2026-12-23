import { Reveal } from "@/components/motion/Reveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

const cardStyle = ["bg-lime text-ink", "bg-white text-ink", "bg-teal text-white"];

export function WhyChooseUs({ t }: { t: Dictionary["whyChooseUs"] }) {
  return (
    <section className="py-6 sm:px-5 sm:py-10">
      <div className="on-dark mx-auto max-w-[1400px] rounded-[40px] bg-ink py-12 sm:py-16 text-white lg:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-40 lg:self-start">
              <h2 className="heading">{t.title}</h2>
              <span aria-hidden className="mt-6 block h-1.5 w-20 rounded-full bg-lime" />
            </Reveal>

            <ol>
              {t.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={0.08 * i} className="flex gap-4 border-t border-white/12 py-5 sm:py-7 sm:gap-8">
                  <span className="font-display text-3xl font-bold text-lime sm:text-4xl" dir="ltr">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-white/70">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid gap-3 sm:mt-14 sm:gap-4 md:grid-cols-3">
            {t.cards.map((card, i) => (
              <Reveal delay={i * 0.12} key={card.title} className={`lift flex flex-col justify-between gap-3 rounded-[28px] p-6 sm:min-h-[230px] sm:gap-8 sm:p-7 ${cardStyle[i]}`}>
                <h3 className="font-display text-[26px] font-bold">{card.title}</h3>
                <p className="text-[15px] font-medium leading-7">{card.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
