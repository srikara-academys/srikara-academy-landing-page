"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Primitives";
import type { Testimonial } from "@/types";

interface TestimonialsTabProps {
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  notify: (msg: string) => void;
}

export function TestimonialsTab({
  testimonials,
  setTestimonials,
  notify,
}: TestimonialsTabProps) {
  const [testName, setTestName] = React.useState("");
  const [testCourse, setTestCourse] = React.useState("");
  const [testQuote, setTestQuote] = React.useState("");

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: testName,
        courseName: testCourse,
        quote: testQuote,
        published: true,
        sortOrder: testimonials.length + 1,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setTestimonials((prev) => [...prev, json.testimonial]);
      setTestName("");
      setTestCourse("");
      setTestQuote("");
      notify("Testimonial published.");
    } else {
      notify(json.error || "Unable to save testimonial.");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <form
        onSubmit={saveTestimonial}
        className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
      >
        <h2 className="text-lg font-bold text-[#111111]">
          Add Student Testimonial
        </h2>
        <Input
          required
          placeholder="Learner Name"
          value={testName}
          onChange={(e) => setTestName(e.target.value)}
        />
        <Input
          required
          placeholder="Course Completed"
          value={testCourse}
          onChange={(e) => setTestCourse(e.target.value)}
        />
        <Textarea
          required
          placeholder="Verified Testimonial Quote"
          value={testQuote}
          onChange={(e) => setTestQuote(e.target.value)}
        />
        <Button type="submit" variant="primary" className="w-full">
          Save Testimonial
        </Button>
      </form>

      <div className="xl:col-span-7 space-y-3">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="flex items-start justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
          >
            <div>
              <h3 className="text-sm font-bold text-[#111111]">
                {t.name} ({t.courseName})
              </h3>
              <p className="mt-1 text-xs text-[#666666]">{t.quote}</p>
            </div>
            <button
              type="button"
              onClick={async () => {
                const res = await fetch(
                  `/api/admin/testimonials?id=${encodeURIComponent(t.id)}`,
                  { method: "DELETE" }
                );
                if (res.ok) {
                  setTestimonials((prev) => prev.filter((x) => x.id !== t.id));
                  notify("Testimonial deleted.");
                }
              }}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
