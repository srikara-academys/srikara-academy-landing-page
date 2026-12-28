import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buttonVariants } from "@/components/ui/Button";
import { CourseCard } from "@/components/shared/CourseCard";
import { CtaBanner } from "@/components/shared/CtaBanner";
import type { Course, CourseCategory } from "@/types";
import { Reveal, Stagger, StaggerItem } from "./course-motion";
import { ThemedHeroArtefact, ThemedHeroPhoto } from "./CourseHeroBackdrop";

export function CategoryLandingTemplate({
  category,
  courses,
  otherCategories,
}: {
  category: CourseCategory;
  courses: Course[];
  otherCategories: CourseCategory[];
}) {
  return (
    <>
      {/* Hero — course-related photographic backdrop + themed artefact */}
      <section className="relative overflow-hidden bg-[#111111] py-12 text-white md:py-16 lg:min-h-[520px]">
        <ThemedHeroPhoto title={category.name} slug={category.slug} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[3px] bg-[#B5121B]"
        />
        <div className="container-page relative z-10">
          <Breadcrumb
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
              { name: category.name, path: `/courses/${category.slug}` },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <Reveal as="p" y={10} className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2B400]">
                <span aria-hidden="true" className="signature-slash" />
                Course Category
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="heading-1 text-balance text-white">{category.name}</h1>
              </Reveal>
              <Reveal as="p" delay={0.12} className="max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
                {category.heroSummary}
              </Reveal>

              <Reveal delay={0.18} className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/book-demo"
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book a Free Demo</span>
                </Link>
                <Link
                  href="/courses"
                  className={buttonVariants({
                    variant: "outlineLight",
                    size: "lg",
                  })}
                >
                  <span>All Course Categories</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <ThemedHeroArtefact title={category.name} slug={category.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="border-b border-[#E5E5E5] bg-[#F5F5F5] py-5">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm font-medium text-[#292929]">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Practical Hands-On Training
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Real-World Projects &amp; Case Studies
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Classroom (Coimbatore), Online &amp; Hybrid
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#B90012]" />
            Resume &amp; Interview Readiness Support
          </span>
        </div>
      </section>

      {/* Courses in this Category */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="gold-accent-line mb-3" />
            <h2 className="heading-2 text-[#111111]">
              Programmes in {category.shortName}
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#666666]">
              Explore detailed curriculum modules, project work, and eligibility
              for each programme below.
            </p>
          </div>

          <Stagger as="div" className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <StaggerItem as="div" key={course.id}>
                <CourseCard course={course} categoryName={category.name} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Explore Other Categories */}
      <section className="py-14 bg-[#F5F5F5] border-t border-[#E5E5E5]">
        <div className="container-page">
          <h2 className="text-lg font-bold text-[#111111]">
            Explore Other Learning Tracks
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/courses/${cat.slug}`}
                className="flex items-center justify-between rounded-xl border border-[#E5E5E5] bg-white px-4 py-3.5 text-sm font-semibold text-[#111111] hover:border-[#B90012] hover:text-[#B90012] transition-colors"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
