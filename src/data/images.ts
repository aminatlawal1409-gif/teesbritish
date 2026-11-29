/**
 * Centralised image asset registry.
 *
 * All images are served from /public so Vite copies them verbatim to /dist.
 * Reference them by absolute path starting with "/" — no import needed.
 *
 * Available school photography:
 *   /hero-students.png     — Confident students in navy blazers (1536×1024)
 *   /school-campus.png     — Modern school building exterior (1536×1024)
 *   /students-walking.jpg  — Students in uniform walking through school compound (1024×526)
 *   /logo.png              — Official TEES British Academy crest + wordmark
 */

export const SCHOOL_IMAGES = {
  heroStudents:     "/hero-students.png",
  schoolCampus:     "/school-campus.png",
  studentsWalking:  "/students-walking.jpg",
  logo:             "/logo.png",
} as const;

/**
 * Named image slots used throughout the site.
 * We cycle the three real school photos across every slot so no Unsplash
 * placeholders remain. Where multiple different images would be ideal, the
 * school should supply them and update these entries.
 */
export const IMG = {
  /* Hero */
  hero:            SCHOOL_IMAGES.heroStudents,
  heroTall:        SCHOOL_IMAGES.heroStudents,

  /* About section */
  aboutMain:       SCHOOL_IMAGES.schoolCampus,
  aboutInset:      SCHOOL_IMAGES.studentsWalking,

  /* Academic programme cards */
  earlyYears:      SCHOOL_IMAGES.studentsWalking,
  primary:         SCHOOL_IMAGES.heroStudents,
  secondary:       SCHOOL_IMAGES.schoolCampus,
  sixthForm:       SCHOOL_IMAGES.heroStudents,

  /* News articles */
  news1:           SCHOOL_IMAGES.schoolCampus,
  news2:           SCHOOL_IMAGES.heroStudents,
  news3:           SCHOOL_IMAGES.studentsWalking,
} as const;
