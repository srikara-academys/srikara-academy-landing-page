import crypto from "node:crypto";
import type {
  AcademyDatabase,
  BlogPost,
  Course,
  CourseCategory,
  CourseModule,
  SiteContentItem,
  SuccessStory,
  Testimonial,
  TrainingMode,
  VideoStory,
} from "@/types";

export const DEFAULT_GOOGLE_SHEET_ID =
  "1GD39bNVc3h0mzZd40nCDLtuql5HSTpVGJuQeO8LfHM0";

export const SHEET_TABS = [
  "Explore Our Course Categories",
  "Student Success Stories",
  "Video Stories & Graduate Reviews",
  "Trending Skills",
  "New Courses for you",
  "Starter & Free Demo Tracks",
  "Explore All Courses",
  "explore all courses",
  "explore all course",
  "expore all course",
  "Courses",
  "Course_Syllabus",
  "Categories",
  "Blogs",
  "Success_Stories",
  "Video_Stories",
  "Graduate_Reviews",
  "Section_Titles",
] as const;

export interface SheetSyncPayload {
  courses?: Array<Record<string, unknown>>;
  newCourses?: Array<Record<string, unknown>>;
  starterCourses?: Array<Record<string, unknown>>;
  exploreCourses?: Array<Record<string, unknown>>;
  categories?: Array<Record<string, unknown>>;
  blogs?: Array<Record<string, unknown>>;
  successStories?: Array<Record<string, unknown>>;
  videoStories?: Array<Record<string, unknown>>;
  testimonials?: Array<Record<string, unknown>>;
  sectionTitles?: Array<Record<string, unknown>>;
}

function splitDelimited(val: unknown, delimiter: string): string[] {
  if (Array.isArray(val)) {
    return val.map((item) => String(item ?? "").trim()).filter(Boolean);
  }
  return String(val ?? "")
    .split(delimiter)
    .map((s) => s.trim())
    .filter(Boolean);
}

function toBool(val: unknown, fallback = false): boolean {
  if (typeof val === "boolean") return val;
  const s = String(val ?? "").trim().toUpperCase();
  if (s === "TRUE" || s === "YES" || s === "1") return true;
  if (s === "FALSE" || s === "NO" || s === "0") return false;
  return fallback;
}

