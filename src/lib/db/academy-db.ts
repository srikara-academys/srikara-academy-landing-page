import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { MongoClient, type Db } from "mongodb";
import { INITIAL_DATABASE } from "@/data/seed";
import {
  DEFAULT_GOOGLE_SHEET_ID,
  fetchSheetSyncPayload,
  normalizeSheetSyncPayload,
  type SheetSyncPayload,
} from "@/lib/services/google-sheets-sync";
import type {
  AcademyDatabase,
  BlogPost,
  Course,
  CourseCategory,
  EnquiryItem,
  EnquiryStatus,
  MediaAssetItem,
  SeoMetaItem,
  SiteContentItem,
  SuccessStory,
  Testimonial,
  VideoStory,
} from "@/types";

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "srikara-data")
  : path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "srikara-db.json");

const MONGO_CACHE_TTL_MS = 5_000;
const SHEET_PULL_SUCCESS_TTL_MS = 60_000;
const SHEET_PULL_RETRY_TTL_MS = 5 * 60_000;

const globalForDb = globalThis as unknown as {
  __srikaraMemoryDb?: AcademyDatabase;
  __srikaraDbLoadedAt?: number;
  __srikaraMongoClient?: MongoClient;
  __srikaraSheetAttemptedAt?: number;
  __srikaraSheetLastSuccessAt?: number;
  __srikaraSheetPullPromise?: Promise<void> | null;
};

export function getAcademyStorageMode(): "mongodb" | "local-json" {
  return process.env.MONGODB_URI ? "mongodb" : "local-json";
}

function hydrateDatabase(parsed?: Partial<AcademyDatabase> | null): AcademyDatabase {
  return {
    categories: parsed?.categories ?? INITIAL_DATABASE.categories,
    courses: parsed?.courses ?? INITIAL_DATABASE.courses,
    newCourses: parsed?.newCourses,
    starterCourses: parsed?.starterCourses,
    exploreCourses: parsed?.exploreCourses,
    blogs: parsed?.blogs ?? INITIAL_DATABASE.blogs,
    testimonials: parsed?.testimonials ?? INITIAL_DATABASE.testimonials,
    successStories: parsed?.successStories ?? INITIAL_DATABASE.successStories,
    videoStories: parsed?.videoStories ?? INITIAL_DATABASE.videoStories,
    siteContent: parsed?.siteContent ?? INITIAL_DATABASE.siteContent,
    mediaAssets: parsed?.mediaAssets ?? INITIAL_DATABASE.mediaAssets,
    seoMeta: parsed?.seoMeta ?? INITIAL_DATABASE.seoMeta,
    enquiries: parsed?.enquiries ?? INITIAL_DATABASE.enquiries,
    adminUsers: parsed?.adminUsers ?? INITIAL_DATABASE.adminUsers,
  };
}

async function getMongoDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (!globalForDb.__srikaraMongoClient) {
    globalForDb.__srikaraMongoClient = new MongoClient(uri);
    await globalForDb.__srikaraMongoClient.connect();
  }
  const dbName = process.env.MONGODB_DB_NAME || "srikara_academy";
  return globalForDb.__srikaraMongoClient.db(dbName);
}

function readLocalFileDb(): AcademyDatabase {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = structuredClone(INITIAL_DATABASE);
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
      return seed;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<AcademyDatabase>;
    return hydrateDatabase(parsed);
  } catch {
    return structuredClone(INITIAL_DATABASE);
  }
}

function writeLocalFileDb(db: AcademyDatabase): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf8");
    fs.renameSync(tmpFile, DB_FILE);
  } catch {
    // Keep in-memory state if filesystem is read-only
  }
}

async function persistDatabase(db: AcademyDatabase): Promise<void> {
  globalForDb.__srikaraMemoryDb = db;
  globalForDb.__srikaraDbLoadedAt = Date.now();
  writeLocalFileDb(db);

  try {
    const mongo = await getMongoDb();
    if (mongo) {
      await mongo
        .collection<{ _id: string } & AcademyDatabase>("academy_state")
        .updateOne(
          { _id: "main" },
          { $set: { ...db } },
          { upsert: true }
        );
    }
  } catch {
    // Keep local/memory fallback if MongoDB is temporarily unavailable
  }
}

