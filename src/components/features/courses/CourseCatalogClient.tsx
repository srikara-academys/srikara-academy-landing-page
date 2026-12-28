"use client";

import * as React from "react";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import { EmptyState } from "@/components/ui/States";
import { Input } from "@/components/ui/Primitives";
import { CareerPathCards } from "@/components/features/courses/catalog/CareerPathCards";
import { CatalogCourseCard } from "@/components/features/courses/catalog/CatalogCourseCard";
import { CounsellingCallbackStrip } from "@/components/features/courses/catalog/CounsellingCallbackStrip";
import { CourseBannerSlider } from "@/components/features/courses/catalog/CourseBannerSlider";
import { CourseFilterSidebar } from "@/components/features/courses/catalog/CourseFilterSidebar";
import {
  MODE_OPTIONS,
  formatLevel,
  parseHours,
  type SortOption,
} from "@/components/features/courses/catalog/catalog-data";
import type { Course, CourseCategory, TrainingMode } from "@/types";

interface CourseCatalogClientProps {
  courses: Course[];
  sheetNewCourses?: Course[];
  sheetStarterCourses?: Course[];
  sheetExploreCourses?: Course[];
  categories: CourseCategory[];
  siteContent?: Record<string, string>;
}

export function CourseCatalogClient({
  courses,
  sheetNewCourses,
  sheetStarterCourses,
  sheetExploreCourses,
  categories,
  siteContent,
}: CourseCatalogClientProps) {
  const trendingTabs = React.useMemo(
    () =>
      categories.map((cat) => ({
        slug: cat.slug,
        label: cat.shortName || cat.name,
      })),
    [categories]
  );

  const [activeTrendingSlug, setActiveTrendingSlug] = React.useState<string>(
    trendingTabs[0]?.slug ?? ""
  );

  const selectedTrendingSlug = trendingTabs.some(
    (t) => t.slug === activeTrendingSlug
  )
    ? activeTrendingSlug
    : (trendingTabs[0]?.slug ?? "");

  const trendingCourses = React.useMemo(() => {
    if (!selectedTrendingSlug) return courses.slice(0, 4);
    return courses
      .filter((c) => c.categorySlug === selectedTrendingSlug)
      .slice(0, 4);
  }, [courses, selectedTrendingSlug]);

  // Full "new courses" collection; the section previews the first four and
  // "View all New courses" filters the explorer down to this list.
  const allNewCourses = React.useMemo(() => {
    if (sheetNewCourses !== undefined) {
      return sheetNewCourses;
    }
    const aiOrFeatured = courses.filter(
      (c) =>
        c.featured ||
        c.title.toLowerCase().includes("ai") ||
        c.title.toLowerCase().includes("gen") ||
        c.title.toLowerCase().includes("ux")
    );
    return aiOrFeatured.length >= 4 ? aiOrFeatured : courses.slice(0, 4);
  }, [courses, sheetNewCourses]);

  const newCourses = React.useMemo(() => allNewCourses.slice(0, 4), [allNewCourses]);

  const foundationCourses = React.useMemo(() => {
    if (sheetStarterCourses !== undefined) {
      return sheetStarterCourses.slice(0, 4);
    }
    const starters = courses.filter(
      (c) =>
        c.level === "Beginner" ||
        c.durationGroup === "Short-Term (Under 40 Hrs)" ||
        c.level === "All Levels"
    );
    return (starters.length >= 4 ? starters : courses).slice(0, 4);
  }, [courses, sheetStarterCourses]);

  const [search, setSearch] = React.useState("");
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedModes, setSelectedModes] = React.useState<TrainingMode[]>([]);
  const [selectedLevels, setSelectedLevels] = React.useState<Course["level"][]>([]);
  const [selectedDurations, setSelectedDurations] = React.useState<
    Course["durationGroup"][]
  >([]);
  const [onlyNew, setOnlyNew] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortOption>("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const exploreRef = React.useRef<HTMLElement | null>(null);

  const jumpToExplore = (categorySlug?: string, newOnly = false) => {
    setSelectedCategories(categorySlug ? [categorySlug] : []);
    setOnlyNew(newOnly);
    exploreRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleItem = <T extends string>(
    setList: React.Dispatch<React.SetStateAction<T[]>>,
    value: T
  ) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => {
    setSearch("");
    setSelectedCategories([]);
    setSelectedModes([]);
    setSelectedLevels([]);
    setSelectedDurations([]);
    setOnlyNew(false);
    setSortBy("popular");
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedModes.length +
    selectedLevels.length +
    selectedDurations.length +
    (onlyNew ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const exploreCourses = React.useMemo(
    () =>
      sheetExploreCourses && sheetExploreCourses.length > 0
        ? sheetExploreCourses
        : courses,
    [courses, sheetExploreCourses]
  );

  // Only offer training-mode filters that would actually narrow the list
  // (e.g. hide it entirely when every course runs in every mode).
  const modeOptions = React.useMemo(
    () =>
      MODE_OPTIONS.map((m) => m.value).filter((mode) => {
        const count = exploreCourses.filter((c) => c.trainingModes.includes(mode)).length;
        return count > 0 && count < exploreCourses.length;
      }),
    [exploreCourses]
  );

  const filteredCourses = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = onlyNew ? allNewCourses : exploreCourses;
    const list = base.filter((course) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(course.categorySlug)
      ) {
        return false;
      }
      if (
        selectedModes.length > 0 &&
        !selectedModes.some((m) => course.trainingModes.includes(m))
      ) {
        return false;
      }
      if (selectedLevels.length > 0 && !selectedLevels.includes(course.level)) {
        return false;
      }
      if (
        selectedDurations.length > 0 &&
        !selectedDurations.includes(course.durationGroup)
      ) {
        return false;
      }
      if (q) {
        const hay =
          `${course.title} ${course.shortDescription} ${course.tools.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "duration-asc") {
      return [...list].sort((a, b) => parseHours(a.duration) - parseHours(b.duration));
    }
    if (sortBy === "title-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === "level") {
      return [...list].sort((a, b) => a.level.localeCompare(b.level));
    }
    return [...list].sort(
      (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder
    );
  }, [
    exploreCourses,
    allNewCourses,
    onlyNew,
    search,
    selectedCategories,
    selectedModes,
    selectedLevels,
    selectedDurations,
    sortBy,
  ]);

  return (
    <div className="bg-white">
      <CourseBannerSlider />

      <section className="py-12 md:py-16 bg-white">
        <div className="container-page space-y-8">
          <div className="text-center space-y-2">
            <h2 className="heading-2 text-[#111111]">
              {siteContent?.trending_section_title || "Trending Skills"}
            </h2>
            <p className="text-sm text-[#666666]">
              {siteContent?.trending_section_subtitle ||
                "Most-enrolled job-oriented tracks curated with Coimbatore & global hiring partners."}
            </p>
          </div>

          <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto border-b border-[#EAEAEA] pb-px">
            {trendingTabs.map((tab) => {
              const active = tab.slug === selectedTrendingSlug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setActiveTrendingSlug(tab.slug)}
                  className={`shrink-0 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-[#B5121B] text-[#B5121B]"
                      : "border-transparent text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {trendingCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {trendingCourses.map((course) => (
                <CatalogCourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#E5E5E5] bg-[#FAFAFA] py-10 text-center text-sm text-[#666666]">
              No courses published in this category yet.
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => jumpToExplore(selectedTrendingSlug)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B5121B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8F0010] cursor-pointer"
            >
              View all{" "}
              {trendingTabs.find((t) => t.slug === selectedTrendingSlug)?.label ?? ""}{" "}
              courses
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <CareerPathCards />

      <section className="py-12 md:py-14 bg-white">
        <div className="container-page space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="heading-2 text-[#111111]">
              {siteContent?.new_courses_title || "New Courses for you"}
            </h2>
            <p className="text-sm text-[#666666]">
              {siteContent?.new_courses_subtitle ||
                "Updated 2026 curricula with GenAI workflows, modern frameworks, and practical labs."}
            </p>
          </div>

          {newCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {newCourses.map((course) => (
                <CatalogCourseCard key={`new-${course.id}`} course={course} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#E5E5E5] bg-[#FAFAFA] py-10 text-center text-sm text-[#666666]">
              No new courses published yet.
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => jumpToExplore(undefined, true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#111111] bg-white px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              {siteContent?.new_courses_cta_label || "View all New courses"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-14 bg-[#FAFAFA] border-y border-[#EAEAEA]">
        <div className="container-page space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="heading-2 text-[#111111]">
              {siteContent?.starter_tracks_title ||
                "Starter & Free Demo Tracks"}
            </h2>
            <p className="text-sm text-[#666666]">
              {siteContent?.starter_tracks_subtitle ||
                "Begin with a free live demo class before enrolling in a full certification track."}
            </p>
          </div>

          {foundationCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {foundationCourses.map((course) => (
                <CatalogCourseCard
                  key={`starter-${course.id}`}
                  course={course}
                  footerActionLabel={
                    siteContent?.starter_tracks_cta_label || "Book Free Demo"
                  }
                  footerActionHref={`/book-demo?course=${encodeURIComponent(course.title)}`}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#E5E5E5] bg-white py-10 text-center text-sm text-[#666666]">
              No starter tracks published yet.
            </div>
          )}
        </div>
      </section>

      <section
        id="explore-all"
        ref={exploreRef}
        className="py-14 md:py-16 bg-white scroll-mt-20"
      >
        <div className="container-page space-y-6">
          <div className="flex flex-col gap-4 border-b border-[#EAEAEA] pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="heading-2 text-[#111111]">Explore all courses</h2>
              <p className="mt-1 text-xs md:text-sm text-[#666666]">
                Showing {filteredCourses.length} of {exploreCourses.length} published courses
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#888888]" />
                <Input
                  aria-label="Search courses"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search course or skill..."
                  className="h-9 pl-9 text-sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-courses"
                  className="text-xs font-medium text-[#666666] shrink-0"
                >
                  Sort by:
                </label>
                <select
                  id="sort-courses"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-9 rounded-lg border border-[#E5E5E5] bg-white px-3 text-xs font-semibold text-[#111111] focus:border-[#B5121B] focus:outline-none"
                >
                  <option value="popular">Popular</option>
                  <option value="duration-asc">Duration: Short to Long</option>
                  <option value="title-asc">Title: A–Z</option>
                  <option value="level">Level</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-semibold text-[#111111] lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <CourseFilterSidebar
              categories={categories}
              modeOptions={modeOptions}
              mobileFiltersOpen={mobileFiltersOpen}
              activeFilterCount={activeFilterCount}
              selectedCategories={selectedCategories}
              selectedModes={selectedModes}
              selectedLevels={selectedLevels}
              selectedDurations={selectedDurations}
              onToggleCategory={(slug) => toggleItem(setSelectedCategories, slug)}
              onToggleMode={(mode) => toggleItem(setSelectedModes, mode)}
              onToggleLevel={(lvl) => toggleItem(setSelectedLevels, lvl)}
              onToggleDuration={(dur) => toggleItem(setSelectedDurations, dur)}
              onClearAll={clearAllFilters}
            />

            <div className="lg:col-span-9 space-y-5">
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {onlyNew && (
                    <button
                      type="button"
                      onClick={() => setOnlyNew(false)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#B5121B]/10 px-3 py-1 text-xs font-semibold text-[#B5121B] hover:bg-[#B5121B]/15 cursor-pointer"
                    >
                      New courses
                      <X className="h-3 w-3" />
                    </button>
                  )}
                  {selectedCategories.map((slug) => {
                    const label =
                      categories.find((c) => c.slug === slug)?.shortName ?? slug;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => toggleItem(setSelectedCategories, slug)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
                      >
                        {label}
                        <X className="h-3 w-3" />
                      </button>
                    );
                  })}
                  {selectedModes.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleItem(setSelectedModes, m)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
                    >
                      {MODE_OPTIONS.find((o) => o.value === m)?.label ?? m}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                  {selectedLevels.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => toggleItem(setSelectedLevels, l)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-medium text-[#111111] hover:bg-[#EAEAEA] cursor-pointer"
                    >
                      {formatLevel(l)}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              )}

              {filteredCourses.length === 0 ? (
                <EmptyState
                  title="No matching courses found"
                  description="Try clearing a filter or searching with another keyword."
                  actionLabel="Reset All Filters"
                  onReset={clearAllFilters}
                />
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCourses.map((course) => (
                    <CatalogCourseCard key={`all-${course.id}`} course={course} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CounsellingCallbackStrip />
    </div>
  );
}
