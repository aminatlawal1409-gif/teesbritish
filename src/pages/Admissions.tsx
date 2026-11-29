import { ClipboardCheck, FileText, Mail, School, Ticket } from "lucide-react";
import { useSeo } from "@/utils/seo";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { InquiryForm } from "@/components/common/InquiryForm";

const steps = [
  {
    icon: Mail,
    title: "Make an Enquiry",
    body: "Submit an enquiry and our admissions team will guide you through the next steps.",
  },
  {
    icon: School,
    title: "Visit the School",
    body: "Tour our campus, meet staff and see learning in action during an open day or private visit.",
  },
  {
    icon: FileText,
    title: "Submit Application",
    body: "Complete the application form and provide the required documents for your child's stage.",
  },
  {
    icon: ClipboardCheck,
    title: "Assessment & Offer",
    body: "An age-appropriate assessment and meeting, followed by an offer and enrolment.",
  },
];

const requirements = [
  "Completed application form",
  "Copy of child's birth certificate / passport",
  "Two recent school reports (where applicable)",
  "A reference from the current school (where applicable)",
];

export default function Admissions() {
  useSeo({
    title: "Admissions | TEES British Academy",
    description:
      "Begin your child's journey at TEES British Academy. Learn about our admissions process, requirements and how to apply.",
  });

  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Begin Your Child's Journey With Us"
        subtitle="We welcome families at every stage. Here's how to join the TEES British Academy community."
      />

      {/* Process */}
      <section className="bg-cloud py-20 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The Process"
              title="How to Apply"
              subtitle="A clear, supportive admissions journey from first enquiry to first day."
            />
          </Reveal>

          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  variants={itemVariants}
                  className="relative card flex flex-col gap-4 p-7"
                >
                  <span className="absolute right-5 top-5 font-display text-4xl font-bold text-navy/[0.06]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{s.body}</p>
                </motion.div>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Requirements + Form */}
      <section className="py-20 lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="What You'll Need"
              title="Application Requirements"
              subtitle="Please have the following ready when you apply."
            />
            <Reveal delay={0.05}>
              <ul className="mt-8 space-y-4">
                {requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 rounded-2xl border border-navy/[0.06] bg-white p-4 shadow-soft">
                    <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <span className="text-sm font-medium text-ink">{r}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl bg-navy-radial p-6 text-white">
                <h3 className="text-base font-bold">Admissions Enquiries</h3>
                <p className="mt-2 text-sm text-white/70">
                  Our admissions office is ready to help. Reach out and we'll respond promptly.
                </p>
                <a href="mailto:admissions@teesbritishacademy.example.com" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline">
                  admissions@teesbritishacademy.example.com
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