async function maybeAutoPullFromSheet(currentDb: AcademyDatabase): Promise<void> {
  if (process.env.GOOGLE_SHEET_AUTO_PULL === "false") return;
  const sheetId = process.env.GOOGLE_SHEET_ID || DEFAULT_GOOGLE_SHEET_ID;
  if (!sheetId) return;

  const now = Date.now();
  const ttl = globalForDb.__srikaraSheetLastSuccessAt
    ? SHEET_PULL_SUCCESS_TTL_MS
    : SHEET_PULL_RETRY_TTL_MS;

  if (
    globalForDb.__srikaraSheetAttemptedAt &&
    now - globalForDb.__srikaraSheetAttemptedAt < ttl
  ) {
    return;
  }

  if (globalForDb.__srikaraSheetPullPromise) {
    await globalForDb.__srikaraSheetPullPromise;
    return;
  }

  globalForDb.__srikaraSheetAttemptedAt = now;
  globalForDb.__srikaraSheetPullPromise = (async () => {
    try {
      const payload = await fetchSheetSyncPayload(sheetId, 2500);
      if (!payload) return;
      const updates = normalizeSheetSyncPayload(payload, currentDb);
      if (Object.keys(updates).length > 0) {
        const merged: AcademyDatabase = { ...currentDb, ...updates };
        await persistDatabase(merged);
        globalForDb.__srikaraSheetLastSuccessAt = Date.now();
      }
    } finally {
      globalForDb.__srikaraSheetPullPromise = null;
    }
  })();

  await globalForDb.__srikaraSheetPullPromise;
}

export async function readDatabase(): Promise<AcademyDatabase> {
  const now = Date.now();
  const hasFreshMongoCache =
    Boolean(process.env.MONGODB_URI) &&
    Boolean(globalForDb.__srikaraMemoryDb) &&
    Boolean(globalForDb.__srikaraDbLoadedAt) &&
    now - (globalForDb.__srikaraDbLoadedAt ?? 0) < MONGO_CACHE_TTL_MS;

  if (hasFreshMongoCache && globalForDb.__srikaraMemoryDb) {
    globalForDb.__srikaraMemoryDb = hydrateDatabase(globalForDb.__srikaraMemoryDb);
    return globalForDb.__srikaraMemoryDb;
  }

  if (process.env.MONGODB_URI) {
    try {
      const mongo = await getMongoDb();
      if (mongo) {
        const doc = await mongo
          .collection<{ _id: string } & Partial<AcademyDatabase>>("academy_state")
          .findOne({ _id: "main" });

        if (doc) {
          const hydrated = hydrateDatabase(doc);
          globalForDb.__srikaraMemoryDb = hydrated;
          globalForDb.__srikaraDbLoadedAt = now;
          return hydrated;
        }

        const initial = readLocalFileDb();
        await mongo
          .collection<{ _id: string } & AcademyDatabase>("academy_state")
          .updateOne({ _id: "main" }, { $set: { ...initial } }, { upsert: true });
        globalForDb.__srikaraMemoryDb = initial;
        globalForDb.__srikaraDbLoadedAt = now;
        return initial;
      }
    } catch {
      // Fall through to local/memory db
    }
  }

  if (!globalForDb.__srikaraMemoryDb) {
    globalForDb.__srikaraMemoryDb = readLocalFileDb();
    globalForDb.__srikaraDbLoadedAt = now;
  } else {
    globalForDb.__srikaraMemoryDb = hydrateDatabase(globalForDb.__srikaraMemoryDb);
  }

  await maybeAutoPullFromSheet(globalForDb.__srikaraMemoryDb);
  return globalForDb.__srikaraMemoryDb;
}

export async function applySheetSync(rawPayload: SheetSyncPayload): Promise<{
  counts: {
    courses: number;
    newCourses: number;
    starterCourses: number;
    exploreCourses: number;
    categories: number;
    blogs: number;
    successStories: number;
    videoStories: number;
    testimonials: number;
    sectionTitles: number;
  };
}> {
  const currentDb = await readDatabase();
  const updates = normalizeSheetSyncPayload(rawPayload, currentDb);
  const nextDb: AcademyDatabase = {
    ...currentDb,
    ...updates,
  };
  await persistDatabase(nextDb);
  globalForDb.__srikaraSheetAttemptedAt = Date.now();
  globalForDb.__srikaraSheetLastSuccessAt = Date.now();

  return {
    counts: {
      courses: updates.courses?.length ?? 0,
      newCourses: updates.newCourses?.length ?? 0,
      starterCourses: updates.starterCourses?.length ?? 0,
      exploreCourses: updates.exploreCourses?.length ?? 0,
      categories: updates.categories?.length ?? 0,
      blogs: updates.blogs?.length ?? 0,
      successStories: updates.successStories?.length ?? 0,
      videoStories: updates.videoStories?.length ?? 0,
      testimonials: updates.testimonials?.length ?? 0,
      sectionTitles: Array.isArray(rawPayload.sectionTitles)
        ? rawPayload.sectionTitles.length
        : 0,
    },
  };
}

