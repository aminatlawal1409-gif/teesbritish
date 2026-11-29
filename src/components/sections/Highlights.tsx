import { ArrowUpRight } from "lucide-react";
import { highlights } from "@/data/highlights";
import { Stagger, itemVariants, motion } from "@/components/common/Reveal";

export function Highlights() {
  return (
    <section className="relative z-10 -mt-16 pb-20 lg:-mt-24 lg:pb-28">
      <div className="section-shell">
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <motion.div key={h.id} variants={itemVariants} whileHover={{ y: -6 }} className="group h-full">
                <div className="relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-navy/[0.06] bg-white p-6 shadow-card transition-shadow duration-300 group-hover:shadow-card-hover">
                  {/* top accent line on hover */}
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-gradient transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy/5 text-navy transition-colors duration-300 group-hover:bg-navy-gradient group-hover:text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-ink">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.description}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-gold opacity-0 transition-all duration-300 group-hover:opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
