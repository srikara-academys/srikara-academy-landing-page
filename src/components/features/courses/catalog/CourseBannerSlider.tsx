"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BANNER_SLIDES } from "@/components/features/courses/catalog/catalog-data";

export function CourseBannerSlider() {
  const [slideIdx, setSlideIdx] = React.useState(0);
  const [bannerPaused, setBannerPaused] = React.useState(false);

  React.useEffect(() => {
    if (bannerPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [bannerPaused]);

  return (
    <section
      aria-label="Featured course banners"
      className="border-b border-[#EAEAEA] bg-[#FAFAFA] py-4 md:py-6"
      onMouseEnter={() => setBannerPaused(true)}
      onMouseLeave={() => setBannerPaused(false)}
    >
      <div className="container-page">
        <div className="relative mx-auto max-w-[1024px] overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-sm">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {BANNER_SLIDES.map((slide, idx) => (
              <Link
                key={slide.id}
                href={slide.href}
                className="relative flex aspect-[1024/341] w-full shrink-0 items-center justify-center bg-white"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  width={1024}
                  height={341}
                  unoptimized
                  priority={idx === 0}
                  className="block h-auto w-full object-contain"
                />
              </Link>
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous banner slide"
            onClick={() =>
              setSlideIdx(
                (prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length
              )
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-[#E0E0E0] bg-white/95 text-[#111111] shadow-md transition-colors hover:bg-white hover:border-[#B5121B] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
          </button>

          <button
            type="button"
            aria-label="Next banner slide"
            onClick={() => setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full border border-[#E0E0E0] bg-white/95 text-[#111111] shadow-md transition-colors hover:bg-white hover:border-[#B5121B] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          {BANNER_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === slideIdx ? "w-7 bg-[#B5121B]" : "w-2 bg-[#D4D4D4] hover:bg-[#999999]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
