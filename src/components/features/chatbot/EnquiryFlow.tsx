"use client";

import * as React from "react";
import type { Course } from "@/types";
import { ENQUIRY_CATEGORIES } from "@/components/features/chatbot/constants";

interface EnquiryFlowProps {
  coursesList: Course[];
  enqName: string;
  setEnqName: (v: string) => void;
  enqMobile: string;
  setEnqMobile: (v: string) => void;
  enqEmail: string;
  setEnqEmail: (v: string) => void;
  enqCategory: string;
  setEnqCategory: (v: string) => void;
  enqCourse: string;
  setEnqCourse: (v: string) => void;
  enqMessage: string;
  setEnqMessage: (v: string) => void;
  enqSubmitting: boolean;
  enqError: string;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export function EnquiryFlow({
  coursesList,
  enqName,
  setEnqName,
  enqMobile,
  setEnqMobile,
  enqEmail,
  setEnqEmail,
  enqCategory,
  setEnqCategory,
  enqCourse,
  setEnqCourse,
  enqMessage,
  setEnqMessage,
  enqSubmitting,
  enqError,
  onSubmit,
  onCancel,
}: EnquiryFlowProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#B90012]">
          Send an Enquiry
        </span>
        <button
          type="button"
          onClick={onCancel}
          className="text-[11px] font-semibold text-[#666666] cursor-pointer"
        >
          Cancel
        </button>
      </div>

      <input
        type="text"
        required
        minLength={2}
        placeholder="Your Name *"
        value={enqName}
        onChange={(e) => setEnqName(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <input
        type="tel"
        required
        placeholder="Mobile Number *"
        value={enqMobile}
        onChange={(e) => setEnqMobile(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <input
        type="email"
        required
        placeholder="Email Address *"
        value={enqEmail}
        onChange={(e) => setEnqEmail(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <select
        value={enqCategory}
        onChange={(e) => setEnqCategory(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      >
        {ENQUIRY_CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <select
        value={enqCourse}
        onChange={(e) => setEnqCourse(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      >
        {coursesList.map((c) => (
          <option key={c.id} value={c.title}>
            {c.title}
          </option>
        ))}
      </select>
      <textarea
        rows={2}
        required
        placeholder="Your message or question *"
        value={enqMessage}
        onChange={(e) => setEnqMessage(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      {enqError && (
        <p className="text-[11px] font-semibold text-[#B90012]">{enqError}</p>
      )}
      <button
        type="submit"
        disabled={enqSubmitting}
        className="w-full rounded-xl bg-[#B90012] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
      >
        {enqSubmitting ? "Saving..." : "Submit Enquiry →"}
      </button>
    </form>
  );
}
