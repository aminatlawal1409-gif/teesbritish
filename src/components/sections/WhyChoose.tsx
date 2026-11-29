import { whyChoose } from "@/data/whyChoose";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-navy-radial py-20 text-white lg:py-28">
      {/* Decorative */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-royal/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      {/* Gold accent line */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="section-shell relative">
        <Reveal>
          <SectionHeading
            variant="onDark"
            eyebrow="Why Choose Us"
            title="Why Choose TEES British Academy"
            subtitle="A school where academic rigour, character and care come together to help every child thrive."
          />
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-gold/30 hover:bg-white/[0.07]"
              >
                {/* gold glow on hover */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-colors duration-500 group-hover:bg-gold/15" />
                <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/20 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-white">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-white/65">{item.description}</p>

                <span className="relative mt-5 block h-px w-10 origin-left bg-gold/50 transition-transform duration-300 group-hover:w-16" />
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
