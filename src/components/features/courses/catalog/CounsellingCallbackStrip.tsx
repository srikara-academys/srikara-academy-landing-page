"use client";

import * as React from "react";
import { Award, CheckCircle2, Loader2, Users } from "lucide-react";

export function CounsellingCallbackStrip() {
  const [cbName, setCbName] = React.useState("");
  const [cbPhone, setCbPhone] = React.useState("");
  const [cbSending, setCbSending] = React.useState(false);
  const [cbDone, setCbDone] = React.useState(false);
  const [cbError, setCbError] = React.useState<string | null>(null);

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError(null);
    setCbSending(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "DEMO_BOOKING",
          fullName: cbName,
          mobileNumber: cbPhone,
          email: "callback@srikaraacademy.com",
          courseTitle: "All Courses Callback Request",
          trainingMode: "Classroom (Coimbatore)",
          consent: true,
          sourcePage: "/courses",
          website: "",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setCbError(
          json.error || "Please enter a valid name and 10-digit phone number."
        );
      } else {
        setCbDone(true);
        setCbName("");
        setCbPhone("");
      }
    } catch {
      setCbError("Unable to submit right now. Please call +91 98430 93936.");
    } finally {
      setCbSending(false);
    }
  };

  return (
    <section className="py-12 bg-[#141418] text-white">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F2B400]">
              <Users className="h-4 w-4" />
              Career Counselling Desk
            </div>
            <h2 className="heading-3 text-white">
              Not sure which course fits your career goal?
            </h2>
            <p className="text-sm text-white/75">
              Talk to our academic counsellor in Coimbatore for a free 15-minute skill roadmap &amp; demo session.
            </p>
          </div>

          <div className="lg:col-span-6">
            {cbDone ? (
              <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                <span>Thank you! Our counsellor will call you shortly.</span>
              </div>
            ) : (
              <form
                onSubmit={handleCallbackSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  required
                  value={cbName}
                  onChange={(e) => setCbName(e.target.value)}
                  placeholder="Your Name"
                  className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#F2B400] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={cbPhone}
                  onChange={(e) => setCbPhone(e.target.value)}
                  placeholder="10-Digit Mobile"
                  className="h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#F2B400] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={cbSending}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#B5121B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010] disabled:opacity-60 cursor-pointer"
                >
                  {cbSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Award className="h-4 w-4" />
                      Request Callback
                    </>
                  )}
                </button>
              </form>
            )}
            {cbError && <p className="mt-2 text-xs text-red-400">{cbError}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
