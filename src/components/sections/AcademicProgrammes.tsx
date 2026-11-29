import { ArrowRight } from "lucide-react";
import { programmes } from "@/data/programmes";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SmartImage } from "@/components/common/SmartImage";
import { cn } from "@/utils/cn";
import type { Programme } from "@/types";

const accentText: Record<Programme["accent"], string> = {
  navy: "text-navy",
  royal: "text-royal",
  gold: "text-[#9a6e0c]",
  crimson: "text-crimson",
};

const accentBg: Record<Programme["accent"], string> = {
  navy: "bg-navy/10",
  royal: "bg-royal/10",
  gold: "bg-gold/15",
  crimson: "bg-crimson/10",
};

const accentBadge: Record<Programme["accent"], string> = {
  navy: "bg-navy-gradient text-white",
  royal: "bg-royal text-white",
  gold: "bg-gold-gradient text-navy",
  crimson: "bg-crimson text-white",
};

export function AcademicProgrammes() {
  return (
    <section id="academics" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-light" />
      <div className="section-shell relative">
        <Reveal>
          <SectionHeading
            eyebrow="Academics"
            title="Our Academic Programmes"
            subtitle="From early learning to advanced academic development, we provide a comprehensive educational experience."
          />
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((p) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/[0.06] bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                {/* Image header */}
                <div className="relative overflow-hidden">
                  <SmartImage
                    src={p.image}
                    alt={`${p.name} at TEES British Academy`}
                    className="aspect-[16/10] w-full transition-transform duration-700 group-hover:scale-105"
                    imgClassName="group-hover:scale-105"
                    fallbackLabel={p.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />
                  <span
                    className={cn(
                      "absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow-soft",
                      accentBadge[p.accent]
                    )}
                  >
                    {p.years}
                  </span>
                  <div className="absolute -bottom-6 left-5">
                    <span
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-soft ring-4 ring-white",
                        accentBg[p.accent],
                        accentText[p.accent]
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 pt-9">
                  <h3 className="text-lg font-bold text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="rounded-full bg-navy/[0.04] px-3 py-1 text-xs font-medium text-ink-light"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#academics"
                    className={cn(
                      "mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors",
                      accentText[p.accent], "hover:opacity-80"
                    )}
                  >
                    Explore Programme
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
