import { BlogCatalogClient } from "@/components/features/resources/BlogCatalogClient";
import { getBlogs } from "@/lib/db/academy-db";
import { buildPageMetadata } from "@/config/seo";

export const metadata = buildPageMetadata({
  title: "Resources, Guides & Blog | Srikara Academy",
  description:
    "Explore practical educational articles, AI study tool guides, software career tips, analytics roadmaps, and accounting insights from Srikara Academy.",
  path: "/resources",
});

export const dynamic = "force-dynamic";

export default async function ResourcesPage() {
  const posts = await getBlogs(true);
  return <BlogCatalogClient posts={posts} />;
}
