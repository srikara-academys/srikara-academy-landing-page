"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  FileText,
  FolderGit2,
  GraduationCap,
  Handshake,
  Laptop,
  Layers,
  Mail,
  MapPin,
  MessagesSquare,
  Minus,
  Phone,
  Plus,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { buildCourseJsonLd } from "@/config/seo";
import { ACADEMY_INFO } from "@/config/brand";
import type { Course, CourseCategory } from "@/types";
import {
  collectStackLogos,
  effectiveTools,
  resolveTool,
  type ToolLogo,
} from "./tool-logos";
import { Collapse, Reveal, Stagger, StaggerItem } from "./course-motion";
import {
  CourseHeroArtefact,
  CourseHeroPhoto,
  detectCourseTheme,
} from "./CourseHeroBackdrop";

/* -------------------------------------------------------------------------- */
/*  Static content                                                            */
/* -------------------------------------------------------------------------- */

const HIRING_LOGOS = [
  { name: "TCS", src: "/images/hiring-partners/tcs.svg" },
  { name: "Infosys", src: "/images/hiring-partners/infosys.svg" },
  { name: "Zoho", src: "/images/hiring-partners/zoho.svg" },
  { name: "Cognizant", src: "/images/hiring-partners/cognizant.svg" },
  { name: "Accenture", src: "/images/hiring-partners/accenture.svg" },
  { name: "HCLTech", src: "/images/hiring-partners/hcltech.svg" },
];

const LEARNER_GAINS = [
  {
    quote:
      "The module-by-module practical labs helped me build real projects I could confidently explain in technical interviews.",
    name: "Aravindhan K.",
    role: "Software Engineer · Coimbatore",
  },
  {
    quote:
      "Having trainers review every assignment and conduct mock interviews made transitioning into a corporate role much smoother.",
    name: "Sneha Balasubramanian",
    role: "Business & Data Analyst",
  },
  {
    quote:
      "Crystal-clear syllabus structure from fundamentals to live deployment. Worth every hour spent in the classroom.",
    name: "Vigneshwaran M.",
    role: "Full Stack & Cloud Associate",
  },
];

const CAREER_SUPPORT = [
  {
    icon: FileText,
    title: "Resume & LinkedIn guidance",
    desc: "ATS-friendly resumes that lead with your projects and tools.",
  },
  {
    icon: MessagesSquare,
    title: "Technical & HR mock rounds",
    desc: "Realistic interviews with feedback on gaps to close.",
  },
  {
    icon: FolderGit2,
    title: "Portfolio review",
    desc: "Project documentation polished for recruiters.",
  },
  {
    icon: Handshake,
    title: "Placement assistance",
    desc: "Interview readiness and opportunity sharing.",
  },
];

