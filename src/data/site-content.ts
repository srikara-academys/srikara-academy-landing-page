import { ACADEMY_INFO } from "@/config/brand";
import type { SiteContentItem } from "@/types";

export const SEED_SITE_CONTENT: SiteContentItem[] = [
  {
    id: "sc-announcement",
    key: "announcement_bar_text",
    section: "Header",
    label: "Announcement Bar Text",
    value: ACADEMY_INFO.announcementText,
    updatedAt: "2026-12-01",
  },
  {
    id: "sc-hero-title",
    key: "hero_headline",
    section: "Homepage Hero",
    label: "Hero Headline",
    value: "Build Skills. Develop Expertise. Move Your Career Forward.",
    updatedAt: "2026-12-01",
  },
  {
    id: "sc-hero-sub",
    key: "hero_subheadline",
    section: "Homepage Hero",
    label: "Hero Supporting Content",
    value:
      "Practical education for a changing professional world. Discover industry-oriented programmes across technology, data analytics, artificial intelligence, accounting, finance, taxation, digital marketing and creative design.",
    updatedAt: "2026-12-01",
  },
  {
    id: "sc-about-title",
    key: "about_headline",
    section: "Homepage About",
    label: "About Section Headline",
    value: "Learn with Purpose. Grow with Confidence.",
    updatedAt: "2026-12-01",
  },
  {
    id: "sc-final-cta",
    key: "final_cta_headline",
    section: "Homepage Final CTA",
    label: "Final CTA Headline",
    value: "Your Next Professional Step Starts Here.",
    updatedAt: "2026-12-01",
  },
];
