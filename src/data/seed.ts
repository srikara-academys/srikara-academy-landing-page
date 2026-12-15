import type { AcademyDatabase } from "@/types";
import { SEED_ADMIN_USERS } from "@/data/admin-users";
import { SEED_BLOGS } from "@/data/blogs";
import { SEED_CATEGORIES } from "@/data/categories";
import { SEED_COURSES } from "@/data/courses";
import { SEED_ENQUIRIES } from "@/data/enquiries";
import { SEED_MEDIA_ASSETS } from "@/data/media-assets";
import { SEED_SEO_META } from "@/data/seo-meta";
import { SEED_SITE_CONTENT } from "@/data/site-content";
import { SEED_SUCCESS_STORIES } from "@/data/success-stories";
import { SEED_TESTIMONIALS } from "@/data/testimonials";
import { SEED_VIDEO_STORIES } from "@/data/video-stories";

export const INITIAL_DATABASE: AcademyDatabase = {
  categories: SEED_CATEGORIES,
  courses: SEED_COURSES,
  successStories: SEED_SUCCESS_STORIES,
  videoStories: SEED_VIDEO_STORIES,
  testimonials: SEED_TESTIMONIALS,
  blogs: SEED_BLOGS,
  siteContent: SEED_SITE_CONTENT,
  mediaAssets: SEED_MEDIA_ASSETS,
  seoMeta: SEED_SEO_META,
  enquiries: SEED_ENQUIRIES,
  adminUsers: SEED_ADMIN_USERS,
};