const CERT_POINTS = [
  {
    title: "Proof of practical work",
    desc: "Issued after practical assessments and a capstone review, not attendance alone.",
  },
  {
    title: "Resume & LinkedIn ready",
    desc: "Add it to your CV and professional profile alongside your project links.",
  },
  {
    title: "Backed by live assessments",
    desc: "Evaluated on assignments, hands-on labs and mock interview performance.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Small building blocks                                                     */
/* -------------------------------------------------------------------------- */

function LogoTile({
  logo,
  size = "md",
  className = "",
}: {
  logo: ToolLogo;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const box =
    size === "sm" ? "h-8 w-8 p-1.5" : size === "lg" ? "h-12 w-12 p-2.5" : "h-10 w-10 p-2";
  return (
    <span
      title={logo.name}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-lg border border-[#E7E5E1] bg-white ${box} ${className}`}
    >
      <Image
        src={logo.src}
        alt={logo.name}
        width={40}
        height={40}
        unoptimized
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  tone = "light",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-3">
        <p
          className={`flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] ${
            dark ? "text-[#F2B400]" : "text-[#B5121B]"
          }`}
        >
          {index && (
            <span className="font-mono text-[11px] tracking-normal opacity-80">
              {index}
            </span>
          )}
          <span
            aria-hidden="true"
            className={`h-px w-6 ${dark ? "bg-[#F2B400]/60" : "bg-[#B5121B]/50"}`}
          />
          {eyebrow}
        </p>
        <h2 className={`heading-2 text-balance ${dark ? "text-white" : "text-[#111111]"}`}>
          {title}
        </h2>
        {description && (
          <p
            className={`text-[15px] leading-relaxed ${
              dark ? "text-white/70" : "text-[#5C5C5C]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

/* -------------------------------------------------------------------------- */
/*  Template                                                                  */
/* -------------------------------------------------------------------------- */

export function CourseDetailTemplate({
  course,
  category,
  relatedCourses,
  allCoursesForForm,
}: {
  course: Course;
  category?: CourseCategory | null;
  relatedCourses: Course[];
  allCoursesForForm: Pick<Course, "slug" | "title">[];
}) {
  const courseJsonLd = buildCourseJsonLd(course);
  const [expandedModules, setExpandedModules] = React.useState<number[]>([0]);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);
  const [activeSection, setActiveSection] = React.useState<string>("overview");

  const modeLabels = course.trainingModes.map((m) =>
    m === "CLASSROOM"
      ? "Classroom (Coimbatore)"
      : m === "ONLINE"
      ? "Live Online"
      : "Hybrid"
  );

  const sortedModules = React.useMemo(
    () => [...course.modules].sort((a, b) => a.sortOrder - b.sortOrder),
    [course.modules]
  );
  const topicCount = sortedModules.reduce((n, m) => n + m.topics.length, 0);

  const heroTheme = detectCourseTheme({
    title: course.title,
    slug: course.slug,
    category: category?.name,
  });

  const displayTools = React.useMemo(
    () => effectiveTools(course),
    [course]
  );
  const resolvedTools = React.useMemo(
    () => displayTools.map(resolveTool),
    [displayTools]
  );
  const stackLogos = React.useMemo(
    () => collectStackLogos(displayTools, 7),
    [displayTools]
  );

  const curriculumSummary =
    sortedModules.length > 0
      ? `${sortedModules.length} Modules · ${
          course.projects.length > 0
            ? `${course.projects.length}+ Projects`
            : "Live Labs"
        }`
      : "Live Labs";

  const demoHref = `/book-demo?course=${encodeURIComponent(course.title)}`;

  const allExpanded =
    sortedModules.length > 0 && expandedModules.length === sortedModules.length;

  const toggleModule = (idx: number) => {
    setExpandedModules((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleExpandAll = () => {
    setExpandedModules(allExpanded ? [] : sortedModules.map((_, idx) => idx));
  };

  const hasToolsOrProjects =
    displayTools.length > 0 || course.projects.length > 0;

  // Editorial section numbers follow only the sections that actually render.
  const sectionNumber = (() => {
    const order = [
      "overview",
      ...(sortedModules.length > 0 ? ["syllabus"] : []),
      ...(displayTools.length > 0 ? ["tools"] : []),
      ...(course.projects.length > 0 ? ["projects"] : []),
      "careers",
    ];
    return (key: string) =>
      String(order.indexOf(key) + 1).padStart(2, "0");
  })();

  const subnavLinks = React.useMemo(
    () =>
      [
        { label: "Overview", id: "overview", show: true },
        { label: "Curriculum", id: "syllabus", show: sortedModules.length > 0 },
        { label: "Tools & Projects", id: "projects-tools", show: hasToolsOrProjects },
        { label: "Careers", id: "careers", show: true },
        { label: "Certification", id: "certification", show: true },
        { label: "FAQs", id: "faqs", show: true },
      ].filter((l) => l.show),
    [sortedModules.length, hasToolsOrProjects]
  );

  // Scroll-spy for the sticky section navigation.
  React.useEffect(() => {
    const els = subnavLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [subnavLinks]);

  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: GraduationCap, label: "Skill Level", value: course.level },
    { icon: Laptop, label: "Training Mode", value: modeLabels.join(" · ") },
    { icon: Layers, label: "Curriculum", value: curriculumSummary },
  ];

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      {/* ===================================================================
          1. HERO
         =================================================================== */}
      <section className="course-hero relative overflow-hidden bg-[#111111] pb-24 pt-8 text-white md:pb-28 md:pt-10 lg:min-h-[600px]">
        <CourseHeroPhoto theme={heroTheme} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[3px] bg-[#B5121B]"
        />

        <div className="container-page relative z-10 space-y-10">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
              ...(category
                ? [{ name: category.name, path: `/courses/${category.slug}` }]
                : []),
              { name: course.title, path: `/courses/${course.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              {category && (
                <Reveal as="p" y={10} className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2B400]">
                  <span aria-hidden="true" className="signature-slash" />
                  {category.name}
                </Reveal>
              )}

              <Reveal delay={0.06}>
                <h1 className="heading-1 max-w-3xl text-balance text-white">{course.title}</h1>
              </Reveal>

              <Reveal as="p" delay={0.12} className="max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {course.subtitle || course.shortDescription}
              </Reveal>

              <Reveal delay={0.18} className="space-y-4 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#course-enquiry"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B5121B] px-6 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#8F0010] sm:w-auto"
                  >
                    Enquire / Book Free Demo
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/courses"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#111111] sm:w-auto"
                  >
                    Browse All Courses
                  </Link>
                </div>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-white/65">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2B400]" />
                  Admissions open · Weekday &amp; weekend batches · Coimbatore + Live Online
                </p>
              </Reveal>

              {stackLogos.length > 0 && (
                <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:gap-5">
                  <Reveal as="p" delay={0.24} y={8} className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    Tools you&rsquo;ll work with
                  </Reveal>
                  <Stagger onLoad stagger={0.05} className="flex flex-wrap items-center gap-2">
                    {stackLogos.map((logo) => (
                      <StaggerItem key={logo.src}>
                        <LogoTile logo={logo} className="border-white/10 transition-transform hover:-translate-y-0.5" />
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              )}
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <CourseHeroArtefact theme={heroTheme} title={course.title} />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. KEY FACTS (overlapping) + HIRING PARTNERS
         =================================================================== */}
      <section className="relative z-10 bg-white pb-10">
        <div className="container-page">
          <Reveal as="dl" delay={0.3} y={24} className="-mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E7E5E1] bg-white shadow-[0_18px_40px_-20px_rgba(17,17,17,0.25)] md:grid-cols-4">
            {facts.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.label}
                  className={`flex items-start gap-3 p-4 md:p-6 ${
                    i % 2 === 1 ? "border-l border-[#EFEDE9]" : ""
                  } ${i > 1 ? "border-t border-[#EFEDE9] md:border-t-0" : ""} ${
                    i === 2 ? "md:border-l" : ""
                  }`}
                >
                  <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#B5121B]" strokeWidth={1.75} />
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A7A7A]">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold leading-snug text-[#111111] md:text-[15px]">
                      {f.value}
                    </dd>
                  </div>
                </div>
              );
            })}
          </Reveal>

          <div className="mt-10 flex flex-col items-center gap-5 lg:flex-row lg:justify-between lg:gap-10">
            <p className="shrink-0 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#7A7A7A] lg:text-left">
              Our alumni work at
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 lg:justify-end">
              {HIRING_LOGOS.map((logo) => (
                <li
                  key={logo.name}
                  className="relative h-7 w-24 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    unoptimized
                    sizes="96px"
                    className="object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. STICKY SECTION NAV
         =================================================================== */}
      <nav
        aria-label="Course sections"
        className="course-subnav sticky z-30 border-y border-[#E7E5E1] bg-white shadow-[0_8px_16px_-14px_rgba(17,17,17,0.25)]"
      >
        <div className="container-page flex items-center justify-between gap-6">
          <ul className="-mb-px flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {subnavLinks.map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "true" : undefined}
                    className={`inline-block border-b-2 px-3 py-4 text-[13px] font-semibold transition-colors md:text-sm ${
                      active
                        ? "border-[#B5121B] text-[#111111]"
                        : "border-transparent text-[#666666] hover:text-[#111111]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#course-enquiry"
            className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#B5121B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010] md:inline-flex"
          >
            Enquire Now
          </a>
        </div>
      </nav>

      {/* ===================================================================
          4. MAIN BODY — content column + sticky admissions card
         =================================================================== */}
      <div className="container-page grid grid-cols-1 gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 space-y-20 md:space-y-24 lg:col-span-8">
          {/* ---------- Overview ---------- */}
          <section id="overview" className="scroll-mt-36 space-y-10">
            <SectionHeading index={sectionNumber("overview")} eyebrow="Overview" title="About this programme" />

            <p className="text-[17px] leading-8 text-[#292929]">{course.overview}</p>

            {course.stats && (
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E7E5E1] bg-[#E7E5E1] sm:grid-cols-4">
                {[
                  { label: "Learning hours", value: course.stats.hours },
                  { label: "Chapters", value: course.stats.chapters },
                  { label: "Assessments", value: course.stats.assessment },
                  ...(course.stats.videos
                    ? [{ label: "Video lessons", value: course.stats.videos }]
                    : []),
                ].map((s) => (
                  <div key={s.label} className="bg-white p-4">
                    <dd className="font-heading text-2xl font-bold text-[#111111]">{s.value}</dd>
                    <dt className="mt-1 text-xs text-[#7A7A7A]">{s.label}</dt>
                  </div>
                ))}
              </dl>
            )}

            {course.learningObjectives.length > 0 && (
              <div className="space-y-5">
                <h3 className="heading-3 text-[#111111]">What you will master</h3>
                <Stagger className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
                  {course.learningObjectives.map((obj) => (
                    <StaggerItem
                      key={obj}
                      className="flex items-start gap-3 border-t border-[#EFEDE9] py-4 text-[15px] leading-relaxed text-[#292929]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B5121B]/10 text-[#B5121B]">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{obj}</span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            )}

            {course.eligibility && (
              <div className="flex gap-4 rounded-xl border border-[#E7E5E1] bg-[#F7F6F3] p-5 md:p-6">
                <span className="w-1 shrink-0 rounded-full bg-[#F2B400]" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#111111]">
                    Who should enrol
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#444444]">
                    {course.eligibility}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* ---------- Curriculum ---------- */}
          {sortedModules.length > 0 && (
            <section id="syllabus" className="scroll-mt-36 space-y-8">
              <SectionHeading
                index={sectionNumber("syllabus")}
                eyebrow="Curriculum"
                title="A clear path from fundamentals to job-ready"
                description={`${sortedModules.length} modules · ${topicCount} topics · ${course.duration}`}
                action={
                  <button
                    type="button"
                    onClick={toggleExpandAll}
                    className="cursor-pointer text-sm font-semibold text-[#B5121B] underline-offset-4 hover:underline"
                  >
                    {allExpanded ? "Collapse all" : "Expand all"}
                  </button>
                }
              />

              <Stagger as="ol" className="space-y-3">
                {sortedModules.map((mod, idx) => {
                  const isOpen = expandedModules.includes(idx);
                  const panelId = `module-panel-${mod.id}`;
                  return (
                    <StaggerItem
                      key={mod.id}
                      className={`overflow-hidden rounded-xl border bg-white transition-colors ${
                        isOpen ? "border-[#B5121B]/35" : "border-[#E7E5E1] hover:border-[#CFCCC6]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleModule(idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full cursor-pointer items-center gap-4 px-4 py-4 text-left md:gap-6 md:px-6 md:py-5"
                      >
                        <span
                          className={`font-heading w-8 shrink-0 text-xl font-bold tabular-nums md:text-2xl ${
                            isOpen ? "text-[#B5121B]" : "text-[#C9C6C0]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-semibold leading-snug text-[#111111] md:text-base">
                            {mod.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#7A7A7A]">
                            {mod.topics.length} {mod.topics.length === 1 ? "topic" : "topics"}
                          </span>
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-[#B5121B] bg-[#B5121B] text-white"
                              : "border-[#E7E5E1] text-[#555555]"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                          />
                        </span>
                      </button>

                      <Collapse open={isOpen} id={panelId}>
                        <ul
                          className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[#EFEDE9] bg-[#FCFBFA] px-4 py-5 sm:grid-cols-2 md:pl-[5.5rem] md:pr-6"
                        >
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#333333]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B5121B]"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </Collapse>
                    </StaggerItem>
                  );
                })}
              </Stagger>

              {course.practicalAssignments.length > 0 && (
                <div className="rounded-xl bg-[#111111] p-5 text-white md:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F2B400]">
                    Practice built into every module
                  </p>
                  <Stagger className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {course.practicalAssignments.map((pa) => (
                      <StaggerItem
                        key={pa}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B400]" />
                        <span>{pa}</span>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              )}
            </section>
          )}

          {/* ---------- Tools & Projects ---------- */}
          {hasToolsOrProjects && (
            <section id="projects-tools" className="scroll-mt-36 space-y-14">
              {displayTools.length > 0 && (
                <div className="space-y-8">
                  <SectionHeading
                    index={sectionNumber("tools")}
                    eyebrow="Tools & Technologies"
                    title="The stack you'll master"
                    description="Industry-standard software used daily by teams that hire our learners."
                  />
                  <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {resolvedTools.map((tool) => {
                      const Fallback = tool.fallbackIcon;
                      return (
                        <StaggerItem
                          key={tool.label}
                          className="flex items-center gap-4 rounded-xl border border-[#E7E5E1] bg-white p-4 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#CFCCC6] hover:shadow-[0_14px_28px_-18px_rgba(17,17,17,0.3)]"
                        >
                          {tool.logos.length > 0 ? (
                            <span className="flex shrink-0 items-center">
                              {tool.logos.map((logo, i) => (
                                <LogoTile
                                  key={logo.src}
                                  logo={logo}
                                  size="lg"
                                  className={i > 0 ? "-ml-3 ring-2 ring-white" : ""}
                                />
                              ))}
                            </span>
                          ) : (
                            Fallback && (
                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E1] bg-[#F7F6F3] text-[#292929]">
                                <Fallback className="h-5 w-5" strokeWidth={1.75} />
                              </span>
                            )
                          )}
                          <span className="min-w-0">
                            <span className="block break-words text-[15px] font-semibold leading-snug text-[#111111]">
                              {/* allow wrapping after slashes, e.g. "HTML/CSS/JavaScript" */}
                              {tool.label.replace(/\//g, "/\u200B")}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#7A7A7A]">
                              {tool.category}
                            </span>
                          </span>
                        </StaggerItem>
                      );
                    })}
                  </Stagger>
                </div>
              )}

              {course.projects.length > 0 && (
                <div className="space-y-8">
                  <SectionHeading
                    index={sectionNumber("projects")}
                    eyebrow="Capstone Projects"
                    title="Build work you can show in interviews"
                  />
                  <Stagger className={`grid grid-cols-1 gap-4 ${course.projects.length > 1 ? "md:grid-cols-2" : ""}`}>
                    {course.projects.map((proj, i) => (
                      <StaggerItem
                        key={proj}
                        className="flex flex-col justify-between gap-8 rounded-xl border border-[#E7E5E1] bg-[#F7F6F3] p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#CFCCC6]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="font-mono text-xs font-medium text-[#B5121B]">
                            PROJECT {String(i + 1).padStart(2, "0")}
                          </span>
                          <FolderGit2 className="h-5 w-5 text-[#9A9690]" strokeWidth={1.75} />
                        </div>
                        <div className="space-y-3">
                          <h3 className="text-lg font-semibold leading-snug text-[#111111]">
                            {proj}
                          </h3>
                          <p className="text-xs font-medium text-[#7A7A7A]">
                            Portfolio project · Reviewed at capstone
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              )}
            </section>
          )}

          {/* ---------- Careers ---------- */}
          <section id="careers" className="scroll-mt-36 space-y-10">
            <SectionHeading
              index={sectionNumber("careers")}
              eyebrow="Career Outcomes"
              title="Roles this programme prepares you for"
            />

            {course.careerOpportunities.length > 0 && (
              <Stagger className="grid grid-cols-1 border-t border-[#E7E5E1] sm:grid-cols-2">
                {course.careerOpportunities.map((role, i) => (
                  <StaggerItem
                    key={role}
                    className={`flex items-center gap-3 border-b border-[#E7E5E1] py-4 text-[15px] font-semibold text-[#111111] ${
                      i % 2 === 1 ? "sm:pl-6" : "sm:pr-6"
                    }`}
                  >
                    <Briefcase className="h-4 w-4 shrink-0 text-[#B5121B]" strokeWidth={1.75} />
                    {role}
                  </StaggerItem>
                ))}
              </Stagger>
            )}

            <div className="rounded-2xl border border-[#E7E5E1] p-6 md:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="heading-3 text-[#111111]">Career support included</h3>
                <Link
                  href="/career-support"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#B5121B] hover:underline underline-offset-4"
                >
                  How it works <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <Stagger className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {CAREER_SUPPORT.map((item) => {
                  const Icon = item.icon;
                  return (
                    <StaggerItem key={item.title} className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B5121B]/[0.07] text-[#B5121B]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-[#111111]">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#666666]">{item.desc}</p>
                      </div>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          </section>
        </div>

        {/* ---------- Sticky admissions card (desktop) ---------- */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="course-aside-sticky sticky space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#E7E5E1] bg-white shadow-[0_18px_40px_-24px_rgba(17,17,17,0.3)]">
              <div className="border-b border-[#EFEDE9] bg-[#111111] px-6 py-5 text-white">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2B400]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F2B400]" />
                  Admissions open
                </p>
                <p className="mt-2 font-heading text-lg font-semibold leading-snug">
                  New weekday &amp; weekend batches
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Gandhipuram, Coimbatore + Live Online
                </p>
              </div>

              <dl className="divide-y divide-[#EFEDE9] px-6">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-xs text-[#7A7A7A]">{f.label}</dt>
                    <dd className="text-right text-[13px] font-semibold text-[#111111]">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="space-y-2.5 px-6 pb-6 pt-2">
                <Link
                  href={demoHref}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B5121B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010]"
                >
                  Book Free Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#course-enquiry"
                  className="flex w-full items-center justify-center rounded-lg border border-[#D9D6D1] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
                >
                  Request Syllabus
                </a>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 pt-1 text-xs font-medium text-[#555555] hover:text-[#B5121B]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Talk to a counsellor · {ACADEMY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <p className="flex items-center gap-2 px-1 text-xs text-[#666666]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#B5121B]" strokeWidth={1.75} />
              0% EMI &amp; free career counselling available
            </p>
          </div>
        </aside>
      </div>

      {/* ===================================================================
          5. FREE DEMO BAND
         =================================================================== */}
      <section className="course-hero relative overflow-hidden bg-[#111111] text-white">
        <div aria-hidden="true" className="course-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-page relative grid grid-cols-1 gap-10 py-14 md:py-16 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2B400]">
              Free live demo
            </p>
            <h2 className="heading-2 text-white">
              Sit in on a real class before you enrol.
            </h2>
            <p className="max-w-lg text-[15px] leading-relaxed text-white/70">
              Experience our practical teaching style for {course.title}, in
              Coimbatore or live online.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={demoHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F2B400] px-5 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#E0A700]"
              >
                Book Free Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={ACADEMY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                <Phone className="h-4 w-4" />
                Call a counsellor
              </a>
            </div>
          </div>

          <Stagger as="ol" className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:col-span-6">
            {[
              { t: "Choose your mode", d: "Classroom in Gandhipuram or live online." },
              { t: "Meet the trainer", d: "See the syllabus taught the way it is in class." },
              { t: "Get answers", d: "Batch timings, fees and EMI options, clarified." },
            ].map((step, i) => (
              <StaggerItem key={step.t} className="bg-[#161618] p-5">
                <span className="font-mono text-xs text-[#F2B400]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[15px] font-semibold text-white">{step.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{step.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===================================================================
          6. TESTIMONIALS
         =================================================================== */}
      <section className="bg-[#F7F6F3] py-16 md:py-20">
        <div className="container-page space-y-10">
          <SectionHeading
            eyebrow="Learner Stories"
            title="Real career gains, powered by upskilling"
          />
          <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {LEARNER_GAINS.map((t) => (
              <StaggerItem
                key={t.name}
                className="flex flex-col justify-between gap-8 rounded-2xl border border-[#E7E5E1] bg-white p-6 md:p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote
                      aria-hidden="true"
                      className="h-7 w-7 fill-[#B5121B] text-[#B5121B]"
                      strokeWidth={0}
                    />
                    <span className="flex items-center gap-0.5" aria-label="Rated 5 out of 5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#F2B400] text-[#F2B400]" />
                      ))}
                    </span>
                  </div>
                  <blockquote className="text-[15px] leading-relaxed text-[#292929]">
                    {t.quote}
                  </blockquote>
                </div>
                <div className="flex items-center gap-3 border-t border-[#EFEDE9] pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-[#F2B400]">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">{t.name}</p>
                    <p className="text-xs text-[#7A7A7A]">{t.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ===================================================================
          7. CERTIFICATION
         =================================================================== */}
      <section id="certification" className="scroll-mt-32 bg-white py-16 md:py-24">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:order-2">
            <SectionHeading
              eyebrow="Certification"
              title="A credential that reflects real work"
              description={course.certificationInfo}
            />
            <Stagger className="mt-8 border-t border-[#E7E5E1]">
              {CERT_POINTS.map((p) => (
                <StaggerItem key={p.title} className="flex items-start gap-4 border-b border-[#E7E5E1] py-5">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B5121B]" strokeWidth={1.75} />
                  <div>
                    <p className="text-[15px] font-semibold text-[#111111]">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#666666]">{p.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <div className="rounded-2xl bg-[#F7F6F3] p-5 md:p-8">
              <div className="overflow-hidden rounded-md bg-white shadow-[0_24px_48px_-24px_rgba(17,17,17,0.35)]">
                <Image
                  src="/images/srikara-certificate.jpg"
                  alt="Srikara Academy Certificate of Achievement"
                  width={1024}
                  height={724}
                  unoptimized
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          8. FAQS + ENQUIRY FORM
         =================================================================== */}
      <section id="faqs" className="scroll-mt-32 border-t border-[#E7E5E1] bg-white py-16 md:py-20">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-7">
            <SectionHeading
              eyebrow="FAQs"
              title="Frequently asked questions"
              description={`Common questions about ${course.title}, batch timings and placement support.`}
            />

            {course.faqs.length > 0 && (
              <Stagger className="border-t border-[#E7E5E1]">
                {course.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  const panelId = `faq-panel-${idx}`;
                  return (
                    <StaggerItem key={faq.question} className="border-b border-[#E7E5E1]">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full cursor-pointer items-start justify-between gap-6 py-5 text-left"
                      >
                        <span className="text-base font-semibold leading-snug text-[#111111]">
                          {faq.question}
                        </span>
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D9D6D1] text-[#111111]">
                          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                      <Collapse open={isOpen} id={panelId}>
                        <p className="-mt-1 max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-[#555555]">
                          {faq.answer}
                        </p>
                      </Collapse>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            )}

            <div className="grid grid-cols-1 gap-4 rounded-xl bg-[#F7F6F3] p-5 sm:grid-cols-3">
              <a href={ACADEMY_INFO.phoneHref} className="group flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                <span>
                  <span className="block text-xs text-[#7A7A7A]">Call admissions</span>
                  <span className="block text-sm font-semibold text-[#111111] group-hover:text-[#B5121B]">
                    {ACADEMY_INFO.phoneDisplay}
                  </span>
                </span>
              </a>
              <a href={`mailto:${ACADEMY_INFO.email}`} className="group flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                <span className="min-w-0">
                  <span className="block text-xs text-[#7A7A7A]">Email us</span>
                  <span className="block truncate text-sm font-semibold text-[#111111] group-hover:text-[#B5121B]">
                    {ACADEMY_INFO.email}
                  </span>
                </span>
              </a>
              <a
                href={ACADEMY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B5121B]" />
                <span>
                  <span className="block text-xs text-[#7A7A7A]">Visit campus</span>
                  <span className="block text-sm font-semibold text-[#111111] group-hover:text-[#B5121B]">
                    Gandhipuram, Coimbatore
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div id="course-enquiry" className="scroll-mt-32 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E7E5E1] bg-white shadow-[0_24px_48px_-28px_rgba(17,17,17,0.35)]">
              <div aria-hidden="true" className="h-1 bg-[#B5121B]" />
              <div className="p-6 md:p-7">
                <div className="mb-5 border-b border-[#EFEDE9] pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B5121B]">
                    Admissions &amp; free demo
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold leading-snug text-[#111111]">
                    Enquire about {course.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#666666]">
                    Get the detailed syllabus, batch dates and a free demo slot.
                  </p>
                </div>
                <EnquiryForm
                  type="COURSE_ENQUIRY"
                  courses={allCoursesForForm}
                  defaultCourseSlug={course.slug}
                  defaultCourseTitle={course.title}
                  submitLabel="Request Syllabus & Demo"
                  sourcePage={`/courses/${course.slug}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          9. RELATED COURSES
         =================================================================== */}
      {relatedCourses.length > 0 && (
        <section className="border-t border-[#E7E5E1] bg-[#F7F6F3] py-16 md:py-20">
          <div className="container-page space-y-10">
            <SectionHeading
              eyebrow="Keep Learning"
              title="Explore related courses"
              action={
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#B5121B] underline-offset-4 hover:underline"
                >
                  View all courses <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />

            <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedCourses.map((rc) => {
                const rcLogos = collectStackLogos(effectiveTools(rc), 4);
                return (
                  <StaggerItem key={rc.id}>
                    <Link
                      href={`/courses/${rc.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E5E1] bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#CFCCC6] hover:shadow-[0_18px_36px_-20px_rgba(17,17,17,0.25)]"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-[#1A1A1D]">
                        {rc.image ? (
                          <Image
                            src={rc.image}
                            alt={rc.title}
                            fill
                            unoptimized={rc.image.startsWith("http")}
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center px-4 text-center">
                            <span className="line-clamp-2 text-xs font-semibold text-white/70">
                              {rc.title}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-4 p-5">
                        <div className="flex-1">
                          <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-[#111111] group-hover:text-[#B5121B]">
                            {rc.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-sm text-[#666666]">
                            {rc.shortDescription}
                          </p>
                        </div>
                        {rcLogos.length > 0 && (
                          <span className="flex items-center gap-1.5">
                            {rcLogos.map((logo) => (
                              <LogoTile key={logo.src} logo={logo} size="sm" />
                            ))}
                          </span>
                        )}
                        <div className="flex items-center justify-between border-t border-[#EFEDE9] pt-4 text-xs font-medium text-[#555555]">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" />
                            {rc.duration}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#B5121B]">
                            View Syllabus <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </section>
      )}
    </div>
  );
}
