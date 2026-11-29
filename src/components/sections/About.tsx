import { ArrowRight, CheckCircle2 } from "lucide-react";
import { company } from "@/data/company";
import { IMG } from "@/data/images";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/common/Button";
import { SmartImage } from "@/components/common/SmartImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { StatsGrid } from "@/components/common/StatsGrid";

const points = ["British curriculum", "Innovative teaching", "Nurturing environment"];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cloud py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-light" />
      <div className="section-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ── Left: image composition ── */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main campus photo */}
              <div className="overflow-hidden rounded-[2rem] border border-navy/[0.06] shadow-card">
                <SmartImage
                  src={IMG.aboutMain}
                  alt="TEES British Academy modern campus building"
                  className="aspect-[4/3] w-full"
                  imgClassName="object-center"
                  fallbackLabel="Our Campus"
                />
              </div>

              {/* Inset: students walking — overlaps bottom-right of main image */}
              <div className="absolute -bottom-8 -right-4 w-44 overflow-hidden rounded-3xl border-4 border-white shadow-card-hover sm:w-52 lg:-right-8 lg:w-60">
                <SmartImage
                  src={IMG.aboutInset}
                  alt="Students in uniform walking through TEES British Academy"
                  className="aspect-[16/10] w-full"
                  imgClassName="object-center"
                  fallbackLabel="Our Students"
                />
              </div>

              {/* Decorative gold ring */}
              <div className="pointer-events-none absolute -left-5 top-6 h-24 w-24 rounded-full border-2 border-gold/40" />
              <div className="pointer-events-none absolute -left-1 top-10 h-16 w-16 rounded-full bg-gold/15 blur-xl" />

              {/* Years badge — top-left */}
              <div className="absolute -left-4 bottom-8 flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-gold px-4 py-3 text-center shadow-glow-gold lg:-left-8">
                <span className="text-2xl font-extrabold leading-none text-navy">10+</span>
                <span className="text-[0.6rem] font-bold uppercase tracking-widest text-navy/80">Years</span>
              </div>
            </div>
          </Reveal>

          {/* ── Right: copy + stats ── */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title={
                <>
                  About <span className="text-gradient-navy">TEES British Academy</span>
                </>
              }
            />
            <Reveal delay={0.05}>
              <p className="mt-6 text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
                {company.about}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {points.map((p) => (
                  <li key={p} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    <CheckCircle2 className="h-5 w-5 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8">
                <Button to="/about" variant="outline" iconRight={<ArrowRight className="h-4 w-4" />}>
                  Learn More
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 rounded-3xl bg-white/60 p-4 shadow-soft ring-1 ring-navy/[0.06] backdrop-blur-sm">
                <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  By the numbers{" "}
                  <span className="text-crimson/70">· illustrative figures, to be verified</span>
                </p>
                <StatsGrid variant="card" columns={2} className="bg-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
