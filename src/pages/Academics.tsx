import { BookOpenCheck, Globe2, Layers, Users } from "lucide-react";
import { useSeo } from "@/utils/seo";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { AcademicProgrammes } from "@/components/sections/AcademicProgrammes";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";

const approach = [
  {
    icon: Layers,
    title: "Structured Pathways",
    body: "A clear progression from Early Years through to A-Levels, with smooth transitions between each stage.",
  },
  {
    icon: Globe2,
    title: "International Outlook",
    body: "A British curriculum with a global perspective, preparing students for universities and careers worldwide.",
  },
  {
    icon: BookOpenCheck,
    title: "Rigorous Standards",
    body: "High academic expectations backed by regular assessment, feedback and tailored support.",
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    body: "Personalised attention so every student is challenged and supported as an individual.",
  },
];

export default function Academics() {
  useSeo({
    title: "Academics | TEES British Academy",
    description:
      "Explore our academic programmes from Early Years to Sixth Form, built on the British curriculum with high standards, innovation and personalised support.",
  });

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="A British Education, Tailored to Every Learner"
        subtitle="From early learning to advanced academic development, we provide a comprehensive educational experience that grows with your child."
      />

      {/* Curriculum approach */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="How We Teach"
              subtitle="A structured, internationally minded curriculum that balances rigour with care."
            />
          </Reveal>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  className="card flex flex-col gap-4 p-7 transition-shadow duration-300 hover:shadow-card-hover"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy/5 text-navy">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-base font-bold text-ink">{a.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{a.body}</p>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      <AcademicProgrammes />
      <AdmissionsCTA />
    </>
  );
}
