"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  MessageSquareCheck,
  Users,
} from "lucide-react";

export function WhyChooseSection() {
  const prefersReduced = useReducedMotion();
  // false => 1st yellow, 2nd white, 3rd yellow
  // true  => 1st white, 2nd yellow, 3rd white
  const [swapped, setSwapped] = React.useState(false);

  const toggleAlternatingColors = () => setSwapped((prev) => !prev);
  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleAlternatingColors();
    }
  };

  const isFirstYellow = !swapped;
  const isSecondYellow = swapped;
  const isThirdYellow = !swapped;

  const yellowCardClasses =
    "border-[#F2B400]/45 bg-[#F2B400]/10 hover:border-[#F2B400]";
  const whiteCardClasses =
    "border-[#E5E5E5] bg-white hover:border-[#B5121B]/40";

  return (
    <section
      aria-labelledby="why-srikara-heading"
      className="relative overflow-hidden border-b border-[#E5E5E5] bg-white py-16 md:py-24"
    >
      {/* Signature Diagonal Red Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-12 hidden h-64 w-64 -skew-x-12 rounded-3xl bg-[#B5121B]/[0.03] lg:block"
      />

      <div className="container-page relative z-10">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5121B]/20 bg-[#F5F5F5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B5121B]">
              <span className="signature-slash" />
              <span>Why Srikara Academy</span>
            </div>
            <h2
              id="why-srikara-heading"
              className="heading-2 mt-3 text-[#111111]"
            >
              Built Around{" "}
              <span className="text-[#B5121B]">Real Outcomes</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#666666] md:text-base">
              Every module, lab, and mock interview is engineered to bridge the
              gap between classroom learning and hiring expectations.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#B5121B]"
          >
            <span>Book Free Counselling</span>
            <ArrowRight className="h-4 w-4 text-[#F2B400]" />
          </Link>
        </div>

        {/* 12-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Bento 1: Large Featured Dark Card (Live Projects) */}
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#111111] p-7 text-white shadow-lg md:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#B5121B]/35 blur-2xl transition-transform duration-500 group-hover:scale-125"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B5121B] text-white">
                  <FolderGit2 className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-[#F2B400]/40 bg-[#F2B400]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F2B400]">
                  80% Hands-On Labs
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold tracking-tight">
                Live Industry Projects & Portfolio
              </h3>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/80">
                Instead of passive slides, you build real full-stack apps,
                Power BI dashboards, GST filings in Zoho Books, or live ad
                campaigns that recruiters can verify.
              </p>
            </div>
            <div className="relative z-10 mt-6 flex flex-wrap gap-2">
              {["GitHub & Portfolio", "Live Company Data", "Weekly Code Reviews"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.article>

          {/* Bento 2: MNC Mentors */}
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E5E5] bg-[#F5F5F5] p-7 transition-all hover:border-[#B5121B]/40 hover:bg-white hover:shadow-md md:col-span-5"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#B5121B] shadow-xs transition-colors group-hover:bg-[#B5121B] group-hover:text-white">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-[#111111]">
                Practitioner Mentors
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                Learn directly from working engineers, chartered finance
                specialists, and performance marketers with 8–15+ years in top
                MNCs.
              </p>
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#B5121B]">
              Small Batch Ratio · Personal Feedback
            </p>
          </motion.article>

          {/* Bento 3: Placement Cell */}
          <motion.article
            role="button"
            tabIndex={0}
            onClick={toggleAlternatingColors}
            onKeyDown={handleCardKeyDown}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className={`group flex cursor-pointer select-none flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:col-span-4 ${
              isFirstYellow ? yellowCardClasses : whiteCardClasses
            }`}
          >
            <div>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                  isFirstYellow
                    ? "bg-[#111111] text-[#F2B400]"
                    : "bg-[#B5121B]/10 text-[#B5121B] group-hover:bg-[#B5121B] group-hover:text-white"
                }`}
              >
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#111111]">
                Dedicated Placement Support
              </h3>
              <p
                className={`mt-1.5 text-sm transition-colors duration-300 ${
                  isFirstYellow ? "text-[#292929]" : "text-[#666666]"
                }`}
              >
                120+ hiring partners across Coimbatore, Chennai & Bengaluru with
                direct interview scheduling.
              </p>
            </div>
          </motion.article>

          {/* Bento 4: Official Certification */}
          <motion.article
            role="button"
            tabIndex={0}
            onClick={toggleAlternatingColors}
            onKeyDown={handleCardKeyDown}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className={`group flex cursor-pointer select-none flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:col-span-4 ${
              isSecondYellow ? yellowCardClasses : whiteCardClasses
            }`}
          >
            <div>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                  isSecondYellow
                    ? "bg-[#111111] text-[#F2B400]"
                    : "bg-[#B5121B]/10 text-[#B5121B] group-hover:bg-[#B5121B] group-hover:text-white"
                }`}
              >
                <Award className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#111111]">
                Official Certifications
              </h3>
              <p
                className={`mt-1.5 text-sm transition-colors duration-300 ${
                  isSecondYellow ? "text-[#292929]" : "text-[#666666]"
                }`}
              >
                Industry-recognized credentials including Official Zoho Books
                Partner training & verified project certificates.
              </p>
            </div>
          </motion.article>

          {/* Bento 5: Daily Practice + Mock Interviews */}
          <motion.article
            role="button"
            tabIndex={0}
            onClick={toggleAlternatingColors}
            onKeyDown={handleCardKeyDown}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            className={`group flex cursor-pointer select-none flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:col-span-4 ${
              isThirdYellow ? yellowCardClasses : whiteCardClasses
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                    isThirdYellow
                      ? "bg-[#111111] text-[#F2B400]"
                      : "bg-[#111111]/8 text-[#111111] group-hover:bg-[#111111] group-hover:text-[#F2B400]"
                  }`}
                >
                  <Code2 className="h-5 w-5" />
                </span>
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                    isThirdYellow
                      ? "bg-white/80 text-[#B5121B]"
                      : "bg-[#B5121B]/10 text-[#B5121B]"
                  }`}
                >
                  <MessageSquareCheck className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#111111]">
                Daily Practice & Mock Rounds
              </h3>
              <p
                className={`mt-1.5 text-sm transition-colors duration-300 ${
                  isThirdYellow ? "text-[#292929]" : "text-[#666666]"
                }`}
              >
                Structured daily lab assignments, ATS resume workshops, and
                technical + HR mock interviews.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
