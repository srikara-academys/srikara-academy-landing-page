"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Primitives";
import { slugify } from "@/lib/utils";
import type { SuccessStory } from "@/types";

interface StoriesTabProps {
  stories: SuccessStory[];
  setStories: React.Dispatch<React.SetStateAction<SuccessStory[]>>;
  notify: (msg: string) => void;
}

export function StoriesTab({ stories, setStories, notify }: StoriesTabProps) {
  const [storyName, setStoryName] = React.useState("");
  const [storyCourse, setStoryCourse] = React.useState("");
  const [storyBefore, setStoryBefore] = React.useState("");
  const [storyOutcome, setStoryOutcome] = React.useState("");
  const [storyQuote, setStoryQuote] = React.useState("");

  const saveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/stories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: slugify(storyName),
        studentName: storyName,
        courseCompleted: storyCourse,
        previousStage: storyBefore,
        currentOutcome: storyOutcome,
        experienceQuote: storyQuote,
        verified: true,
        published: true,
        sortOrder: stories.length + 1,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setStories((prev) => [...prev, json.story]);
      setStoryName("");
      setStoryCourse("");
      setStoryBefore("");
      setStoryOutcome("");
      setStoryQuote("");
      notify("Success story added.");
    } else {
      notify(json.error || "Unable to add story.");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <form
        onSubmit={saveStory}
        className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
      >
        <h2 className="text-lg font-bold text-[#111111]">
          Add Verified Success Story
        </h2>
        <Input
          required
          placeholder="Student Name"
          value={storyName}
          onChange={(e) => setStoryName(e.target.value)}
        />
        <Input
          required
          placeholder="Course Completed"
          value={storyCourse}
          onChange={(e) => setStoryCourse(e.target.value)}
        />
        <Input
          required
          placeholder="Starting Background"
          value={storyBefore}
          onChange={(e) => setStoryBefore(e.target.value)}
        />
        <Input
          required
          placeholder="Verified Role / Career Outcome"
          value={storyOutcome}
          onChange={(e) => setStoryOutcome(e.target.value)}
        />
        <Textarea
          required
          placeholder="Approved Experience Quote"
          value={storyQuote}
          onChange={(e) => setStoryQuote(e.target.value)}
        />
        <Button type="submit" variant="primary" className="w-full">
          Add Success Story
        </Button>
      </form>

      <div className="xl:col-span-7 space-y-3">
        {stories.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
          >
            <div>
              <h3 className="text-sm font-bold text-[#111111]">
                {s.studentName} — {s.currentOutcome}
              </h3>
              <p className="text-xs text-[#666666]">
                {s.courseCompleted} · From: {s.previousStage}
              </p>
            </div>
            <button
              type="button"
              onClick={async () => {
                const res = await fetch(
                  `/api/admin/stories?id=${encodeURIComponent(s.id)}`,
                  { method: "DELETE" }
                );
                if (res.ok) {
                  setStories((prev) => prev.filter((x) => x.id !== s.id));
                  notify("Story removed.");
                }
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
