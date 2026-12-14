import type { CourseCategory } from "@/types";

export const SEED_CATEGORIES: CourseCategory[] = [
  {
    id: "cat-tech",
    slug: "technology-software-development",
    name: "Technology & Software Development",
    shortName: "Technology & Software",
    description:
      "Full Stack Java, Python Full Stack with GenAI, Data Structures, and practical software engineering.",
    heroSummary:
      "Build production-grade backend services, REST APIs, modern web interfaces, and algorithmic problem-solving skills through guided live coding and real-world software projects.",
    image: "/images/cat-technology.jpg",
    sortOrder: 1,
  },
  {
    id: "cat-data",
    slug: "data-science-analytics",
    name: "Data Science & Analytics",
    shortName: "Data Science & Analytics",
    description:
      "Data Analytics with AI, Data Science, SQL, Python data pipelines, Power BI, and Advanced Excel.",
    heroSummary:
      "Turn raw business datasets into clear analytical insights, executive dashboards, and predictive models using industry-standard analytics workflows and AI-assisted tooling.",
    image: "/images/cat-data-analytics.jpg",
    sortOrder: 2,
  },
  {
    id: "cat-ai",
    slug: "artificial-intelligence-machine-learning",
    name: "Artificial Intelligence & Machine Learning",
    shortName: "Artificial Intelligence",
    description:
      "Machine Learning, GenAI, Agentic AI workflows, and AI automation for modern enterprise roles.",
    heroSummary:
      "Master supervised and unsupervised learning, prompt engineering, LLM integration, and applied automation systems tailored to software, analytics, and finance workflows.",
    image: "/images/cat-ai-ml.jpg",
    sortOrder: 3,
  },
  {
    id: "cat-finance",
    slug: "accounting-finance-taxation",
    name: "Accounting, Finance & Taxation",
    shortName: "Accounting & Finance",
    description:
      "Tally Prime, GST Computation & Return Filing, Official Zoho Books Training, Payroll, PF/ESI & MIS.",
    heroSummary:
      "Gain hands-on command over practical accounting, Tally Prime, Zoho Books cloud accounting, GST compliance, statutory payroll, and financial MIS reporting.",
    image: "/images/cat-accounting-finance.jpg",
    sortOrder: 4,
  },
  {
    id: "cat-marketing",
    slug: "digital-marketing-creative-design",
    name: "Digital Marketing & Creative Design",
    shortName: "Digital Marketing & Design",
    description:
      "AI Digital Marketing with Neuro Technology, SEO, Performance Ads, and AI-Powered UX/UI Design.",
    heroSummary:
      "Combine buyer psychology, AI content and performance marketing systems, SEO, Meta/Google Ads, and modern UX/UI product design with live campaign portfolios.",
    image: "/images/cat-digital-marketing.jpg",
    sortOrder: 5,
  },
];
