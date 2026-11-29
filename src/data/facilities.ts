import { Atom, BookMarked, Dumbbell, FlaskConical, Laptop, Music, Palette, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Facility {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const facilities: Facility[] = [
  {
    id: "library",
    icon: BookMarked,
    title: "Library & Resource Centre",
    description: "A bright, well-stocked library that inspires reading, research and independent study.",
  },
  {
    id: "science",
    icon: FlaskConical,
    title: "Science Laboratories",
    description: "Fully equipped biology, chemistry and physics labs for hands-on discovery.",
  },
  {
    id: "ict",
    icon: Laptop,
    title: "ICT & Innovation Suites",
    description: "Modern computing facilities supporting coding, robotics and digital creativity.",
  },
  {
    id: "sports",
    icon: Dumbbell,
    title: "Sports Complex",
    description: "Indoor and outdoor spaces for sport, physical education and team games.",
  },
  {
    id: "arts",
    icon: Palette,
    title: "Art & Design Studios",
    description: "Spacious, inspiring studios for painting, sculpture and design technology.",
  },
  {
    id: "music",
    icon: Music,
    title: "Music & Performance Hall",
    description: "Practice rooms and a performance space for music, drama and assemblies.",
  },
  {
    id: "dining",
    icon: Utensils,
    title: "Dining Hall",
    description: "A welcoming dining hall serving nutritious meals in a social setting.",
  },
  {
    id: "stem",
    icon: Atom,
    title: "STEM & Maker Space",
    description: "A collaborative space for projects, experiments and creative problem-solving.",
  },
];
