import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useSeo } from "@/utils/seo";
import { company } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { InquiryForm } from "@/components/common/InquiryForm";

const contactItems = [
  { icon: MapPin, label: "Visit Us", value: company.contact.address, href: "#" },
  { icon: Phone, label: "Call Us", value: company.contact.phone, href: `tel:${company.contact.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email Us", value: company.contact.email, href: `mailto:${company.contact.email}` },
  { icon: Clock, label: "Office Hours", value: company.contact.officeHours, href: "#" },
];

export default function Contact() {
  useSeo({
    title: "Contact | TEES British Academy",
    description: "Get in touch with TEES British Academy. Find our address, phone, email and office hours, or send us a message.",
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="We'd love to hear from you. Reach out with any questions about admissions, visits or school life."
      />

      {/* Contact cards */}
      <section className="bg-cloud py-16 lg:py-20">
        <div className="section-shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactItems.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.label} delay={i * 0.05}>
                  <a
                    href={c.href}
                    className="group flex h-full flex-col gap-3 rounded-3xl border border-navy/[0.06] bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-card"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy/5 text-navy transition-colors duration-300 group-hover:bg-navy-gradient group-hover:text-gold">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{c.label}</span>
                    <span className="break-words text-sm font-bold text-ink">{c.value}</span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section className="py-20 lg:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Send a Message"
              title="We're Here to Help"
              subtitle="Fill in the form and a member of our team will respond shortly."
            />
            <Reveal delay={0.05}>
              <p className="mt-6 text-sm text-ink-soft">
                Our admissions and front-office teams are happy to arrange a visit, answer questions about
                our programmes, or guide you through the application process.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 overflow-hidden rounded-3xl border border-navy/[0.06] shadow-card">
                <div className="relative aspect-[4/3] w-full bg-navy-gradient">
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-white/80">
                    <MapPin className="h-10 w-10 text-gold" />
                    <p className="text-sm font-semibold">TEES British Academy</p>
                    <p className="text-xs text-white/60">{company.contact.address}</p>
                    <p className="mt-1 text-[0.7rem] uppercase tracking-widest text-white/40">Map placeholder</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <InquiryForm showProgramme={false} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
