"use client";

import * as React from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import type { Course, CourseCategory, TrainingMode } from "@/types";
import {
  DURATION_OPTIONS,
  LEVEL_OPTIONS,
  MODE_OPTIONS,
  formatLevel,
} from "@/components/features/courses/catalog/catalog-data";

function FilterAccordion({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="border-b border-[#EAEAEA] py-3.5 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-[#292929] cursor-pointer"
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-[#666666] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

interface CourseFilterSidebarProps {
  categories: CourseCategory[];
  /** Modes that actually narrow the list; the group is hidden when empty. */
  modeOptions?: TrainingMode[];
  mobileFiltersOpen: boolean;
  activeFilterCount: number;
  selectedCategories: string[];
  selectedModes: TrainingMode[];
  selectedLevels: Course["level"][];
  selectedDurations: Course["durationGroup"][];
  onToggleCategory: (slug: string) => void;
  onToggleMode: (mode: TrainingMode) => void;
  onToggleLevel: (level: Course["level"]) => void;
  onToggleDuration: (duration: Course["durationGroup"]) => void;
  onClearAll: () => void;
}

export function CourseFilterSidebar({
  categories,
  modeOptions,
  mobileFiltersOpen,
  activeFilterCount,
  selectedCategories,
  selectedModes,
  selectedLevels,
  selectedDurations,
  onToggleCategory,
  onToggleMode,
  onToggleLevel,
  onToggleDuration,
  onClearAll,
}: CourseFilterSidebarProps) {
  const visibleModes = modeOptions
    ? MODE_OPTIONS.filter(
        (m) => modeOptions.includes(m.value) || selectedModes.includes(m.value)
      )
    : MODE_OPTIONS;
  return (
    <aside
      className={`lg:col-span-3 ${mobileFiltersOpen ? "block" : "hidden lg:block"}`}
    >
      <div className="sticky top-24 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-3">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111]">
            <SlidersHorizontal className="h-4 w-4 text-[#B5121B]" />
            Filter by
          </span>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-semibold text-[#B5121B] hover:underline cursor-pointer"
            >
              Reset all
            </button>
          )}
        </div>

        <FilterAccordion title="Category">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => onToggleCategory(cat.slug)}
                className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
              />
              <span className="truncate">{cat.shortName || cat.name}</span>
            </label>
          ))}
        </FilterAccordion>

        {visibleModes.length > 0 && (
        <FilterAccordion title="Training Mode">
          {visibleModes.map((mode) => (
            <label
              key={mode.value}
              className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedModes.includes(mode.value)}
                onChange={() => onToggleMode(mode.value)}
                className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
              />
              <span>{mode.label}</span>
            </label>
          ))}
        </FilterAccordion>
        )}

        <FilterAccordion title="Level">
          {LEVEL_OPTIONS.map((lvl) => (
            <label
              key={lvl}
              className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedLevels.includes(lvl)}
                onChange={() => onToggleLevel(lvl)}
                className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
              />
              <span>{formatLevel(lvl)}</span>
            </label>
          ))}
        </FilterAccordion>

        <FilterAccordion title="Duration" defaultOpen={false}>
          {DURATION_OPTIONS.map((dur) => (
            <label
              key={dur}
              className="flex items-center gap-2.5 text-xs text-[#292929] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedDurations.includes(dur)}
                onChange={() => onToggleDuration(dur)}
                className="h-3.5 w-3.5 rounded border-[#CCCCCC] accent-[#B5121B]"
              />
              <span>{dur}</span>
            </label>
          ))}
        </FilterAccordion>
      </div>
    </aside>
  );
}
