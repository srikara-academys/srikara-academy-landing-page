"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CAREER_PATHS } from "@/components/features/courses/catalog/catalog-data";

export function CareerPathCards() {
  return (
    <section className="py-6 md:py-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#141418] via-[#1C1826] to-[#111111] px-6 py-12 text-white shadow-xl md:px-10 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#B5121B]/20 blur-3xl"
          />

          <div className="relative z-10 text-center space-y-2 mb-10">
            <h2 className="heading-2 text-white">Pick a Career Path</h2>
            <p className="text-sm text-white/70 max-w-xl mx-auto">
              Structured multi-month bootcamps combining live classroom practice, real projects, and placement readiness.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAREER_PATHS.map((path) => (
              <div
                key={path.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-white/25"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={path.image}
                      alt={path.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                      {path.badges.map((b) => (
                        <span
                          key={b}
                          className="rounded bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <h3 className="text-base font-semibold leading-snug text-white">
                      {path.title}
                    </h3>

                    <div className="space-y-2">
                      {path.pills.map((pill) => (
                        <div
                          key={pill}
                          className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/85"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F2B400]" />
                          <span>{pill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    href={path.href}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#B5121B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#8F0010]"
                  >
                    Know More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
