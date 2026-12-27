/**
 * Google Apps Script for Srikara Academy Google Sheet:
 * https://docs.google.com/spreadsheets/d/1GD39bNVc3h0mzZd40nCDLtuql5HSTpVGJuQeO8LfHM0/edit
 *
 * SETUP:
 * 1. Open the Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this file into Code.gs and save.
 * 3. Update WEBSITE_SYNC_URL to your deployed website URL (e.g. https://srikara-academys.vercel.app/api/sync/sheets).
 * 4. Update SYNC_SECRET to match SHEETS_SYNC_SECRET in your Vercel / .env.local environment variables.
 * 5. Reload the Google Sheet -> use "Website Sync -> Publish All Changes to Website",
 *    and optionally add an INSTALLABLE trigger:
 *    Triggers (clock icon) -> Add Trigger -> handleSheetEdit -> From spreadsheet -> On edit.
 */

const WEBSITE_SYNC_URL = "https://srikara-academys.vercel.app/api/sync/sheets";
const SYNC_SECRET = "replace-with-your-sheets-sync-secret";

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Website Sync")
    .addItem("Publish All Changes to Website", "syncAllTabsToWebsite")
    .addToUi();
}

/**
 * Attach this function as an INSTALLABLE "On edit" trigger
 * (Simple onEdit triggers are blocked by Google from calling UrlFetchApp).
 */
function handleSheetEdit() {
  const props = PropertiesService.getScriptProperties();
  const now = Date.now();
  const lastSync = Number(props.getProperty("LAST_SYNC_MS") || "0");
  // Debounce rapid multi-cell edits (minimum 3 seconds between pushes)
  if (now - lastSync < 3000) return;
  props.setProperty("LAST_SYNC_MS", String(now));
  syncAllTabsToWebsite(true);
}

