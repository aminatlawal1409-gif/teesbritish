import { useEffect } from "react";

interface SeoOptions {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
}

const DEFAULT = {
  title: "TEES British Academy | Excellence in Education, A Brighter Future",
  description:
    "TEES British Academy delivers a world-class British curriculum in a nurturing, innovative learning environment. Discover our academic programmes, admissions and modern facilities.",
  canonical: "https://teesbritishacademy.example.com/",
  ogImage: "/og-image.jpg",
};

/**
 * Lightweight document-level SEO updater used by page components.
 * Avoids an extra dependency while keeping title/description/OG in sync per route.
 */
export function useSeo({ title, description, canonical, ogImage }: SeoOptions = {}) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) setMeta("name", "description", description);
    if (description) setMeta("property", "og:description", description);
    if (title) setMeta("property", "og:title", title);
    if (canonical) {
      setMeta("property", "og:url", canonical);
      setLink("canonical", canonical);
    }
    if (ogImage) setMeta("property", "og:image", ogImage);
  }, [title, description, canonical, ogImage]);
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export const SEO_DEFAULTS = DEFAULT;