function toNumber(val: unknown, fallback: number): number {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Converts standard Google Drive share links into direct image URLs so posters
 * and student photos work in next/image even if someone pastes a Drive view URL.
 */
export function normalizeMediaUrl(rawUrl: unknown, fallback = ""): string {
  const url = String(rawUrl ?? "").trim();
  if (!url) return fallback;

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (fileMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1600`;
  }
  const idMatch = url.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?(?:[^#]*&)?id=([^&#]+)/i);
  if (idMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w1600`;
  }
  return url;
}

export function normalizeVideoUrl(rawUrl: unknown, fallback = ""): string {
  const url = String(rawUrl ?? "").trim();
  if (!url) return fallback;

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (fileMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
  }
  const idMatch = url.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([^&#]+)/i);
  if (idMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
  }
  return url;
}

function normalizeLevel(val: unknown): Course["level"] {
  const s = String(val ?? "").trim().toLowerCase();
  if (s === "beginner") return "Beginner";
  if (s === "intermediate") return "Intermediate";
  if (s === "all levels" || s === "all") return "All Levels";
  return "Beginner to Intermediate";
}

function normalizeDurationGroup(val: unknown): Course["durationGroup"] {
  const s = String(val ?? "").trim().toLowerCase();
  if (s.includes("short") || s.includes("under 40")) {
    return "Short-Term (Under 40 Hrs)";
  }
  if (s.includes("mastery") || s.includes("100+")) {
    return "Mastery (100+ Hrs)";
  }
  return "Standard (40–80 Hrs)";
}

function normalizeTrainingModes(val: unknown): TrainingMode[] {
  const rawList = splitDelimited(val, ",");
  const valid: TrainingMode[] = [];
  for (const item of rawList) {
    const upper = item.toUpperCase();
    if (upper === "CLASSROOM" || upper === "ONLINE" || upper === "HYBRID") {
      if (!valid.includes(upper)) valid.push(upper);
    }
  }
  return valid.length > 0 ? valid : ["CLASSROOM", "ONLINE", "HYBRID"];
}

export function normalizeSheetSyncPayload(
  raw: SheetSyncPayload,
  currentDb: AcademyDatabase
): Partial<AcademyDatabase> {
  const updates: Partial<AcademyDatabase> = {};

  if (Array.isArray(raw.categories)) {
    const existingBySlug = new Map(
      currentDb.categories.map((c) => [c.slug, c])
    );
    const categories: CourseCategory[] = [];
    raw.categories.forEach((row, idx) => {
      const name = String(row.name ?? row.title ?? "").trim();
      const slug = String(row.slug ?? "").trim() || slugify(name);
      if (!slug || !name) return;
      const prev = existingBySlug.get(slug);
      const hasField = (a: unknown, b?: unknown) =>
        a !== undefined || b !== undefined;
      const pickText = (
        val: unknown,
        alt: unknown,
        prevVal: string | undefined
      ): string | undefined => {
        if (!hasField(val, alt)) return prevVal;
        const s = String(val ?? alt ?? "").trim();
        return s || undefined;
      };

      const description = hasField(row.description)
        ? String(row.description ?? "").trim()
        : (prev?.description ?? name);
      const tags = hasField(row.tags)
        ? splitDelimited(row.tags, ",")
        : (prev?.tags ?? []);
      const highlights = hasField(row.highlights)
        ? splitDelimited(row.highlights, "|")
        : (prev?.highlights ?? []);

      const hasImageColumn =
        row.poster_image_url !== undefined || row.image !== undefined;
      const resolvedImage = hasImageColumn
        ? normalizeMediaUrl(row.poster_image_url ?? row.image, "")
        : (prev?.image ?? "");

      categories.push({
        id: prev?.id ?? `cat-${crypto.randomUUID().slice(0, 8)}`,
        slug,
        name,
        shortName:
          String(row.shortName ?? row.short_name ?? "").trim() ||
          prev?.shortName ||
          name,
        subtitle: pickText(row.subtitle, undefined, prev?.subtitle),
        badge: pickText(row.badge, undefined, prev?.badge),
        duration: pickText(row.duration, undefined, prev?.duration),
        tags,
        highlights,
        description,
        heroSummary:
          String(row.heroSummary ?? row.hero_summary ?? "").trim() ||
          prev?.heroSummary ||
          description,
        image: resolvedImage,
        sortOrder: toNumber(row.sortOrder ?? row.sort_order, idx + 1),
      });
    });
    updates.categories = categories;
  }

  const activeCategories = updates.categories ?? currentDb.categories;
  const categoryIdBySlug = new Map(
    activeCategories.map((c) => [c.slug, c.id])
  );

  const normalizeCourseRows = (
    rows: Array<Record<string, unknown>>,
    existingList: Course[]
  ): Course[] => {
    const existingBySlug = new Map(existingList.map((c) => [c.slug, c]));
    const list: Course[] = [];
    rows.forEach((row, idx) => {
      const title = String(row.title ?? "").trim();
      const slug = String(row.slug ?? "").trim() || slugify(title);
      if (!slug || !title) return;
      const prev = existingBySlug.get(slug);
      const hasField = (a: unknown, b?: unknown) =>
        a !== undefined || b !== undefined;
      const pickText = (
        val: unknown,
        alt: unknown,
        prevVal: string | undefined,
        fallback = ""
      ): string => {
        if (!hasField(val, alt)) return prevVal ?? fallback;
        return String(val ?? alt ?? "").trim();
      };

      const rawCategorySlug = pickText(
        row.categorySlug,
        row.category_slug,
        prev?.categorySlug,
        activeCategories[0]?.slug || "technology-software-development"
      );
      const categorySlug =
        rawCategorySlug ||
        activeCategories[0]?.slug ||
        "technology-software-development";

      const rawModules = Array.isArray(row.modules) ? row.modules : [];
      const modules: CourseModule[] =
        row.modules !== undefined
          ? rawModules.map((m, mIdx) => {
              const mod = m as Record<string, unknown>;
              return {
                id:
                  String(mod.id ?? "").trim() ||
                  prev?.modules[mIdx]?.id ||
                  `mod-${crypto.randomUUID().slice(0, 8)}`,
                title: String(mod.title ?? mod.module_title ?? `Module ${mIdx + 1}`).trim(),
                topics: splitDelimited(mod.topics, "|"),
                sortOrder: toNumber(mod.sortOrder ?? mod.module_order, mIdx + 1),
              };
            })
          : prev?.modules ?? [
              {
                id: `mod-${crypto.randomUUID().slice(0, 8)}`,
                title: "Core Curriculum",
                topics: ["Foundations & Practical Workshops"],
                sortOrder: 1,
              },
            ];

      const shortDescription = pickText(
        row.shortDescription,
        row.short_description,
        prev?.shortDescription,
        title
      );

      const learningObjectives = hasField(
        row.learningObjectives,
        row.learning_objectives
      )
        ? splitDelimited(row.learningObjectives ?? row.learning_objectives, "|")
        : (prev?.learningObjectives ?? [shortDescription]);
      const tools = hasField(row.tools)
        ? splitDelimited(row.tools, ",")
        : (prev?.tools ?? ["Industry Tools"]);
      const practicalAssignments = hasField(
        row.practicalAssignments,
        row.practical_assignments
      )
        ? splitDelimited(
            row.practicalAssignments ?? row.practical_assignments,
            "|"
          )
        : (prev?.practicalAssignments ?? []);
      const projects = hasField(row.projects)
        ? splitDelimited(row.projects, "|")
        : (prev?.projects ?? []);
      const careerOpportunities = hasField(
        row.careerOpportunities,
        row.career_opportunities
      )
        ? splitDelimited(
            row.careerOpportunities ?? row.career_opportunities,
            ","
          )
        : (prev?.careerOpportunities ?? []);

      const hasCourseImageColumn =
        row.poster_image_url !== undefined || row.image !== undefined;
      const resolvedCourseImage = hasCourseImageColumn
        ? normalizeMediaUrl(row.poster_image_url ?? row.image, "")
        : (prev?.image ?? "");

      list.push({
        id: prev?.id ?? `course-${crypto.randomUUID().slice(0, 8)}`,
        slug,
        title,
        subtitle: pickText(row.subtitle, undefined, prev?.subtitle, shortDescription),
        shortDescription,
        overview: pickText(row.overview, undefined, prev?.overview, shortDescription),
        categoryId:
          categoryIdBySlug.get(categorySlug) ??
          prev?.categoryId ??
          activeCategories[0]?.id ??
          "cat-tech",
        categorySlug,
        level: row.level ? normalizeLevel(row.level) : prev?.level ?? "Beginner",
        duration: pickText(row.duration, undefined, prev?.duration, "40 Hours"),
        durationGroup:
          row.durationGroup ?? row.duration_group
            ? normalizeDurationGroup(row.durationGroup ?? row.duration_group)
            : prev?.durationGroup ?? "Standard (40–80 Hrs)",
        stats: prev?.stats,
        trainingModes: row.trainingModes ?? row.training_modes
          ? normalizeTrainingModes(row.trainingModes ?? row.training_modes)
          : prev?.trainingModes ?? ["CLASSROOM", "ONLINE", "HYBRID"],
        featured:
          row.featured !== undefined
            ? toBool(row.featured, false)
            : prev?.featured ?? false,
        published:
          row.published !== undefined
            ? toBool(row.published, true)
            : prev?.published ?? true,
        image: resolvedCourseImage,
        eligibility: pickText(
          row.eligibility,
          undefined,
          prev?.eligibility,
          "Students, graduates, and working professionals."
        ),
        certificationInfo: pickText(
          row.certificationInfo,
          row.certification_info,
          prev?.certificationInfo,
          "Srikara Academy Course Completion Certificate."
        ),
        learningObjectives,
        tools,
        practicalAssignments,
        projects,
        careerOpportunities,
        faqs: prev?.faqs ?? [],
        modules,
        sortOrder: toNumber(row.sortOrder ?? row.sort_order, idx + 1),
      });
    });
    return list;
  };

  if (Array.isArray(raw.courses)) {
    updates.courses = normalizeCourseRows(raw.courses, currentDb.courses);
  }

  if (Array.isArray(raw.newCourses)) {
    updates.newCourses = normalizeCourseRows(
      raw.newCourses,
      currentDb.newCourses ?? currentDb.courses
    );
  }

  if (Array.isArray(raw.starterCourses)) {
    updates.starterCourses = normalizeCourseRows(
      raw.starterCourses,
      currentDb.starterCourses ?? currentDb.courses
    );
  }

  if (Array.isArray(raw.exploreCourses)) {
    updates.exploreCourses = normalizeCourseRows(
      raw.exploreCourses,
      currentDb.exploreCourses ?? currentDb.courses
    );
  }

  if (Array.isArray(raw.blogs)) {
    const existingBySlug = new Map(currentDb.blogs.map((b) => [b.slug, b]));
    const blogs: BlogPost[] = [];
    raw.blogs.forEach((row) => {
      const title = String(row.title ?? "").trim();
      const slug = String(row.slug ?? "").trim() || slugify(title);
      if (!slug || !title) return;
      const prev = existingBySlug.get(slug);
      const hasField = (a: unknown, b?: unknown) =>
        a !== undefined || b !== undefined;
      const pickBlogText = (
        val: unknown,
        alt: unknown,
        prevVal: string | undefined,
        fallback = ""
      ): string => {
        if (!hasField(val, alt)) return prevVal ?? fallback;
        return String(val ?? alt ?? "").trim();
      };

      const hasBlogImageColumn =
        row.poster_image_url !== undefined || row.image !== undefined;
      const resolvedBlogImage = hasBlogImageColumn
        ? normalizeMediaUrl(row.poster_image_url ?? row.image, "")
        : (prev?.image ?? "");

      blogs.push({
        id: prev?.id ?? `blog-${crypto.randomUUID().slice(0, 8)}`,
        slug,
        title,
        excerpt: pickBlogText(row.excerpt, undefined, prev?.excerpt, title),
        content: hasField(row.content)
          ? String(row.content ?? "").replace(/\\n/g, "\n").trim()
          : (prev?.content ?? String(row.excerpt ?? title)),
        category:
          pickBlogText(row.category, undefined, prev?.category, "General") ||
          "General",
        image: resolvedBlogImage,
        authorName: pickBlogText(
          row.authorName,
          row.author_name,
          prev?.authorName,
          "Srikara Editorial Team"
        ),
        authorRole: pickBlogText(
          row.authorRole,
          row.author_role,
          prev?.authorRole,
          ""
        ),
        readTime: pickBlogText(
          row.readTime,
          row.read_time,
          prev?.readTime,
          "4 min read"
        ),
        featured:
          row.featured !== undefined
            ? toBool(row.featured, false)
            : prev?.featured ?? false,
        published:
          row.published !== undefined
            ? toBool(row.published, true)
            : prev?.published ?? true,
        publishedAt:
          String(row.publishedAt ?? row.published_date ?? "").trim() ||
          prev?.publishedAt ||
          new Date().toISOString().slice(0, 10),
        seoTitle: prev?.seoTitle,
        seoDesc: prev?.seoDesc,
      });
    });
    updates.blogs = blogs;
  }

  if (Array.isArray(raw.successStories)) {
    const existingBySlug = new Map(
      currentDb.successStories.map((s) => [s.slug, s])
    );
    const seenSlugs = new Set<string>();
    const successStories: SuccessStory[] = [];
    raw.successStories.forEach((row, idx) => {
      const studentName = String(
        row.studentName ?? row.student_name ?? ""
      ).trim();
      const baseSlug = String(row.slug ?? "").trim() || slugify(studentName) || `story-${idx + 1}`;
      let slug = baseSlug;
      if (seenSlugs.has(slug)) {
        slug = `${baseSlug}-${idx + 1}`;
      }
      seenSlugs.add(slug);
      if (!studentName) return;
      const prev = existingBySlug.get(slug);
      const hasField = (a: unknown, b?: unknown) =>
        a !== undefined || b !== undefined;
      const pickOptionalText = (
        val: unknown,
        alt: unknown,
        prevVal: string | undefined
      ): string | undefined => {
        if (!hasField(val, alt)) return prevVal;
        const s = String(val ?? alt ?? "").trim();
        return s || undefined;
      };
      const pickRequiredText = (
        val: unknown,
        alt: unknown,
        prevVal: string | undefined,
        fallback = ""
      ): string => {
        if (!hasField(val, alt)) return prevVal ?? fallback;
        return String(val ?? alt ?? "").trim();
      };

      const skills = hasField(row.skills)
        ? splitDelimited(row.skills, ",")
        : (prev?.skills ?? []);
      const hasStoryImageColumn =
        row.photo_image_url !== undefined || row.image !== undefined;
      const resolvedStoryImage = hasStoryImageColumn
        ? normalizeMediaUrl(row.photo_image_url ?? row.image, "") || undefined
        : prev?.image;

      successStories.push({
        id: prev?.id ?? `story-${crypto.randomUUID().slice(0, 8)}`,
        slug,
        studentName,
        courseCompleted: pickRequiredText(
          row.courseCompleted,
          row.course_completed,
          prev?.courseCompleted,
          ""
        ),
        trackTitle: pickOptionalText(
          row.trackTitle,
          row.track_title,
          prev?.trackTitle
        ),
        trackSubtitle: pickOptionalText(
          row.trackSubtitle,
          row.track_subtitle,
          prev?.trackSubtitle
        ),
        skills,
        ctcLabel: pickOptionalText(
          row.ctcLabel,
          row.ctc_label,
          prev?.ctcLabel
        ),
        previousStage: pickRequiredText(
          row.previousStage,
          row.previous_stage,
          prev?.previousStage,
          ""
        ),
        currentOutcome: pickRequiredText(
          row.currentOutcome,
          row.current_outcome,
          prev?.currentOutcome,
          ""
        ),
        experienceQuote: pickRequiredText(
          row.experienceQuote,
          row.experience_quote,
          prev?.experienceQuote,
          ""
        ),
        image: resolvedStoryImage,
        verified:
          row.verified !== undefined
            ? toBool(row.verified, true)
            : prev?.verified ?? true,
        published:
          row.published !== undefined
            ? toBool(row.published, true)
            : prev?.published ?? true,
        sortOrder: toNumber(row.sortOrder ?? row.sort_order, idx + 1),
      });
    });
    updates.successStories = successStories;
  }

  if (Array.isArray(raw.videoStories)) {
    const videoStories: VideoStory[] = [];
    raw.videoStories.forEach((row, idx) => {
      const name = String(row.name ?? "").trim();
      if (!name) return;
      const videoSrc = normalizeVideoUrl(row.videoSrc ?? row.video_url, "");
      videoStories.push({
        id: String(row.id || `v-${idx + 1}`).trim(),
        name,
        role: String(row.role ?? row.role_and_ctc ?? "").trim(),
        track: String(row.track ?? row.track_badge ?? "").trim(),
        videoSrc,
        quote: String(row.quote ?? "").trim(),
        published:
          row.published !== undefined ? toBool(row.published, true) : true,
        sortOrder: toNumber(row.sortOrder ?? row.sort_order, idx + 1),
      });
    });
    updates.videoStories = videoStories;
  }

  if (Array.isArray(raw.testimonials)) {
    const testimonials: Testimonial[] = [];
    raw.testimonials.forEach((row, idx) => {
      const name = String(row.name ?? "").trim();
      const quote = String(row.quote ?? "").trim();
      if (!name || !quote) return;
      testimonials.push({
        id: String(row.id ?? `test-${idx + 1}`).trim(),
        name,
        courseName:
          String(row.courseName ?? row.course_name ?? "").trim() ||
          "Academy Programme",
        quote,
        roleOrNote:
          String(row.roleOrNote ?? row.role_or_note ?? "").trim() ||
          "Verified Student Review",
        published:
          row.published !== undefined ? toBool(row.published, true) : true,
        sortOrder: toNumber(row.sortOrder ?? row.sort_order, idx + 1),
      });
    });
    updates.testimonials = testimonials;
  }

  if (Array.isArray(raw.sectionTitles) && raw.sectionTitles.length > 0) {
    const map = new Map<string, SiteContentItem>(
      currentDb.siteContent.map((item) => [item.key, item])
    );
    const today = new Date().toISOString().slice(0, 10);
    for (const row of raw.sectionTitles) {
      const key = String(row.key ?? "").trim();
      const value = String(row.value ?? "").trim();
      if (!key) continue;
      const existing = map.get(key);
      map.set(key, {
        id: existing?.id ?? `sc-${slugify(key)}`,
        key,
        section:
          String(row.section ?? "").trim() || existing?.section || "Website",
        label: String(row.label ?? "").trim() || existing?.label || key,
        value,
        updatedAt: today,
      });
    }
    updates.siteContent = Array.from(map.values());
  }

  return updates;
}

/**
 * RFC-4180 compliant CSV parser for Google Sheets gviz CSV export.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

interface ParsedSheetTab {
  headers: string[];
  rows: Array<Record<string, string>>;
}

function gridToParsedTab(grid: string[][]): ParsedSheetTab | null {
  if (grid.length < 1) return null;
  const headers = grid[0].map((h) => h.trim()).filter(Boolean);
  if (headers.length === 0) return null;

  const rows: Array<Record<string, string>> = [];
  for (let i = 1; i < grid.length; i++) {
    const r = grid[i];
    if (!r.some((c) => c.trim() !== "")) continue;
    const obj: Record<string, string> = {};
    grid[0].forEach((rawHeader, idx) => {
      const h = rawHeader.trim();
      if (h) obj[h] = (r[idx] ?? "").trim();
    });
    rows.push(obj);
  }
  return { headers, rows };
}

async function fetchSheetTab(
  sheetId: string,
  tabName: string,
  timeoutMs = 5000
): Promise<ParsedSheetTab | null> {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "";
    const text = await res.text();
    // Private sheets return an HTML Google login page instead of CSV
    if (
      contentType.includes("text/html") ||
      text.trimStart().startsWith("<!DOCTYPE") ||
      text.trimStart().startsWith("<html")
    ) {
      return null;
    }
    return gridToParsedTab(parseCsv(text));
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function hasAnyHeader(tab: ParsedSheetTab | null, required: string[]): boolean {
  if (!tab) return false;
  const set = new Set(tab.headers);
  return required.some((h) => set.has(h));
}

/**
 * Pulls all tabs from a Google Sheet (requires "Anyone with the link can view").
 * Validates headers so Google's gviz fallback-to-first-sheet never misreads a missing tab,
 * while preserving empty arrays `[]` when a tab exists with headers and 0 data rows.
 */
export async function fetchSheetSyncPayload(
  sheetId = process.env.GOOGLE_SHEET_ID || DEFAULT_GOOGLE_SHEET_ID,
  timeoutMs = 5000
): Promise<SheetSyncPayload | null> {
  if (!sheetId) return null;

  const [
    exploreCategoriesTab,
    studentStoriesTab,
    videoStoriesNamedTab,
    trendingSkillsTab,
    newCoursesTab,
    starterCoursesTab,
    exploreAllCoursesTab,
    exploreAllLowerPluralTab,
    exploreAllLowerSingularTab,
    exploreAllAliasTab,
    coursesTab,
    syllabusTab,
    legacyCategoriesTab,
    blogsTab,
    legacyStoriesTab,
    legacyVideoTab,
    reviewsTab,
    titlesTab,
  ] = await Promise.all(
    SHEET_TABS.map((tab) => fetchSheetTab(sheetId, tab, timeoutMs))
  );

  const allTabs = [
    exploreCategoriesTab,
    studentStoriesTab,
    videoStoriesNamedTab,
    trendingSkillsTab,
    newCoursesTab,
    starterCoursesTab,
    exploreAllCoursesTab,
    exploreAllLowerPluralTab,
    exploreAllLowerSingularTab,
    exploreAllAliasTab,
    coursesTab,
    syllabusTab,
    legacyCategoriesTab,
    blogsTab,
    legacyStoriesTab,
    legacyVideoTab,
    reviewsTab,
    titlesTab,
  ];
  if (allTabs.every((t) => t === null)) {
    return null;
  }

  const isCategoryHeaders = (tab: ParsedSheetTab | null) =>
    hasAnyHeader(tab, ["short_name", "highlights", "badge"]);
  const categoriesTab = isCategoryHeaders(exploreCategoriesTab)
    ? exploreCategoriesTab
    : isCategoryHeaders(legacyCategoriesTab)
      ? legacyCategoriesTab
      : null;

  const isCourseHeaders = (tab: ParsedSheetTab | null) =>
    hasAnyHeader(tab, [
      "category_slug",
      "duration_group",
      "training_modes",
      "short_description",
    ]);
  const validCoursesTab = isCourseHeaders(trendingSkillsTab)
    ? trendingSkillsTab
    : isCourseHeaders(coursesTab)
      ? coursesTab
      : null;
  const validNewCoursesTab = isCourseHeaders(newCoursesTab)
    ? newCoursesTab
    : null;
  const validStarterCoursesTab = isCourseHeaders(starterCoursesTab)
    ? starterCoursesTab
    : null;
  const validExploreCoursesTab =
    [
      exploreAllCoursesTab,
      exploreAllLowerPluralTab,
      exploreAllLowerSingularTab,
      exploreAllAliasTab,
    ].find((tab) => isCourseHeaders(tab)) ?? null;
  const validSyllabusTab = hasAnyHeader(syllabusTab, [
    "course_slug",
    "module_title",
  ])
    ? syllabusTab
    : null;
  const validBlogsTab = hasAnyHeader(blogsTab, ["excerpt", "read_time"])
    ? blogsTab
    : null;
  const isStoryHeaders = (tab: ParsedSheetTab | null) =>
    hasAnyHeader(tab, ["student_name", "previous_stage"]);
  const validStoriesTab = isStoryHeaders(studentStoriesTab)
    ? studentStoriesTab
    : isStoryHeaders(legacyStoriesTab)
      ? legacyStoriesTab
      : null;
  const isVideoHeaders = (tab: ParsedSheetTab | null) =>
    hasAnyHeader(tab, ["video_url", "role_and_ctc"]);
  const validVideoTab = isVideoHeaders(videoStoriesNamedTab)
    ? videoStoriesNamedTab
    : isVideoHeaders(legacyVideoTab)
      ? legacyVideoTab
      : null;
  const validReviewsTab = hasAnyHeader(reviewsTab, ["course_name", "role_or_note"])
    ? reviewsTab
    : null;
  const validTitlesTab = hasAnyHeader(titlesTab, ["key"]) &&
    hasAnyHeader(titlesTab, ["value"])
    ? titlesTab
    : null;

  const modulesByCourse = new Map<string, Array<Record<string, unknown>>>();
  for (const mod of validSyllabusTab?.rows ?? []) {
    const courseSlug = (mod.course_slug || "").trim();
    if (!courseSlug) continue;
    const list = modulesByCourse.get(courseSlug) ?? [];
    list.push({
      title: mod.module_title || `Module ${list.length + 1}`,
      topics: mod.topics || "",
      sortOrder: Number(mod.module_order) || list.length + 1,
    });
    modulesByCourse.set(courseSlug, list);
  }

  const attachModules = (tab: ParsedSheetTab | null) =>
    tab
      ? tab.rows.map((c) => {
          const slug = (c.slug || "").trim();
          return {
            ...c,
            modules: modulesByCourse.get(slug) ?? [],
          };
        })
      : undefined;

  const courses = attachModules(validCoursesTab);
  const newCourses = attachModules(validNewCoursesTab);
  const starterCourses = attachModules(validStarterCoursesTab);
  const exploreCourses = attachModules(validExploreCoursesTab);

  return {
    courses,
    newCourses,
    starterCourses,
    exploreCourses,
    categories: categoriesTab ? categoriesTab.rows : undefined,
    blogs: validBlogsTab ? validBlogsTab.rows : undefined,
    successStories: validStoriesTab ? validStoriesTab.rows : undefined,
    videoStories: validVideoTab ? validVideoTab.rows : undefined,
    testimonials: validReviewsTab ? validReviewsTab.rows : undefined,
    sectionTitles: validTitlesTab ? validTitlesTab.rows : undefined,
  };
}
