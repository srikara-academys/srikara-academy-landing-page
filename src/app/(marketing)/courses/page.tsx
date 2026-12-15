import { CourseCatalogClient } from "@/components/features/courses/CourseCatalogClient";
import {
  getCategories,
  getCourses,
  getNewCourses,
  getSiteContentMap,
  getStarterCourses,
} from "@/lib/db/academy-db";
import { buildPageMetadata } from "@/config/seo";

export const metadata = buildPageMetadata({
  title: "Explore All Courses | Srikara Academy",
  description:
    "Explore all courses offered by Srikara Academy across Software Development, Data Science & AI, Finance & Accounting, Digital Marketing, and UX/UI Design.",
  path: "/courses",
});

export const dynamic = "force-dynamic";

export default async function AllCoursesPage() {
  const [categories, courses, sheetNewCourses, sheetStarterCourses, siteContent] =
    await Promise.all([
      getCategories(),
      getCourses({ publishedOnly: true }),
      getNewCourses(),
      getStarterCourses(),
      getSiteContentMap(),
    ]);

  return (
    <CourseCatalogClient
      courses={courses}
      sheetNewCourses={sheetNewCourses}
      sheetStarterCourses={sheetStarterCourses}
      categories={categories}
      siteContent={siteContent}
    />
  );
}
