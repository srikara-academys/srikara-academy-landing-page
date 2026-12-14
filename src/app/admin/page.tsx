import { redirect } from "next/navigation";
import { getAdminSession, ROLE_PERMISSIONS } from "@/lib/auth/session";
import {
  getBlogs,
  getCategories,
  getCourses,
  getEnquiries,
  getMediaAssets,
  getSeoMetaList,
  getSiteContentList,
  getSuccessStories,
  getTestimonials,
} from "@/lib/db/academy-db";
import { AdminDashboardClient } from "@/components/features/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const perms = ROLE_PERMISSIONS[session.role];
  const [
    categories,
    courses,
    blogs,
    testimonials,
    successStories,
    siteContent,
    mediaAssets,
    seoMeta,
    enquiries,
  ] = await Promise.all([
    getCategories(),
    getCourses({ publishedOnly: false }),
    getBlogs(false),
    getTestimonials(false),
    getSuccessStories(false),
    getSiteContentList(),
    getMediaAssets(),
    getSeoMetaList(),
    perms.canManageEnquiries ? getEnquiries() : Promise.resolve([]),
  ]);

  return (
    <AdminDashboardClient
      user={session}
      permissions={perms}
      initialData={{
        categories,
        courses,
        blogs,
        testimonials,
        successStories,
        siteContent,
        mediaAssets,
        seoMeta,
        enquiries,
      }}
    />
  );
}
