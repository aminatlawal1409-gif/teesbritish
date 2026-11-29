import { Compass, Eye, HeartHandshake } from "lucide-react";
import { useSeo } from "@/utils/seo";
import { company } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatsGrid } from "@/components/common/StatsGrid";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { Button } from "@/components/common/Button";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { IMG } from "@/data/images";
import { ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    title: "Our Mission",
    body: "To deliver a world-class British education that nurtures curious, confident and compassionate learners prepared to thrive in a changing world.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "To be a leading centre of educational excellence, recognised for innovation, integrity and the holistic development of every student.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    body: "Excellence, respect, integrity and community guide everything we do, shaping both character and academic achievement.",
  },
];

export default function About() {
  useSeo({
    title: "About Us | TEES British Academy",
    description:
      "Discover the mission, vision and values behind TEES British Academy — a school committed to excellence, innovation and a nurturing learning environment.",
  });

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About TEES British Academy"
        subtitle={company.about}
      />

      {/* Story + image */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="section-shell">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-navy/[0.06] shadow-card">
                  <SmartImage
                    src={IMG.aboutMain}
                    alt="TEES British Academy campus"
                    className="aspect-[4/3] w-full"
                    fallbackLabel="Our Campus"
                  />
                </div>
                <div className="pointer-events-none absolute -bottom-5 -right-3 h-28 w-28 rounded-full border-2 border-gold/40" />
              </div>
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title={<>A community built on <span className="text-gradient-navy">learning and care</span></>}
              />
              <Reveal delay={0.05}>
                <p className="mt-6 text-pretty leading-relaxed text-ink-soft sm:text-lg">
                  {company.about}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-pretty leading-relaxed text-ink-soft sm:text-lg">
                  We combine the rigour of the British curriculum with innovative teaching and a
                  genuinely supportive environment, so that every child is known, valued and
                  challenged to achieve their personal best.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8">
                  <Button to="/admissions" variant="outline" iconRight={<ArrowRight className="h-4 w-4" />}>
                    Join Our Community
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our Foundation"
              title="Mission, Vision & Values"
              subtitle="The principles that shape a TEES British Academy education."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  variants={itemVariants}
                  className="card flex flex-col gap-4 p-8 transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-gradient text-gold">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="text-xl font-bold text-ink">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{p.body}</p>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Stats on navy */}
      <section className="bg-navy-radial py-20 text-white lg:py-24">
        <div className="section-shell relative">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
          <Reveal className="relative">
            <SectionHeading variant="onDark" title="Our School in Numbers" />
            <p className="mt-3 text-center text-sm text-gold/80">
              Illustrative figures — to be verified with school data.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <StatsGrid variant="onDark" />
          </Reveal>
        </div>
      </section>

      <WhyChoose />
      <AdmissionsCTA />
    </>
  );
}
