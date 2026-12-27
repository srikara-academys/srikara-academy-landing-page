"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Star } from "lucide-react";
import type { Course } from "@/types";
import { getCourseRating } from "@/components/features/courses/catalog/catalog-data";

interface CatalogCourseCardProps {
  course: Course;
  footerActionLabel?: string;
  footerActionHref?: string;
}

export function CatalogCourseCard({
  course,
  footerActionLabel,
  footerActionHref,
}: CatalogCourseCardProps) {
  const rating = getCourseRating(course);
  const modeLabel = course.trainingModes.includes("CLASSROOM")
    ? "Classroom & Online"
    : "Live Online";

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B5121B]/40 hover:shadow-[0_14px_28px_-10px_rgba(17,17,17,0.12)]">
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-[#1C1C22] via-[#141418] to-[#2B0A0D]"
      >
        {course.image ? (
          <Image
            src={course.image}
            alt={course.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center">
            <span className="text-xs font-semibold tracking-wide text-white/70 line-clamp-2">
              {course.title}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#111111] shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B5121B]" />
          {modeLabel}
        </span>

        <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-md bg-[#111111]/90 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
          <Star className="h-3 w-3 fill-[#F2B400] text-[#F2B400]" />
          {rating}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link href={`/courses/${course.slug}`}>
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#B5121B]">
              {course.title}
            </h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#666666]">
            {course.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0F0F0] pt-3 text-xs text-[#555555]">
          <span className="inline-flex items-center gap-1 font-medium">
            <Clock className="h-3.5 w-3.5 text-[#888888]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1 font-medium">
            <BookOpen className="h-3.5 w-3.5 text-[#888888]" />
            {course.level === "Beginner to Intermediate" ? "Beginner+" : course.level}
          </span>
        </div>

        {footerActionLabel ? (
          <Link
            href={footerActionHref ?? `/courses/${course.slug}`}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F5F5F5] px-3 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#B5121B] hover:text-white"
          >
            {footerActionLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#111111]">
              {course.projects.length > 0
                ? `${course.projects.length}+ Live Projects`
                : "Certificate Included"}
            </span>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-[#B5121B] hover:underline"
            >
              Syllabus <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
