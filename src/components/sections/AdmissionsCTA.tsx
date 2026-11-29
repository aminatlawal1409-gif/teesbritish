import { ArrowRight, GraduationCap, MessageCircle } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";

export function AdmissionsCTA() {
  return (
    <section className="bg-cloud py-16 lg:py-24">
      <div className="section-shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-radial px-6 py-16 text-center shadow-glow-navy sm:px-12 lg:py-20">
            {/* Decorative */}
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-royal/40 blur-3xl" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow-on-navy mx-auto">
                <GraduationCap className="h-3.5 w-3.5" />
                Admissions Open
              </span>
              <h2 className="mt-6 font-sans text-display font-extrabold leading-tight tracking-tight text-white">
                Ready to Give Your Child a{" "}
                <span className="text-gradient-gold">World-Class Education?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
                Join TEES British Academy and become part of a community committed to learning,
                excellence, and success.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button to="/admissions" variant="primary" size="lg" iconRight={<ArrowRight className="h-5 w-5" />}>
                  Apply Now
                </Button>
                <Button to="/contact" variant="secondary" size="lg" icon={<MessageCircle className="h-5 w-5" />}>
                  Contact Our Admissions Team
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
