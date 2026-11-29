import { SCHOOL_IMAGES } from "./images";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  /** Drives masonry grid span: tall = 2 rows, wide = 2 cols, square = 1×1 */
  span: "tall" | "wide" | "square";
}

/**
 * Gallery items cycling the three available school photographs.
 * Replace entries with additional school-supplied images as they become available.
 */
export const gallery: GalleryItem[] = [
  { id: "g1", src: SCHOOL_IMAGES.heroStudents,    alt: "Confident students in TEES British Academy uniforms",          span: "wide"   },
  { id: "g2", src: SCHOOL_IMAGES.schoolCampus,    alt: "TEES British Academy modern campus building",                   span: "tall"   },
  { id: "g3", src: SCHOOL_IMAGES.studentsWalking, alt: "Students walking through the school compound",                  span: "square" },
  { id: "g4", src: SCHOOL_IMAGES.heroStudents,    alt: "TEES British Academy students ready for the school day",        span: "square" },
  { id: "g5", src: SCHOOL_IMAGES.schoolCampus,    alt: "Front view of the TEES British Academy building",               span: "wide"   },
  { id: "g6", src: SCHOOL_IMAGES.studentsWalking, alt: "Primary students in uniform at TEES British Academy",           span: "tall"   },
];
