"use client";

import * as React from "react";
import { Calendar } from "lucide-react";
import type { Course } from "@/types";
import { getTodayIst } from "@/components/features/chatbot/constants";
import type { DemoSlotItem } from "@/components/features/chatbot/types";

interface DemoBookingFlowProps {
  coursesList: Course[];
  demoName: string;
  setDemoName: (v: string) => void;
  demoMobile: string;
  setDemoMobile: (v: string) => void;
  demoEmail: string;
  setDemoEmail: (v: string) => void;
  demoCourse: string;
  setDemoCourse: (v: string) => void;
  demoMode: "Online" | "In-Person (Coimbatore)";
  setDemoMode: (v: "Online" | "In-Person (Coimbatore)") => void;
  demoDate: string;
  setDemoDate: (v: string) => void;
  demoSlots: DemoSlotItem[];
  demoSlotNotice: string;
  demoSelectedSlot: string;
  setDemoSelectedSlot: (v: string) => void;
  demoLoadingSlots: boolean;
  demoSubmitting: boolean;
  demoError: string;
  demoConfirmedRef: string | null;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export function DemoBookingFlow({
  coursesList,
  demoName,
  setDemoName,
  demoMobile,
  setDemoMobile,
  demoEmail,
  setDemoEmail,
  demoCourse,
  setDemoCourse,
  demoMode,
  setDemoMode,
  demoDate,
  setDemoDate,
  demoSlots,
  demoSlotNotice,
  demoSelectedSlot,
  setDemoSelectedSlot,
  demoLoadingSlots,
  demoSubmitting,
  demoError,
  demoConfirmedRef,
  onSubmit,
  onCancel,
}: DemoBookingFlowProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B90012]">
          <Calendar className="h-3.5 w-3.5" />
          {demoConfirmedRef ? "Change Demo Booking" : "Book a Free Demo"}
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
        value={demoName}
        onChange={(e) => setDemoName(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <input
        type="tel"
        required
        placeholder="Mobile Number *"
        value={demoMobile}
        onChange={(e) => setDemoMobile(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <input
        type="email"
        placeholder="Email Address (Optional)"
        value={demoEmail}
        onChange={(e) => setDemoEmail(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      />
      <select
        value={demoCourse}
        onChange={(e) => setDemoCourse(e.target.value)}
        className="w-full rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
      >
        {coursesList.map((c) => (
          <option key={c.id} value={c.title}>
            {c.title}
          </option>
        ))}
      </select>

      <div className="grid grid-cols-2 gap-2">
        {(["Online", "In-Person (Coimbatore)"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setDemoMode(m)}
            className={`rounded-xl border py-1.5 text-[11px] font-bold cursor-pointer ${
              demoMode === m
                ? "border-[#B90012] bg-[#B90012] text-white"
                : "border-[#E5E5E5] bg-[#F5F5F5] text-[#111111]"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div>
        <label className="block text-[11px] font-semibold text-[#666666]">
          Preferred Date (Asia/Kolkata) *
        </label>
        <input
          type="date"
          required
          min={getTodayIst()}
          value={demoDate}
          onChange={(e) => setDemoDate(e.target.value)}
          className="mt-1 w-full rounded-xl border border-[#E5E5E5] px-3 py-2 text-xs focus:border-[#B90012] focus:outline-none"
        />
      </div>

      <div>
        <p className="text-[11px] font-semibold text-[#666666]">
          Time Slots (IST) *
        </p>
        {demoSlotNotice && (
          <p className="mt-0.5 text-[10px] leading-snug text-[#666666]">
            {demoSlotNotice}
          </p>
        )}
        {demoLoadingSlots ? (
          <p className="mt-1.5 text-[11px] text-[#666666]">Loading slots...</p>
        ) : (
          <div className="mt-1.5 grid grid-cols-1 gap-1.5">
            {demoSlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                disabled={!slot.available}
                onClick={() => setDemoSelectedSlot(slot.label)}
                className={`rounded-xl border px-3 py-1.5 text-left text-[11px] font-semibold transition-colors ${
                  !slot.available
                    ? "cursor-not-allowed border-[#E5E5E5] bg-[#F5F5F5] text-[#999999] line-through"
                    : demoSelectedSlot === slot.label
                      ? "border-[#B90012] bg-[#B90012] text-white cursor-pointer"
                      : "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#B90012] cursor-pointer"
                }`}
              >
                {slot.label} {!slot.available ? "(Unavailable)" : ""}
              </button>
            ))}
          </div>
        )}
      </div>

      {demoError && (
        <p className="text-[11px] font-semibold text-[#B90012]">{demoError}</p>
      )}

      <button
        type="submit"
        disabled={demoSubmitting}
        className="w-full rounded-xl bg-[#B90012] py-2.5 text-xs font-bold text-white hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
      >
        {demoSubmitting
          ? "Submitting..."
          : demoConfirmedRef
            ? "Update Demo Booking →"
            : "Submit Demo Request →"}
      </button>
    </form>
  );
}
