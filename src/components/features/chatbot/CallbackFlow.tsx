"use client";

import * as React from "react";
import type { Course } from "@/types";
import { getTodayIst } from "@/components/features/chatbot/constants";

interface CallbackFlowProps {
  coursesList: Course[];
  cbName: string;
  setCbName: (v: string) => void;
  cbMobile: string;
  setCbMobile: (v: string) => void;
  cbCourse: string;
  setCbCourse: (v: string) => void;
  cbDate: string;
  setCbDate: (v: string) => void;
  cbTime: string;
  setCbTime: (v: string) => void;
  cbMessage: string;
  setCbMessage: (v: string) => void;
  cbConsent: boolean;
  setCbConsent: (v: boolean) => void;
  cbSubmitting: boolean;
  cbError: string;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export function CallbackFlow({
  coursesList,
  cbName,
  setCbName,
  cbMobile,
  setCbMobile,
  cbCourse,
  setCbCourse,
  cbDate,
  setCbDate,
  cbTime,
  setCbTime,
  cbMessage,
  setCbMessage,
  cbConsent,
  setCbConsent,
  cbSubmitting,
  cbError,
  onSubmit,
  onCancel,
}: CallbackFlowProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#B90012]">
          Request a Callback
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
        placeholder="Full Name *"
        value={cbName}
        onChange={(e) => setCbName(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <input
        type="tel"
        required
        placeholder="Mobile Number *"
        value={cbMobile}
        onChange={(e) => setCbMobile(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <select
        value={cbCourse}
        onChange={(e) => setCbCourse(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      >
        {coursesList.map((c) => (
          <option key={c.id} value={c.title}>
            {c.title}
          </option>
        ))}
      </select>
      <div className="grid grid-cols-2 gap-2">
        <input
          type="date"
          required
          min={getTodayIst()}
          value={cbDate}
          onChange={(e) => setCbDate(e.target.value)}
          className="w-full rounded-xl border border-[#E5E5E5] px-2.5 py-2 text-xs focus:border-[#B90012] focus:outline-none"
        />
        <select
          value={cbTime}
          onChange={(e) => setCbTime(e.target.value)}
          className="w-full rounded-xl border border-[#E5E5E5] bg-white px-2.5 py-2 text-xs focus:border-[#B90012] focus:outline-none"
        >
          <option>09:30 AM – 11:30 AM</option>
          <option>11:30 AM – 02:00 PM</option>
          <option>02:00 PM – 05:00 PM</option>
          <option>05:00 PM – 08:00 PM</option>
        </select>
      </div>
      <textarea
        rows={2}
        placeholder="Additional message (optional)"
        value={cbMessage}
        onChange={(e) => setCbMessage(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <label className="flex items-start gap-2 text-[11px] text-[#666666] cursor-pointer">
        <input
          type="checkbox"
          checked={cbConsent}
          onChange={(e) => setCbConsent(e.target.checked)}
          className="mt-0.5 accent-[#B90012]"
        />
        <span>
          I consent to Srikara Academy contacting me via phone or email
          regarding my enquiry.
        </span>
      </label>
      {cbError && (
        <p className="text-[11px] font-semibold text-[#B90012]">{cbError}</p>
      )}
      <button
        type="submit"
        disabled={cbSubmitting}
        className="w-full rounded-xl bg-[#B90012] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
      >
        {cbSubmitting ? "Submitting..." : "Submit Callback Request →"}
      </button>
    </form>
  );
}
