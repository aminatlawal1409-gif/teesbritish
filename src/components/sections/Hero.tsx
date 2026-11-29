import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { company } from "@/data/company";
import { IMG } from "@/data/images";
import { Button } from "@/components/common/Button";
import { SmartImage } from "@/components/common/SmartImage";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/** Gold "Excellence in Education" badge that matches the reference design. */
function ExcellenceBadge() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute right-4 top-6 z-10 flex flex-col items-center justify-center gap-1 rounded-2xl bg-gold px-4 py-3 text-center shadow-glow-gold lg:right-6 lg:top-8"
    >
      {/* star row */}
      <div className="flex gap-0.5">
        {[...Array(3)].map((_, i) => (
          <svg key={i} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M5 1l1.2 2.6L9 4l-2 1.8.5 2.7L5 7.3 2.5 8.5 3 5.8 1 4l2.8-.4z" fill="#071B55" />
          </svg>
        ))}
      </div>
      <span className="text-[0.68rem] font-extrabold uppercase leading-tight tracking-wider text-navy">
        Excellence
      </span>
      <span className="text-[0.68rem] font-extrabold uppercase leading-tight tracking-wider text-navy">
        in Education
      </span>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-navy-radial pt-[4.5rem] text-white lg:pt-[5rem]">
      {/* Decorative layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.15]" />
      <div className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-royal/40 blur-3xl" />
      <div className="pointer-events-none absolute right-[-8%] top-1/3 h-96 w-96 rounded-full bg-gold/8 blur-3xl" />

      {/* Gold diagonal accent line matching the reference */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-0 hidden w-1 lg:block"
        style={{
          background: "linear-gradient(180deg, transparent 0%, #F5B82E 40%, #F5B82E 60%, transparent 100%)",
          left: "calc(50% - 2px)",
          opacity: 0.15,
        }}
      />

      <div className="section-shell relative">
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-8 py-16 lg:grid-cols-12 lg:gap-6 lg:py-20">

          {/* ── LEFT: copy ── */}
          <motion.div
            className="lg:col-span-6 xl:col-span-5"
            variants={reduce ? undefined : container}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={item} className="eyebrow-on-navy">
              <Sparkles className="h-3.5 w-3.5" />
              Welcome to
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-5 font-sans font-extrabold leading-[1.04] tracking-tight"
              style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)" }}
            >
              <span className="block text-white">TEES BRITISH</span>
              <span className="block text-gradient-gold">ACADEMY</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 font-display text-lg font-semibold leading-snug text-white/90 sm:text-xl"
            >
              A World-Class Educational Institution<br className="hidden sm:block" /> for a Brighter Future.
            </motion.p>

            <motion.p
              variants={item}
              className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-white/70 sm:text-base"
            >
              {company.description}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                to="/admissions"
                variant="primary"
                size="lg"
                iconRight={<ArrowRight className="h-5 w-5" />}
              >
                Apply Now
              </Button>
              <Button
                to="/about"
                variant="secondary"
                size="lg"
                icon={<Compass className="h-5 w-5" />}
              >
                Explore Our School
              </Button>
            </motion.div>

            {/* Motto pill */}
            <motion.div variants={item} className="mt-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur-md">
                <img src="/logo.png" alt="" aria-hidden="true" className="h-7 w-auto object-contain" />
                {company.motto}
              </span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: image composition ── */}
          <motion.div
            className="relative lg:col-span-6 xl:col-span-7"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 24 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div className="relative mx-auto max-w-2xl">
              {/* Main school photo */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-glow-navy">
                <SmartImage
                  src={IMG.hero}
                  alt="Confident TEES British Academy students in navy blazers and school uniforms"
                  loading="eager"
                  className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[4/3]"
                  imgClassName="object-top"
                  fallbackLabel="TEES British Academy"
                />
                {/* Gradient overlay so text above is readable */}
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900/55 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent" />
              </div>

              {/* "Excellence in Education" badge — top-right, matching the design reference */}
              <ExcellenceBadge />

              {/* Gold corner frame accents */}
              <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-tr-[2rem] border-r-2 border-t-2 border-gold/70 lg:-right-5 lg:-top-5" />
              <div className="pointer-events-none absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-[2rem] border-b-2 border-l-2 border-gold/70 lg:-bottom-5 lg:-left-5" />

              {/* Floating stat card — bottom-left */}
              <motion.div
                animate={reduce ? undefined : { y: [0, 7, 0] }}
                transition={reduce ? undefined : { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/95 px-4 py-3 shadow-card backdrop-blur-xl sm:left-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-gradient text-gold">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <div>
                  <p className="text-lg font-extrabold leading-none text-navy">
                    1,000<span className="text-gold">+</span>
                  </p>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-ink-soft">
                    Happy Students
                  </p>
                </div>
              </motion.div>

              {/* Floating year card — bottom-right */}
              <motion.div
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-navy-gradient px-4 py-3 shadow-card backdrop-blur-xl sm:right-6"
              >
                <div>
                  <p className="text-lg font-extrabold leading-none text-gold">
                    10<span className="text-white/80">+</span>
                  </p>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-white/70">
                    Years of Excellence
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-cloud/30 to-transparent" />
    </section>
  );
}