function syncAllTabsToWebsite(silent) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const splitPipe = (val) =>
    String(val || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);

  const splitComma = (val) =>
    String(val || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const toBool = (val) =>
    val === true || String(val || "").trim().toUpperCase() === "TRUE";

  const readTab = (tabName) => {
    const sheet = ss.getSheetByName(tabName);
    if (!sheet) return null;
    const values = sheet.getDataRange().getValues();
    if (values.length < 1) return [];
    const headers = values[0].map((h) => String(h).trim());
    if (headers.every((h) => !h)) return [];
    return values
      .slice(1)
      .filter((row) => row.some((cell) => String(cell).trim() !== ""))
      .map((row) => {
        const obj = {};
        headers.forEach((h, i) => {
          if (h) obj[h] = row[i];
        });
        return obj;
      });
  };

  const syllabusRows = readTab("Course_Syllabus") || [];
  const modulesByCourse = {};
  syllabusRows.forEach((m) => {
    const slug = String(m.course_slug || "").trim();
    if (!slug) return;
    if (!modulesByCourse[slug]) modulesByCourse[slug] = [];
    modulesByCourse[slug].push({
      title: String(m.module_title || "").trim(),
      topics: splitPipe(m.topics),
      sortOrder: Number(m.module_order) || modulesByCourse[slug].length + 1,
    });
  });

  const mapCourseRows = (rows) =>
    rows.map((c, idx) => {
      const slug = String(c.slug || "").trim();
      return {
        slug,
        title: String(c.title || "").trim(),
        subtitle: String(c.subtitle || "").trim(),
        shortDescription: String(c.short_description || "").trim(),
        overview: String(c.overview || "").trim(),
        categorySlug: String(c.category_slug || "").trim(),
        level: String(c.level || "Beginner").trim(),
        duration: String(c.duration || "").trim(),
        durationGroup: String(c.duration_group || "Standard (40–80 Hrs)").trim(),
        trainingModes: splitComma(c.training_modes),
        image: String(c.poster_image_url || "").trim(),
        featured: toBool(c.featured),
        published: toBool(c.published),
        eligibility: String(c.eligibility || "").trim(),
        certificationInfo: String(c.certification_info || "").trim(),
        learningObjectives: splitPipe(c.learning_objectives),
        tools: splitComma(c.tools),
        practicalAssignments: splitPipe(c.practical_assignments),
        projects: splitPipe(c.projects),
        careerOpportunities: splitComma(c.career_opportunities),
        modules: modulesByCourse[slug] || [],
        sortOrder: Number(c.sort_order) || idx + 1,
      };
    });

  const trendingTab = readTab("Trending Skills");
  const legacyCoursesTab = readTab("Courses");
  const coursesTab = trendingTab !== null ? trendingTab : legacyCoursesTab;
  const courses = coursesTab ? mapCourseRows(coursesTab) : undefined;

  const newCoursesTab = readTab("New Courses for you");
  const newCourses = newCoursesTab ? mapCourseRows(newCoursesTab) : undefined;

  const starterTab = readTab("Starter & Free Demo Tracks");
  const starterCourses = starterTab ? mapCourseRows(starterTab) : undefined;

  const findTabByNames = (names) => {
    const normalized = names.map((n) => n.toLowerCase());
    const match = ss
      .getSheets()
      .find((s) => normalized.includes(s.getName().trim().toLowerCase()));
    return match ? readTab(match.getName()) : null;
  };

  const exploreAllTab = findTabByNames([
    "Explore All Courses",
    "explore all course",
    "expore all course",
  ]);
  const exploreCourses = exploreAllTab ? mapCourseRows(exploreAllTab) : undefined;

  const exploreTab = readTab("Explore Our Course Categories");
  const legacyCatTab = readTab("Categories");
  const categoryRows = exploreTab !== null ? exploreTab : legacyCatTab;

  const categories = categoryRows
    ? categoryRows.map((cat, idx) => ({
        slug: String(cat.slug || "").trim(),
        name: String(cat.title || "").trim(),
        shortName: String(cat.short_name || "").trim(),
        subtitle: String(cat.subtitle || "").trim(),
        badge: String(cat.badge || "").trim(),
        duration: String(cat.duration || "").trim(),
        image: String(cat.poster_image_url || "").trim(),
        tags: splitComma(cat.tags),
        highlights: splitPipe(cat.highlights),
        description: String(cat.description || "").trim(),
        sortOrder: Number(cat.sort_order) || idx + 1,
      }))
    : undefined;

  const blogsTab = readTab("Blogs");
  const blogs = blogsTab
    ? blogsTab.map((b) => ({
        slug: String(b.slug || "").trim(),
        title: String(b.title || "").trim(),
        category: String(b.category || "").trim(),
        excerpt: String(b.excerpt || "").trim(),
        content: String(b.content || "").replace(/\\n/g, "\n"),
        image: String(b.poster_image_url || "").trim(),
        authorName: String(b.author_name || "Srikara Editorial Team").trim(),
        authorRole: String(b.author_role || "").trim(),
        readTime: String(b.read_time || "4 min read").trim(),
        publishedAt: String(b.published_date || "").trim(),
        featured: b.featured !== undefined ? toBool(b.featured) : false,
        published: b.published !== undefined ? toBool(b.published) : true,
      }))
    : undefined;

  const studentStoriesTab = readTab("Student Success Stories");
  const legacyStoriesTab = readTab("Success_Stories");
  const storiesTab =
    studentStoriesTab !== null ? studentStoriesTab : legacyStoriesTab;
  const successStories = storiesTab
    ? storiesTab.map((s, idx) => ({
        slug: String(s.slug || "").trim(),
        studentName: String(s.student_name || "").trim(),
        courseCompleted: String(s.course_completed || "").trim(),
        trackTitle: String(s.track_title || "").trim(),
        trackSubtitle: String(s.track_subtitle || "").trim(),
        skills: splitComma(s.skills),
        ctcLabel: String(s.ctc_label || "").trim(),
        previousStage: String(s.previous_stage || "").trim(),
        currentOutcome: String(s.current_outcome || "").trim(),
        experienceQuote: String(s.experience_quote || "").trim(),
        image: String(s.photo_image_url || "").trim(),
        verified: toBool(s.verified),
        published: toBool(s.published),
        sortOrder: Number(s.sort_order) || idx + 1,
      }))
    : undefined;

  const namedVideoTab = readTab("Video Stories & Graduate Reviews");
  const legacyVideoTab = readTab("Video_Stories");
  const videoTab = namedVideoTab !== null ? namedVideoTab : legacyVideoTab;
  const videoStories = videoTab
    ? videoTab.map((v, idx) => ({
        id: String(v.id || `v-${idx + 1}`).trim(),
        name: String(v.name || "").trim(),
        role: String(v.role_and_ctc || "").trim(),
        track: String(v.track_badge || "").trim(),
        videoSrc: String(v.video_url || "").trim(),
        quote: String(v.quote || "").trim(),
        published: toBool(v.published),
        sortOrder: Number(v.sort_order) || idx + 1,
      }))
    : undefined;

  const reviewsTab = readTab("Graduate_Reviews");
  const testimonials = reviewsTab
    ? reviewsTab.map((t, idx) => ({
        id: String(t.id || `test-${idx + 1}`).trim(),
        name: String(t.name || "").trim(),
        courseName: String(t.course_name || "").trim(),
        quote: String(t.quote || "").trim(),
        roleOrNote: String(t.role_or_note || "Verified Student Review").trim(),
        published: toBool(t.published),
        sortOrder: Number(t.sort_order) || idx + 1,
      }))
    : undefined;

  const titlesTab = readTab("Section_Titles");
  const sectionTitles = titlesTab
    ? titlesTab.map((st) => ({
        key: String(st.key || "").trim(),
        section: String(st.section || "").trim(),
        label: String(st.label || "").trim(),
        value: String(st.value || "").trim(),
      }))
    : undefined;

  const payload = {
    courses,
    newCourses,
    starterCourses,
    exploreCourses,
    categories,
    blogs,
    successStories,
    videoStories,
    testimonials,
    sectionTitles,
  };

  const res = UrlFetchApp.fetch(WEBSITE_SYNC_URL, {
    method: "post",
    contentType: "application/json",
    headers: { "x-sync-secret": SYNC_SECRET },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });

  const code = res.getResponseCode();
  const body = res.getContentText();
  Logger.log("Sync status: " + code + " " + body);

  if (!silent) {
    const ui = SpreadsheetApp.getUi();
    if (code >= 200 && code < 300) {
      ui.alert("Website Synced!", "Your changes are now live on the website.", ui.ButtonSet.OK);
    } else {
      ui.alert("Sync Failed (" + code + ")", body, ui.ButtonSet.OK);
    }
  }
}
