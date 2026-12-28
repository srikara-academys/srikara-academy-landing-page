import type { Course, TrainingMode } from "@/types";

export interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: "career-bundle-8in1",
    image: "/images/course-banner-1.jpg",
    alt: "Srikara Academy - Get Job Ready with Our 8-in-1 Full Stack & AI Bundle",
    href: "/book-demo",
  },
  {
    id: "accounting-finance-courses",
    image: "/images/course-banner-2.jpg",
    alt: "Srikara Academy - Accounting & Finance Courses",
    href: "/courses/accounting-finance-taxation",
  },
];

export interface CareerPathCard {
  id: string;
  title: string;
  image: string;
  badges: string[];
  pills: string[];
  href: string;
}

export const CAREER_PATHS: CareerPathCard[] = [
  {
    id: "path-data-ai",
    title: "Data Science & AI Mastery Program: Python, ML & Power BI",
    image: "/images/cat-data-analytics.jpg",
    badges: ["Python", "Power BI", "GenAI"],
    pills: ["Live Mentor Classes", "Real Industry Projects", "Placement Assistance"],
    href: "/courses/data-analytics",
  },
  {
    id: "path-ux-ui",
    title: "UX/UI & Product Design Bundle: Figma, Design Systems & AI",
    image: "/images/cat-digital-marketing.jpg",
    badges: ["Figma", "UX Research", "Prototyping"],
    pills: ["Portfolio Case Studies", "Design Critiques", "Interview Readiness"],
    href: "/courses/digital-marketing-creative-design",
  },
  {
    id: "path-fullstack",
    title: "Full Stack Web Development Track: Java, Python, React & SQL",
    image: "/images/cat-technology.jpg",
    badges: ["React", "Java / Python", "Cloud"],
    pills: ["Daily Coding Labs", "3+ Live Deployments", "Mock Tech Interviews"],
    href: "/courses/software-development",
  },
];

export type SortOption = "popular" | "duration-asc" | "title-asc" | "level";

export const LEVEL_OPTIONS: Course["level"][] = [
  "Beginner",
  "Beginner to Intermediate",
  "Intermediate",
  "All Levels",
];

/** Single display label per level, shared by course cards, filters and chips. */
export function formatLevel(level: Course["level"]): string {
  return level === "Beginner to Intermediate" ? "Beginner–Intermediate" : level;
}

export const DURATION_OPTIONS: Course["durationGroup"][] = [
  "Short-Term (Under 40 Hrs)",
  "Standard (40–80 Hrs)",
  "Mastery (100+ Hrs)",
];

export const MODE_OPTIONS: { value: TrainingMode; label: string }[] = [
  { value: "CLASSROOM", label: "Classroom (Coimbatore)" },
  { value: "ONLINE", label: "Live Online" },
  { value: "HYBRID", label: "Hybrid" },
];

export function getCourseRating(course: Course): string {
  const ratings = ["4.9", "4.8", "4.9", "4.7", "4.8", "4.9"];
  return ratings[course.sortOrder % ratings.length] ?? "4.8";
}

export function parseHours(duration: string): number {
  const match = duration.match(/(\d+)/);
  return match ? Number(match[1]) : 60;
}
