import { useSeo } from "@/utils/seo";
import { gallery } from "@/data/gallery";
import { PageHero } from "@/components/common/PageHero";
import { Stagger, itemVariants, motion } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { cn } from "@/utils/cn";

const spanClass: Record<string, string> = {
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  square: "",
};

export default function Gallery() {
  useSeo({
    title: "Gallery | TEES British Academy",
    description: "A glimpse into life at TEES British Academy — classrooms, campus, events and our vibrant school community.",
  });

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at TEES British Academy"
        subtitle="A glimpse into our classrooms, campus and vibrant school community."
      />

      <section className="bg-cloud py-20 lg:py-28">
        <div className="section-shell">
          <Stagger className="grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4 lg:gap-5">
            {gallery.map((item) => (
              <motion.figure
                key={item.id}
                variants={itemVariants}
                className={cn("group relative overflow-hidden rounded-3xl border border-navy/[0.06] shadow-card", spanClass[item.span])}
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                  fallbackLabel="Gallery"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <figcaption className="p-4 text-sm font-semibold text-white">{item.alt}</figcaption>
                </div>
              </motion.figure>
            ))}
          </Stagger>
        </div>
      </section>

      <AdmissionsCTA />
    </>
  );
}
