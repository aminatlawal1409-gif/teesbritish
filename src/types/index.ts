import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface Highlight {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface Programme {
  id: string;
  icon: LucideIcon;
  name: string;
  years: string;
  description: string;
  features: string[];
  image: string;
  accent: "navy" | "royal" | "gold" | "crimson";
}

export interface WhyChooseItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  relationship: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  readTime: string;
}
