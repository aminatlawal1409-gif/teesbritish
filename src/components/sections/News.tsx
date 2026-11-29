import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { news } from "@/data/news";
import { Reveal, Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SmartImage } from "@/components/common/SmartImage";
import { Button } from "@/components/common/Button";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function News() {
  return (
    <section id="news" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-light" />
      <div className="section-shell relative">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <SectionHeading
              align="left"
              eyebrow="News & Events"
              title="Latest News & Events"
              subtitle="Stay up to date with school life, achievements and upcoming events."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button to="/news" variant="outline" iconRight={<ArrowRight className="h-4 w-4" />}>
              View All News
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((article) => (
            <motion.article
              key={article.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/[0.06] bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
            >
              <div className="relative overflow-hidden">
                <SmartImage
                  src={article.image}
                  alt={article.title}
                  className="aspect-[16/10] w-full"
                  fallbackLabel="School News"
                />
                <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold text-navy shadow-soft">
                  {article.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-4 text-xs font-medium text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 text-navy" />
                    {formatDate(article.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-navy" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-navy">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>

                <a
                  href="#news"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
                >
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
