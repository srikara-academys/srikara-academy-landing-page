import {
  BatchScheduleSection,
  BlogFaqSection,
  CareerQuizSection,
  CourseCategoriesShowcase,
  HeroSection,
  InstructorsSection,
  LearningMethodologySection,
  PlacementWallSection,
  WhyChooseSection,
  ZohoSpotlightSection,
} from "@/components/features/home";
import { CtaBanner } from "@/components/shared/CtaBanner";
import {
  getCategories,
  getCourses,
  getSiteContentMap,
  getSuccessStories,
  getTestimonials,
  getVideoStories,
} from "@/lib/db/academy-db";
import { buildCourseJsonLd, buildPageMetadata } from "@/config/seo";

export const metadata = buildPageMetadata({
  title: "Srikara Academy | Training And Placement Academy in Coimbatore",
  description:
    "Build practical skills across Technology, Data Science, AI & ML, Accounting, Zoho Books, Tally GST, Digital Marketing, and Creative Design at Srikara Academy, Coimbatore.",
  path: "/",
});

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, courses, stories, videoStories, testimonials, siteContent] =
    await Promise.all([
      getCategories(),
      getCourses({ publishedOnly: true }),
      getSuccessStories(true),
      getVideoStories(true),
      getTestimonials(true),
      getSiteContentMap(),
    ]);

  const featuredCourses = courses.filter((c) => c.featured);
  const courseCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: featuredCourses.slice(0, 6).map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: buildCourseJsonLd(course),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseCatalogJsonLd),
        }}
      />

      {/* 1. Hero Section */}
      <HeroSection
        headline={siteContent.hero_headline}
        subheadline={siteContent.hero_subheadline}
        stories={stories}
      />

      {/* 2. Course Categories (Interactive 3D Tilt + Filter Bar + Enrol/Syllabus) */}
      <CourseCategoriesShowcase
        featuredCourses={featuredCourses}
        categories={categories}
        eyebrow={siteContent.categories_section_eyebrow}
        heading={siteContent.categories_section_title}
        subtitle={siteContent.categories_section_subtitle}
        allFilterLabel={siteContent.categories_filter_all_label}
      />

      {/* 3. Why Srikara (Bento Grid + Micro-Animations) */}
      <WhyChooseSection />

      {/* 4. Learning Journey (Scroll-Driven Timeline) */}
      <LearningMethodologySection />

      {/* 5. Official Zoho Books Partnership Spotlight */}
      <ZohoSpotlightSection />

      {/* 6. Placement Wall (Logo Marquee + Success Carousel + Video Testimonials) */}
      <PlacementWallSection
        stories={stories}
        videoStories={videoStories}
        testimonials={testimonials}
        siteContent={siteContent}
      />

      {/* 7. Instructors (Flip/Expand Mentor Cards) */}
      <InstructorsSection />

      {/* 8. Career-Path 3-Question Quiz */}
      <CareerQuizSection />

      {/* 9. Batch Schedule & 0% EMI Estimator */}
      <BatchScheduleSection />

      {/* 10. FAQ Accordion */}
      <BlogFaqSection />

      {/* 11. Final Conversion CTA Banner */}
      <CtaBanner />
    </>
  );
}
