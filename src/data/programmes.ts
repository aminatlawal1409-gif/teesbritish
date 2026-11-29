import { Baby, GraduationCap, School } from "lucide-react";
import { IMG } from "./images";
import type { Programme } from "@/types";

export const programmes: Programme[] = [
  {
    id: "early-years",
    icon: Baby,
    name: "Early Years",
    years: "Pre-Nursery – KG",
    description:
      "A joyful, play-based foundation where curiosity, language and social skills flourish in a nurturing setting.",
    features: ["Play-based learning", "Language & literacy", "Creative expression", "Social-emotional growth"],
    image: IMG.earlyYears,
    accent: "gold",
  },
  {
    id: "primary",
    icon: School,
    name: "Primary School",
    years: "Years 1 – 6",
    description:
      "A strong core of literacy, numeracy and inquiry, building confident, independent learners ready for the next stage.",
    features: ["English & mathematics", "Science & inquiry", "Languages", "Arts & sport"],
    image: IMG.primary,
    accent: "navy",
  },
  {
    id: "secondary",
    icon: School,
    name: "Secondary School",
    years: "Years 7 – 11",
    description:
      "A broad, balanced curriculum leading toward IGCSE, with growing independence, critical thinking and specialist teaching.",
    features: ["IGCSE pathway", "Specialist subjects", "Critical thinking", "Leadership opportunities"],
    image: IMG.secondary,
    accent: "royal",
  },
  {
    id: "sixth-form",
    icon: GraduationCap,
    name: "Sixth Form",
    years: "Advanced Levels",
    description:
      "Rigorous A-Level study with personalised guidance, preparing students for leading universities and their future careers.",
    features: ["A-Level specialisation", "University guidance", "Research & projects", "Career mentoring"],
    image: IMG.sixthForm,
    accent: "crimson",
  },
];
