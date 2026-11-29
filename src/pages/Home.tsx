import { useSeo } from "@/utils/seo";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { AcademicProgrammes } from "@/components/sections/AcademicProgrammes";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Testimonials } from "@/components/sections/Testimonials";
import { AdmissionsCTA } from "@/components/sections/AdmissionsCTA";
import { News } from "@/components/sections/News";

export default function Home() {
  useSeo();
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <AcademicProgrammes />
      <WhyChoose />
      <Testimonials />
      <AdmissionsCTA />
      <News />
    </>
  );
}