export async function getCategories(): Promise<CourseCategory[]> {
  const db = await readDatabase();
  return [...db.categories].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCategoryBySlug(
  slug: string
): Promise<CourseCategory | null> {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getCourses(options?: {
  publishedOnly?: boolean;
  categorySlug?: string;
  featuredOnly?: boolean;
}): Promise<Course[]> {
  const db = await readDatabase();
  let list = [...db.courses].sort((a, b) => a.sortOrder - b.sortOrder);
  if (options?.publishedOnly) {
    list = list.filter((c) => c.published);
  }
  if (options?.categorySlug) {
    list = list.filter((c) => c.categorySlug === options.categorySlug);
  }
  if (options?.featuredOnly) {
    list = list.filter((c) => c.featured);
  }
  return list;
}

export async function getNewCourses(): Promise<Course[] | undefined> {
  const db = await readDatabase();
  if (!db.newCourses) return undefined;
  return [...db.newCourses]
    .filter((c) => c.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getStarterCourses(): Promise<Course[] | undefined> {
  const db = await readDatabase();
  if (!db.starterCourses) return undefined;
  return [...db.starterCourses]
    .filter((c) => c.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getExploreCourses(): Promise<Course[] | undefined> {
  const db = await readDatabase();
  if (!db.exploreCourses) return undefined;
  return [...db.exploreCourses]
    .filter((c) => c.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const db = await readDatabase();
  return (
    db.courses.find((c) => c.slug === slug) ??
    db.exploreCourses?.find((c) => c.slug === slug) ??
    db.newCourses?.find((c) => c.slug === slug) ??
    db.starterCourses?.find((c) => c.slug === slug) ??
    null
  );
}

export async function upsertCourse(
  input: Omit<Course, "id" | "sortOrder" | "categoryId" | "modules"> & {
    id?: string;
    modules: Array<{ id?: string; title: string; topics: string[]; sortOrder: number }>;
  }
): Promise<Course> {
  const db = await readDatabase();
  const category = db.categories.find((c) => c.slug === input.categorySlug);
  if (!category) {
    throw new Error(`Unknown course category: ${input.categorySlug}`);
  }
  const existingIdx = input.id
    ? db.courses.findIndex((c) => c.id === input.id)
    : db.courses.findIndex((c) => c.slug === input.slug);

  const courseRecord: Course = {
    ...input,
    id:
      existingIdx >= 0
        ? db.courses[existingIdx].id
        : `course-${crypto.randomUUID().slice(0, 8)}`,
    categoryId: category.id,
    sortOrder:
      existingIdx >= 0
        ? db.courses[existingIdx].sortOrder
        : db.courses.length + 1,
    modules: input.modules.map((m, idx) => ({
      id: m.id || `mod-${crypto.randomUUID().slice(0, 8)}`,
      title: m.title,
      topics: m.topics,
      sortOrder: m.sortOrder || idx + 1,
    })),
  };

  if (existingIdx >= 0) {
    db.courses[existingIdx] = courseRecord;
  } else {
    db.courses.push(courseRecord);
  }
  await persistDatabase(db);
  return courseRecord;
}

export async function deleteCourse(id: string): Promise<boolean> {
  const db = await readDatabase();
  const before = db.courses.length;
  db.courses = db.courses.filter((c) => c.id !== id);
  if (db.courses.length === before) return false;
  await persistDatabase(db);
  return true;
}

export async function upsertCategory(
  input: Omit<CourseCategory, "id"> & { id?: string }
): Promise<CourseCategory> {
  const db = await readDatabase();
  const idx = input.id
    ? db.categories.findIndex((c) => c.id === input.id)
    : db.categories.findIndex((c) => c.slug === input.slug);
  const record: CourseCategory = {
    ...input,
    id:
      idx >= 0
        ? db.categories[idx].id
        : `cat-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (idx >= 0) {
    db.categories[idx] = record;
  } else {
    db.categories.push(record);
  }
  await persistDatabase(db);
  return record;
}

export async function getBlogs(publishedOnly = true): Promise<BlogPost[]> {
  const db = await readDatabase();
  const list = publishedOnly
    ? db.blogs.filter((b) => b.published)
    : [...db.blogs];
  return list.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const db = await readDatabase();
  return db.blogs.find((b) => b.slug === slug) ?? null;
}

export async function upsertBlog(
  input: Omit<BlogPost, "id" | "publishedAt"> & {
    id?: string;
    publishedAt?: string;
  }
): Promise<BlogPost> {
  const db = await readDatabase();
  const idx = input.id
    ? db.blogs.findIndex((b) => b.id === input.id)
    : db.blogs.findIndex((b) => b.slug === input.slug);
  const record: BlogPost = {
    ...input,
    id:
      idx >= 0
        ? db.blogs[idx].id
        : `blog-${crypto.randomUUID().slice(0, 8)}`,
    publishedAt:
      input.publishedAt ||
      (idx >= 0
        ? db.blogs[idx].publishedAt
        : new Date().toISOString().slice(0, 10)),
  };
  if (idx >= 0) {
    db.blogs[idx] = record;
  } else {
    db.blogs.unshift(record);
  }
  await persistDatabase(db);
  return record;
}

export async function deleteBlog(id: string): Promise<boolean> {
  const db = await readDatabase();
  const before = db.blogs.length;
  db.blogs = db.blogs.filter((b) => b.id !== id);
  if (db.blogs.length === before) return false;
  await persistDatabase(db);
  return true;
}

export async function getTestimonials(
  publishedOnly = true
): Promise<Testimonial[]> {
  const db = await readDatabase();
  const list = publishedOnly
    ? db.testimonials.filter((t) => t.published)
    : [...db.testimonials];
  return list.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function upsertTestimonial(
  input: Omit<Testimonial, "id"> & { id?: string }
): Promise<Testimonial> {
  const db = await readDatabase();
  const idx = input.id
    ? db.testimonials.findIndex((t) => t.id === input.id)
    : -1;
  const record: Testimonial = {
    ...input,
    id:
      idx >= 0
        ? db.testimonials[idx].id
        : `test-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (idx >= 0) {
    db.testimonials[idx] = record;
  } else {
    db.testimonials.push(record);
  }
  await persistDatabase(db);
  return record;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  const db = await readDatabase();
  const before = db.testimonials.length;
  db.testimonials = db.testimonials.filter((t) => t.id !== id);
  if (db.testimonials.length === before) return false;
  await persistDatabase(db);
  return true;
}

export async function getSuccessStories(
  publishedOnly = true
): Promise<SuccessStory[]> {
  const db = await readDatabase();
  const list = publishedOnly
    ? db.successStories.filter((s) => s.published)
    : [...db.successStories];
  return list.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getVideoStories(
  publishedOnly = true
): Promise<VideoStory[]> {
  const db = await readDatabase();
  const source = db.videoStories ?? INITIAL_DATABASE.videoStories;
  const list = publishedOnly
    ? source.filter((v) => v.published)
    : [...source];
  return list.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function upsertSuccessStory(
  input: Omit<SuccessStory, "id"> & { id?: string }
): Promise<SuccessStory> {
  const db = await readDatabase();
  const idx = input.id
    ? db.successStories.findIndex((s) => s.id === input.id)
    : db.successStories.findIndex((s) => s.slug === input.slug);
  const record: SuccessStory = {
    ...input,
    id:
      idx >= 0
        ? db.successStories[idx].id
        : `story-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (idx >= 0) {
    db.successStories[idx] = record;
  } else {
    db.successStories.push(record);
  }
  await persistDatabase(db);
  return record;
}

export async function deleteSuccessStory(id: string): Promise<boolean> {
  const db = await readDatabase();
  const before = db.successStories.length;
  db.successStories = db.successStories.filter((s) => s.id !== id);
  if (db.successStories.length === before) return false;
  await persistDatabase(db);
  return true;
}

export async function getSiteContentMap(): Promise<Record<string, string>> {
  const db = await readDatabase();
  const map: Record<string, string> = {};
  for (const item of db.siteContent) {
    map[item.key] = item.value;
  }
  return map;
}

export async function getSiteContentList(): Promise<SiteContentItem[]> {
  const db = await readDatabase();
  return db.siteContent;
}

export async function updateSiteContentItem(
  key: string,
  value: string
): Promise<SiteContentItem | null> {
  const db = await readDatabase();
  const idx = db.siteContent.findIndex((item) => item.key === key);
  if (idx < 0) return null;
  db.siteContent[idx] = {
    ...db.siteContent[idx],
    value,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  await persistDatabase(db);
  return db.siteContent[idx];
}

export async function getMediaAssets(): Promise<MediaAssetItem[]> {
  const db = await readDatabase();
  return db.mediaAssets;
}

export async function addMediaAsset(
  input: Omit<MediaAssetItem, "id">
): Promise<MediaAssetItem> {
  const db = await readDatabase();
  const record: MediaAssetItem = {
    ...input,
    id: `med-${crypto.randomUUID().slice(0, 8)}`,
  };
  db.mediaAssets.unshift(record);
  await persistDatabase(db);
  return record;
}

export async function getSeoMetaList(): Promise<SeoMetaItem[]> {
  const db = await readDatabase();
  return db.seoMeta;
}

export async function upsertSeoMeta(
  input: Omit<SeoMetaItem, "id"> & { id?: string }
): Promise<SeoMetaItem> {
  const db = await readDatabase();
  const idx = db.seoMeta.findIndex((s) => s.route === input.route);
  const record: SeoMetaItem = {
    ...input,
    id:
      idx >= 0
        ? db.seoMeta[idx].id
        : `seo-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (idx >= 0) {
    db.seoMeta[idx] = record;
  } else {
    db.seoMeta.push(record);
  }
  await persistDatabase(db);
  return record;
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  const db = await readDatabase();
  return [...db.enquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createEnquiry(
  input: Omit<
    EnquiryItem,
    "id" | "status" | "crmSynced" | "createdAt" | "updatedAt"
  > & {
    crmSynced?: boolean;
    status?: EnquiryStatus;
  }
): Promise<EnquiryItem> {
  const db = await readDatabase();
  const now = new Date().toISOString();
  const prefix =
    input.type === "DEMO_BOOKING"
      ? "SRK-DEMO"
      : input.type === "CALLBACK_REQUEST"
        ? "SRK-CB"
        : "SRK-ENQ";
  const referenceId =
    input.referenceId ||
    `${prefix}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;

  const record: EnquiryItem = {
    ...input,
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    referenceId,
    status: input.status ?? "New",
    crmSynced: input.crmSynced ?? false,
    createdAt: now,
    updatedAt: now,
  };
  db.enquiries.unshift(record);
  await persistDatabase(db);
  return record;
}

export async function getDemoBookingsByDate(
  dateStr: string
): Promise<EnquiryItem[]> {
  const db = await readDatabase();
  return db.enquiries.filter(
    (e) =>
      e.type === "DEMO_BOOKING" &&
      e.preferredDate === dateStr &&
      e.bookingStatus !== "CANCELLED"
  );
}

export async function rescheduleDemoBooking(
  referenceId: string,
  preferredDate: string,
  preferredSlot: string,
  demoMode?: "Online" | "In-Person (Coimbatore)"
): Promise<EnquiryItem | null> {
  const db = await readDatabase();
  const idx = db.enquiries.findIndex(
    (e) =>
      e.type === "DEMO_BOOKING" &&
      (e.referenceId === referenceId || e.id === referenceId)
  );
  if (idx < 0) return null;
  db.enquiries[idx] = {
    ...db.enquiries[idx],
    preferredDate,
    preferredSlot,
    demoMode: demoMode ?? db.enquiries[idx].demoMode,
    bookingStatus: "RESCHEDULED",
    status: "Demo Requested",
    updatedAt: new Date().toISOString(),
  };
  await persistDatabase(db);
  return db.enquiries[idx];
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  notes?: string,
  assignedTo?: string
): Promise<EnquiryItem | null> {
  const db = await readDatabase();
  const idx = db.enquiries.findIndex((e) => e.id === id);
  if (idx < 0) return null;
  const current = db.enquiries[idx];
  let bookingStatus = current.bookingStatus;
  if (status === "Demo Confirmed") bookingStatus = "CONFIRMED";
  if (status === "Demo Requested") bookingStatus = "REQUESTED";

  db.enquiries[idx] = {
    ...current,
    status,
    bookingStatus,
    notes: notes !== undefined ? notes : current.notes,
    assignedTo: assignedTo !== undefined ? assignedTo : current.assignedTo,
    updatedAt: new Date().toISOString(),
  };
  await persistDatabase(db);
  return db.enquiries[idx];
}

export async function findAdminUserByEmail(email: string) {
  const db = await readDatabase();
  return (
    db.adminUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.active
    ) ?? null
  );
}
