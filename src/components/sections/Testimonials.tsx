import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { cn } from "@/utils/cn";

const AUTO_MS = 7000;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn("h-4 w-4", i < rating ? "fill-gold text-gold" : "text-ink-soft/30")}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (next: number, direction = 1) => {
      setDir(direction);
      setIndex((next + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => go(index + 1, 1), AUTO_MS);
    return () => clearInterval(t);
  }, [index, paused, reduce, go]);

  const t = testimonials[index];

  return (
    <section
      className="relative overflow-hidden bg-cloud py-20 lg:py-28"
      aria-label="Parent testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-0 bg-mesh-light" />
      <div className="section-shell relative">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="What Parents Say"
            subtitle="Families share their experience of life at TEES British Academy."
          />
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Quote mark */}
          <div className="pointer-events-none absolute -top-6 left-6 text-gold/20 sm:left-10">
            <Quote className="h-16 w-16" strokeWidth={1.5} />
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-navy/[0.06] bg-white p-8 shadow-card sm:p-12">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={t.id}
                custom={dir}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 40 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                {/* Avatar */}
                <div className="grid h-20 w-20 place-items-center rounded-full bg-navy-gradient text-2xl font-extrabold text-gold shadow-glow-navy ring-4 ring-white">
                  {t.avatar}
                </div>

                <div className="mt-5">
                  <Stars rating={t.rating} />
                </div>

                <blockquote className="mt-5 text-pretty text-lg font-medium leading-relaxed text-ink sm:text-xl">
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-6">
                  <p className="text-base font-bold text-navy">{t.name}</p>
                  <p className="text-sm font-medium text-ink-soft">{t.relationship}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(index - 1, -1)}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-soft transition hover:-translate-y-0.5 hover:border-navy/30 hover:bg-navy hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => go(i, i > index ? 1 : -1)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-gold" : "w-2.5 bg-navy/20 hover:bg-navy/40"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(index + 1, 1)}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-soft transition hover:-translate-y-0.5 hover:border-navy/30 hover:bg-navy hover:text-white"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
