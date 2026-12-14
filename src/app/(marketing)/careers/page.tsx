import { CareersClient } from "@/components/features/careers/CareersClient";
import { getCourses } from "@/lib/db/academy-db";
import { ensureDailySyncIfDue } from "@/lib/services/job-aggregator";
import { listPublicJobs } from "@/lib/db/jobs-db";
import { buildPageMetadata } from "@/config/seo";

export const metadata = buildPageMetadata({
  title: "Careers & Live Job Opportunities | Srikara Academy",
  description:
    "Browse verified job openings from LinkedIn, Naukri, Indeed, Foundit, Internshala, and official employer career pages matched to Srikara Academy courses.",
  path: "/careers",
});

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  await ensureDailySyncIfDue();
  const [initialData, courses] = await Promise.all([
    listPublicJobs({ page: 1, limit: 9, sort: "newest" }),
    getCourses({ publishedOnly: true }),
  ]);

  return (
    <CareersClient
      initialData={initialData}
      courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
    />
  );
}
