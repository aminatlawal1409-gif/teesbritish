import { useSeo } from "@/utils/seo";
import { facilities } from "@/data/facilities";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { IMG } from "@/data/images";

export default function Facilities() {
  useSeo({
    title: "Facilities | TEES British Academy",
    description:
      "Explore our modern learning facilities — libraries, laboratories, sports, arts and performance spaces designed for discovery.",
  });

  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Modern Spaces for Modern Learning"
        subtitle="Purpose-built facilities that inspire curiosity, creativity and a love of learning."
      />

      {/* Image strip */}
      <section className="bg-cloud py-16 lg:py-20">
        <div className="section-shell">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[IMG.aboutMain, IMG.primary, IMG.news1, IMG.secondary].map((src, i) => {
              const alts = [
                "TEES British Academy main building",
                "Students at TEES British Academy",
                "School campus exterior",
                "TEES British Academy students in class",
              ];
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="overflow-hidden rounded-3xl border border-navy/[0.06] shadow-card">
                    <SmartImage
                      src={src}
                      alt={alts[i]}
                      className="aspect-[4/3] w-full"
                      fallbackLabel="Facility"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities grid */}
      <section className="py-20 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our Facilities"
              title="Designed for Discovery"
              subtitle="Every space is built to support outstanding teaching and learning."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.id}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  className="group card flex flex-col gap-4 p-7 transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy/5 text-navy transition-colors duration-300 group-hover:bg-navy-gradient group-hover:text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-base font-bold text-ink">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{f.description}</p>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      <AdmissionsCTA />
    </>
  );
}
