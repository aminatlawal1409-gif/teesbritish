/**
 * School identity & contact details.
 *
 * ⚠️ PLACEHOLDERS: Contact details, address, phone and email below are editable
 * placeholders. Replace with verified school information before going live.
 */

export const company = {
  name: "TEES British Academy",
  shortName: "TEES",
  motto: "Learn • Excel • Succeed",
  tagline: "Excellence in Education, A Brighter Future.",
  establishedYear: "—", // TODO: verified year of founding
  description:
    "We are committed to providing a nurturing, innovative, and supportive learning environment that empowers students to learn, excel, and succeed.",
  about:
    "At TEES British Academy, we are committed to delivering excellence in education through innovative teaching, modern learning experiences, and a supportive educational environment.",
  contact: {
    address: "1 Academy Way, City, Country", // TODO: verified address
    phone: "+00 000 000 0000", // TODO: verified phone
    email: "admissions@teesbritishacademy.example.com", // TODO: verified email
    officeHours: "Mon – Fri, 8:00 AM – 4:00 PM", // TODO: verified hours
  },
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export type Company = typeof company;
