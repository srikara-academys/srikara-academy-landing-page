import { AboutContent } from "@/components/features/about/AboutContent";
import { buildPageMetadata } from "@/config/seo";

export const metadata = buildPageMetadata({
  title: "About Srikara Academy | Practical Training & Career Development",
  description:
    "Discover Srikara Academy in Coimbatore—our story, vision, mission, core values, practical training methodology, modern computer labs, and Zoho Books training partnership.",
  path: "/about",
  image: "/images/academy-campus.jpg",
});

export default function AboutPage() {
  return <AboutContent />;
}
