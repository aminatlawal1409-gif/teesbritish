import { BookOpenCheck, Building2, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import type { Highlight } from "@/types";

export const highlights: Highlight[] = [
  {
    id: "british-curriculum",
    icon: BookOpenCheck,
    title: "British Curriculum Standards",
    description: "A rigorous, internationally recognised British curriculum from Early Years to Sixth Form.",
  },
  {
    id: "modern-facilities",
    icon: Building2,
    title: "Modern Learning Facilities",
    description: "State-of-the-art classrooms, laboratories and creative spaces designed for discovery.",
  },
  {
    id: "experienced-educators",
    icon: GraduationCap,
    title: "Experienced Educators",
    description: "Dedicated, qualified teachers who inspire curiosity and academic confidence.",
  },
  {
    id: "holistic-development",
    icon: Sparkles,
    title: "Holistic Development",
    description: "Nurturing the whole child through academics, arts, sport and character growth.",
  },
  {
    id: "safe-environment",
    icon: ShieldCheck,
    title: "Safe & Supportive Environment",
    description: "A caring, secure community where every student is known, valued and supported.",
  },
];
