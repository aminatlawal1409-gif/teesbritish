import { IMG } from "./images";
import type { NewsArticle } from "@/types";

/**
 * ⚠️ PLACEHOLDER ARTICLES. The news items below are editable samples to
 * demonstrate the layout. Replace headlines, dates and images with real
 * school events once available. Add new articles to this array to publish them.
 */
export const news: NewsArticle[] = [
  {
    id: "n1",
    title: "Annual Literacy & Library Week Celebrates a Love of Reading",
    category: "Academics",
    date: "2026-03-12",
    excerpt:
      "Students across all year groups took part in storytelling sessions, book swaps and author visits during our annual celebration of reading.",
    image: IMG.news1,
    readTime: "3 min read",
  },
  {
    id: "n2",
    title: "Science Fair Showcases Student Innovation and Discovery",
    category: "Events",
    date: "2026-02-28",
    excerpt:
      "Young scientists presented original research projects covering sustainability, robotics and the natural sciences to parents and judges.",
    image: IMG.news2,
    readTime: "4 min read",
  },
  {
    id: "n3",
    title: "Parent–Teacher Conference Strengthens School Community",
    category: "Community",
    date: "2026-02-15",
    excerpt:
      "Families met with form tutors to discuss progress, set goals and strengthen the partnership between home and school for the term ahead.",
    image: IMG.news3,
    readTime: "2 min read",
  },
];
