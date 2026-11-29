import { Award, HeartHandshake, Lightbulb, ShieldCheck, Sparkles, Users } from "lucide-react";
import type { WhyChooseItem } from "@/types";

export const whyChoose: WhyChooseItem[] = [
  {
    id: "academic-excellence",
    icon: Award,
    title: "Academic Excellence",
    description: "High academic standards and a culture of achievement across every stage of learning.",
  },
  {
    id: "character-development",
    icon: HeartHandshake,
    title: "Character Development",
    description: "We build integrity, resilience and respect alongside academic knowledge.",
  },
  {
    id: "innovative-learning",
    icon: Lightbulb,
    title: "Innovative Learning",
    description: "Modern teaching methods and technology that make learning engaging and relevant.",
  },
  {
    id: "leadership",
    icon: Sparkles,
    title: "Leadership & Confidence",
    description: "Opportunities that help every student find their voice and lead with confidence.",
  },
  {
    id: "experienced-teachers",
    icon: Users,
    title: "Experienced Teaching Professionals",
    description: "Qualified, passionate educators who know their students and how they learn best.",
  },
  {
    id: "supportive-environment",
    icon: ShieldCheck,
    title: "Supportive Learning Environment",
    description: "A safe, caring community where wellbeing and belonging come first.",
  },
];
