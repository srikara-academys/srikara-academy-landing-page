import type { SeoMetaItem } from "@/types";

export const SEED_SEO_META: SeoMetaItem[] = [
  {
    id: "seo-home",
    route: "/",
    title: "Srikara Academy | Training And Placement Academy in Coimbatore",
    description:
      "Build industry-relevant skills in Software Development, Data Analytics, AI & ML, Accounting, Tally, Zoho Books, GST, Digital Marketing & UX/UI Design at Srikara Academy, Coimbatore.",
    canonicalPath: "/",
    ogImage: "/images/hero-students.jpg",
  },
  {
    id: "seo-about",
    route: "/about",
    title: "About Srikara Academy | Practical Education & Career Readiness",
    description:
      "Learn about Srikara Training And Placement Academy in Gandhipuram, Coimbatore—our practical training methodology, trainers, facilities, and Zoho Books training partnership.",
    canonicalPath: "/about",
    ogImage: "/images/facility-classroom.jpg",
  },
  {
    id: "seo-courses",
    route: "/courses",
    title: "All Training Courses | Srikara Academy",
    description:
      "Explore practical, career-focused courses across Technology, Data Science, AI, Accounting & Finance, and Digital Marketing & Design.",
    canonicalPath: "/courses",
  },
  {
    id: "seo-contact",
    route: "/contact",
    title: "Contact Us | Srikara Academy Coimbatore",
    description:
      "Visit Srikara Academy at MM Towers, Cross Cut Road, Gandhipuram, Coimbatore or call +91 98430 93936 for course guidance and admissions.",
    canonicalPath: "/contact",
  },
  {
    id: "seo-demo",
    route: "/book-demo",
    title: "Book a Free Demo Session | Srikara Academy",
    description:
      "Experience our practical teaching approach firsthand. Book a free, no-obligation demo session with Srikara Academy trainers.",
    canonicalPath: "/book-demo",
  },
];
