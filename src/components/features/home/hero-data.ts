import type * as React from "react";
import { BarChart3, Bot, Calculator, Code2, Megaphone } from "lucide-react";

export interface CourseChip {
  id: string;
  posClass: string;
  line1: string;
  line2: string;
  href: string;
  duration: string;
  highlights: string[];
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  floatDelay: number;
}

export const HERO_CHIPS: CourseChip[] = [
  {
    id: "software",
    posClass: "top-6 left-4 sm:left-6",
    line1: "Software",
    line2: "Development",
    href: "/courses/technology-software-development",
    duration: "16–24 Weeks",
    highlights: ["Java / Python Full Stack", "React & Next.js", "REST APIs & Cloud"],
    summary:
      "Build production-grade full-stack applications with daily coding sprints and live deployment.",
    icon: Code2,
    floatDelay: 0,
  },
  {
    id: "aiml",
    posClass: "top-[38%] left-0",
    line1: "AI & ML",
    line2: "",
    href: "/courses/technology-software-development",
    duration: "16 Weeks",
    highlights: ["GenAI & LLMs", "Prompt Engineering", "Applied ML Models"],
    summary:
      "Design AI-assisted workflows, RAG applications, and predictive ML pipelines from scratch.",
    icon: Bot,
    floatDelay: 0.45,
  },
  {
    id: "marketing",
    posClass: "bottom-10 left-4 sm:left-8",
    line1: "Digital",
    line2: "Marketing",
    href: "/courses/digital-marketing-creative-design",
    duration: "10–14 Weeks",
    highlights: ["SEO & Performance Ads", "AI Content Studio", "UI/UX & Figma"],
    summary:
      "Run live Meta & Google ad campaigns, rank websites with SEO, and design high-converting creatives.",
    icon: Megaphone,
    floatDelay: 0.9,
  },
  {
    id: "analytics",
    posClass: "top-6 right-4 sm:right-6",
    line1: "Data",
    line2: "Analytics",
    href: "/courses/technology-software-development",
    duration: "12–16 Weeks",
    highlights: ["SQL & Power BI", "Python & Pandas", "Business Dashboards"],
    summary:
      "Master enterprise reporting, SQL querying, and executive BI dashboards on real datasets.",
    icon: BarChart3,
    floatDelay: 0.3,
  },
  {
    id: "accounting",
    posClass: "top-[36%] right-0",
    line1: "Accounting",
    line2: "& Finance",
    href: "/courses/accounting-finance-taxation",
    duration: "8–12 Weeks",
    highlights: ["Zoho Books Official", "Tally Prime & GST", "TDS & Income Tax"],
    summary:
      "Train on live company ledgers, GST return filing, and Official Zoho Books certification.",
    icon: Calculator,
    floatDelay: 0.75,
  },
];

export const FALLBACK_PLACEMENTS = [
  {
    name: "Arun K.",
    role: "Data Analyst",
    company: "Infosys",
    image: "/images/students/bharath.png",
  },
  {
    name: "Madhumitha S.",
    role: "Accountant · ₹4.0 LPA",
    company: "Zoho Books Partner Firm",
    image: "/images/students/madhumitha.png",
  },
  {
    name: "Raksana M.",
    role: "Accounts Executive · ₹3.5 LPA",
    company: "Corporate Finance Team",
    image: "/images/students/raksana.png",
  },
];
