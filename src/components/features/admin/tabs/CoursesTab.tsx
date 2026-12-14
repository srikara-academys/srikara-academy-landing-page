"use client";

import * as React from "react";
import { Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, Input, Select, Textarea } from "@/components/ui/Primitives";
import { slugify } from "@/lib/utils";
import type { Course, CourseCategory } from "@/types";

interface CoursesTabProps {
  categories: CourseCategory[];
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  notify: (msg: string) => void;
}

export function CoursesTab({
  categories,
  courses,
  setCourses,
  notify,
}: CoursesTabProps) {
  const [editingCourseId, setEditingCourseId] = React.useState<string | null>(null);
  const [courseTitle, setCourseTitle] = React.useState("");
  const [courseSlug, setCourseSlug] = React.useState("");
  const [courseCategorySlug, setCourseCategorySlug] = React.useState(
    categories[0]?.slug || "technology-software-development"
  );
  const [courseSubtitle, setCourseSubtitle] = React.useState("");
  const [courseShortDesc, setCourseShortDesc] = React.useState("");
  const [courseOverview, setCourseOverview] = React.useState("");
  const [courseLevel, setCourseLevel] =
    React.useState<Course["level"]>("Beginner to Intermediate");
  const [courseDuration, setCourseDuration] = React.useState("50 Hours (7 Chapters)");
  const [courseTools, setCourseTools] = React.useState("Java, Spring Boot, SQL");
  const [courseModuleTitle, setCourseModuleTitle] = React.useState("Core Foundation Module");
  const [courseModuleTopics, setCourseModuleTopics] = React.useState(
    "Core concepts\nHands-on practical labs\nCapstone review"
  );
  const [courseFeatured, setCourseFeatured] = React.useState(false);

  const loadCourseForEdit = (c: Course) => {
    setEditingCourseId(c.id);
    setCourseTitle(c.title);
    setCourseSlug(c.slug);
    setCourseCategorySlug(c.categorySlug);
    setCourseSubtitle(c.subtitle);
    setCourseShortDesc(c.shortDescription);
    setCourseOverview(c.overview);
    setCourseLevel(c.level);
    setCourseDuration(c.duration);
    setCourseTools(c.tools.join(", "));
    setCourseModuleTitle(c.modules[0]?.title || "Core Module");
    setCourseModuleTopics((c.modules[0]?.topics || []).join("\n"));
    setCourseFeatured(c.featured);
  };

  const resetCourseForm = () => {
    setEditingCourseId(null);
    setCourseTitle("");
    setCourseSlug("");
    setCourseSubtitle("");
    setCourseShortDesc("");
    setCourseOverview("");
    setCourseTools("Python, SQL, Git");
    setCourseModuleTitle("Core Foundation Module");
    setCourseModuleTopics("Core concepts\nPractical labs\nGuided project");
    setCourseFeatured(false);
  };

  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.slug === courseCategorySlug);
    const payload = {
      id: editingCourseId || undefined,
      title: courseTitle,
      slug: courseSlug || slugify(courseTitle),
      subtitle: courseSubtitle || courseShortDesc,
      shortDescription: courseShortDesc,
      overview: courseOverview || courseShortDesc,
      categorySlug: courseCategorySlug,
      level: courseLevel,
      duration: courseDuration,
      durationGroup: "Standard (40–80 Hrs)" as const,
      trainingModes: ["CLASSROOM", "ONLINE", "HYBRID"] as const,
      featured: courseFeatured,
      published: true,
      image: cat?.image || "/images/cat-technology.jpg",
      eligibility: "Graduates, students, and career seekers.",
      certificationInfo: "Srikara Academy Course Completion Certificate.",
      learningObjectives: [
        "Master foundational concepts through daily practical labs",
        "Complete guided real-world assignments and portfolio projects",
      ],
      tools: courseTools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      practicalAssignments: ["Weekly practical lab tasks and reviews"],
      projects: ["Guided Industry Capstone Project"],
      careerOpportunities: ["Industry Specialist Trainee"],
      faqs: [
        {
          question: "Is a free demo session available?",
          answer: "Yes, book a free demo session before enrolling.",
        },
      ],
      modules: [
        {
          title: courseModuleTitle,
          topics: courseModuleTopics
            .split("\n")
            .map((t) => t.trim())
            .filter(Boolean),
          sortOrder: 1,
        },
      ],
    };

    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      notify(json.error || "Failed to save course.");
      return;
    }
    setCourses((prev) => {
      const idx = prev.findIndex((c) => c.id === json.course.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = json.course;
        return copy;
      }
      return [json.course, ...prev];
    });
    resetCourseForm();
    notify("Course saved to database.");
  };

  const removeCourse = async (id: string) => {
    const res = await fetch(`/api/admin/courses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      notify("Course deleted.");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <form
        onSubmit={saveCourse}
        className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#111111]">
            {editingCourseId ? "Edit Course & Syllabus" : "Add New Course"}
          </h2>
          {editingCourseId && (
            <button
              type="button"
              onClick={resetCourseForm}
              className="text-xs font-semibold text-[#B90012] hover:underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div>
          <label className="text-xs font-semibold text-[#292929]">
            Course Title *
          </label>
          <Input
            required
            value={courseTitle}
            onChange={(e) => {
              setCourseTitle(e.target.value);
              if (!editingCourseId) setCourseSlug(slugify(e.target.value));
            }}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#292929]">
              URL Slug *
            </label>
            <Input
              required
              value={courseSlug}
              onChange={(e) => setCourseSlug(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#292929]">
              Category *
            </label>
            <Select
              value={courseCategorySlug}
              onChange={(e) => setCourseCategorySlug(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.shortName}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#292929]">
              Level
            </label>
            <Select
              value={courseLevel}
              onChange={(e) =>
                setCourseLevel(e.target.value as Course["level"])
              }
            >
              <option value="Beginner">Beginner</option>
              <option value="Beginner to Intermediate">
                Beginner to Intermediate
              </option>
              <option value="Intermediate">Intermediate</option>
              <option value="All Levels">All Levels</option>
            </Select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#292929]">
              Duration
            </label>
            <Input
              required
              value={courseDuration}
              onChange={(e) => setCourseDuration(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#292929]">
            Short Description *
          </label>
          <Textarea
            required
            value={courseShortDesc}
            onChange={(e) => setCourseShortDesc(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-[#292929]">
            Tools (comma-separated)
          </label>
          <Input
            value={courseTools}
            onChange={(e) => setCourseTools(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-[#292929]">
            Primary Syllabus Module Title
          </label>
          <Input
            value={courseModuleTitle}
            onChange={(e) => setCourseModuleTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-[#292929]">
            Syllabus Topics (one per line)
          </label>
          <Textarea
            value={courseModuleTopics}
            onChange={(e) => setCourseModuleTopics(e.target.value)}
          />
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
          <input
            type="checkbox"
            checked={courseFeatured}
            onChange={(e) => setCourseFeatured(e.target.checked)}
            className="accent-[#B90012]"
          />
          Feature on Homepage
        </label>

        <Button type="submit" variant="primary" className="w-full">
          <Save className="h-4 w-4" />
          <span>{editingCourseId ? "Update Course" : "Create Course"}</span>
        </Button>
      </form>

      <div className="xl:col-span-7 space-y-3">
        {courses.map((c) => (
          <div
            key={c.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#E5E5E5] bg-white p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#111111]">
                  {c.title}
                </h3>
                {c.featured && <Badge variant="gold">Featured</Badge>}
              </div>
              <p className="text-xs text-[#666666] mt-0.5">
                /courses/{c.slug} · {c.duration} · {c.level}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => loadCourseForEdit(c)}
              >
                Edit
              </Button>
              <button
                type="button"
                aria-label={`Delete ${c.title}`}
                onClick={() => removeCourse(c.id)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] hover:bg-[#B90012]/10 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
