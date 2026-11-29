import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { useSeo } from "@/utils/seo";
import { news } from "@/data/news";
import { PageHero } from "@/components/common/PageHero";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function News() {
  useSeo({
    title: "News & Events | TEES British Academy",
    description: "The latest news, events and achievements from TEES British Academy.",
  });

  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        eyebrow="News & Events"
        title="Latest News & Events"
        subtitle="Stay connected with school life, achievements and upcoming events."
      />

      {/* Featured article */}
      <section className="bg-cloud py-16 lg:py-20">
        <div className="section-shell">
          <Reveal>
            <article className="group grid overflow-hidden rounded-[2rem] border border-navy/[0.06] bg-white shadow-card lg:grid-cols-2">
              <div className="relative overflow-hidden">
                <SmartImage
                  src={featured.image}
                  alt={featured.title}
                  className="aspect-[16/10] h-full w-full lg:aspect-auto"
                  fallbackLabel="Featured Story"
                />
                <span className="absolute left-5 top-5 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold text-navy">
                  Featured
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-center gap-4 text-xs font-medium text-ink-soft">
                  <span className="rounded-full bg-navy/5 px-3 py-1 font-bold text-navy">{featured.category}</span>
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{formatDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{featured.readTime}</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold leading-snug text-ink lg:text-3xl">{featured.title}</h2>
                <p className="mt-3 text-pretty leading-relaxed text-ink-soft">{featured.excerpt}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold">
                  Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* All articles */}
      <section className="pb-20 lg:pb-28">
        <div className="section-shell">
          <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <motion.article
                key={article.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/[0.06] bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
              >
                <div className="relative overflow-hidden">
                  <SmartImage src={article.image} alt={article.title} className="aspect-[16/10] w-full" fallbackLabel="School News" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold text-navy">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs font-medium text-ink-soft">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-navy" />{formatDate(article.date)}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-navy" />{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-ink group-hover:text-navy">{article.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                  <a href="#" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold">
                    Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <AdmissionsCTA />
    </>
  );
}
