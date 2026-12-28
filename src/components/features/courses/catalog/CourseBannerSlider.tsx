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

  const touchX = React.useRef<number | null>(null);
  const go = (dir: 1 | -1) =>
    setSlideIdx((prev) => (prev + dir + BANNER_SLIDES.length) % BANNER_SLIDES.length);

  return (
    <section
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setBannerPaused(true);
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }
        touchX.current = null;
        setBannerPaused(false);
      }}
      aria-label="Featured course banners"
      className="group relative w-full overflow-hidden border-b border-[#EAEAEA] bg-[#F4F3F0]"
      onMouseEnter={() => setBannerPaused(true)}
      onMouseLeave={() => setBannerPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${slideIdx * 100}%)` }}
      >
        {BANNER_SLIDES.map((slide, idx) => (
          <Link
            key={slide.id}
            href={slide.href}
            aria-hidden={idx !== slideIdx}
            tabIndex={idx === slideIdx ? 0 : -1}
            className="relative block aspect-[3/1] w-full shrink-0"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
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
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 md:flex cursor-pointer items-center justify-center p-2 text-[#111111] transition-[color,opacity,transform] hover:text-[#B5121B] md:left-4 opacity-90 hover:opacity-100"
      >
        <ChevronLeft aria-hidden="true" className="absolute h-8 w-8 text-white lg:h-10 lg:w-10" strokeWidth={5} />
        <ChevronLeft aria-hidden="true" className="relative h-8 w-8 lg:h-10 lg:w-10" strokeWidth={2.25} />
      </button>

      <button
        type="button"
        aria-label="Next banner slide"
        onClick={() => setSlideIdx((prev) => (prev + 1) % BANNER_SLIDES.length)}
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 md:flex cursor-pointer items-center justify-center p-2 text-[#111111] transition-[color,opacity,transform] hover:text-[#B5121B] md:right-4 opacity-90 hover:opacity-100"
      >
        <ChevronRight aria-hidden="true" className="absolute h-8 w-8 text-white lg:h-10 lg:w-10" strokeWidth={5} />
        <ChevronRight aria-hidden="true" className="relative h-8 w-8 lg:h-10 lg:w-10" strokeWidth={2.25} />
      </button>

      <div className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-2 md:bottom-4">
        {BANNER_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === slideIdx ? "true" : undefined}
            onClick={() => setSlideIdx(idx)}
            className={`h-2 cursor-pointer rounded-full shadow-sm transition-all ${
              idx === slideIdx ? "w-7 bg-[#B5121B]" : "w-2 bg-white/90 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
