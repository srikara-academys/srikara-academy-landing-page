import {
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  Laptop,
  Layers,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";

export const ABOUT_HERO_STATS = [
  { value: "5", label: "Core Career Domains" },
  { value: "28+", label: "Industry-Aligned Courses" },
  { value: "2,500+", label: "Learners Trained & Mentored" },
  { value: "100%", label: "Practical Lab Focus" },
];

export const ABOUT_CORE_VALUES = [
  {
    icon: Users,
    title: "Learner Centric",
    desc: "Every curriculum decision and mentoring session is shaped around student clarity and progress.",
  },
  {
    icon: Award,
    title: "Quality Training",
    desc: "Consistent standards across instruction, practice tasks, and project reviews.",
  },
  {
    icon: Laptop,
    title: "Practical Approach",
    desc: "Hands-on lab work, real-world workflows, and guided project development over passive theory.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "Transparent guidance, honest career expectations, and ethical educational practices.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    desc: "Regularly evolving syllabi aligned with modern tools in engineering, AI, finance, and design.",
  },
];

export const ABOUT_METHODOLOGY = [
  { step: "01", title: "Discover", icon: Compass, desc: "Identify goals and choose the right programme." },
  { step: "02", title: "Learn", icon: BookOpen, desc: "Build strong foundations with structured instruction." },
  { step: "03", title: "Practise", icon: Laptop, desc: "Apply concepts daily through guided hands-on tasks." },
  { step: "04", title: "Build", icon: Layers, desc: "Create real-world projects and a verifiable portfolio." },
  { step: "05", title: "Prepare", icon: GraduationCap, desc: "Develop resumes, LinkedIn profiles, and interview readiness." },
  { step: "06", title: "Progress", icon: TrendingUp, desc: "Move forward into career roles with ongoing support." },
];

export const ABOUT_FACULTY_TRACKS = [
  {
    domain: "Technology & Software Faculty",
    tags: ["Java", "Spring Boot", "Python", "Full Stack", "DSA"],
    summary:
      "Mentors guiding clean coding practices, API design, database architecture, and debugging.",
  },
  {
    domain: "Data & Analytics Faculty",
    tags: ["SQL", "Advanced Excel", "Power BI", "Python Pipelines"],
    summary:
      "Trainers focused on turning business datasets into clear dashboards and structured analytical reports.",
  },
  {
    domain: "Artificial Intelligence Faculty",
    tags: ["Machine Learning", "Generative AI", "Automation"],
    summary:
      "Practitioners teaching modern ML workflows, RAG concepts, and practical AI tooling.",
  },
  {
    domain: "Accounting, Finance & Tax Faculty",
    tags: ["TallyPrime", "GST Filing", "Zoho Books", "Payroll"],
    summary:
      "Domain specialists simplifying double-entry accounting, GST compliance, and cloud accounting.",
  },
  {
    domain: "Digital Marketing & Design Faculty",
    tags: ["AI Marketing", "SEO", "Performance Ads", "UX/UI"],
    summary:
      "Specialists mentoring campaign strategy, buyer psychology, Figma prototyping, and portfolio builds.",
  },
];

export const ABOUT_FACILITIES = [
  {
    title: "Modern Computer Labs",
    image: "/images/facility-lab.jpg",
    desc: "Dedicated workstations configured for software development, data analysis, Tally Prime, Zoho Books, and UX/UI tools.",
  },
  {
    title: "Smart Classrooms",
    image: "/images/facility-classroom.jpg",
    desc: "Interactive visual display classrooms designed for live code walkthroughs, accounting simulations, and discussions.",
  },
  {
    title: "Collaborative Study & Mentoring Spaces",
    image: "/images/academy-campus.jpg",
    desc: "Bright, structured spaces for peer collaboration, project reviews, and one-on-one doubt clearing.",
  },
  {
    title: "Career & Interview Readiness Desk",
    image: "/images/career-mentoring.jpg",
    desc: "Focused space for resume critiques, LinkedIn profile reviews, and mock interview practice.",
  },
];
