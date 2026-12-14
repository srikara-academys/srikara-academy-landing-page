import type {
  AdminSessionUser,
  BlogPost,
  Course,
  CourseCategory,
  EnquiryItem,
  MediaAssetItem,
  SeoMetaItem,
  SiteContentItem,
  SuccessStory,
  Testimonial,
} from "@/types";

export interface AdminPermissions {
  label: string;
  canManageCourses: boolean;
  canManageBlogs: boolean;
  canManageStoriesAndTestimonials: boolean;
  canManageSiteContent: boolean;
  canManageMedia: boolean;
  canManageSeo: boolean;
  canManageEnquiries: boolean;
}

export interface AdminInitialData {
  categories: CourseCategory[];
  courses: Course[];
  blogs: BlogPost[];
  testimonials: Testimonial[];
  successStories: SuccessStory[];
  siteContent: SiteContentItem[];
  mediaAssets: MediaAssetItem[];
  seoMeta: SeoMetaItem[];
  enquiries: EnquiryItem[];
}

export interface AdminDashboardClientProps {
  user: AdminSessionUser;
  permissions: AdminPermissions;
  initialData: AdminInitialData;
}

export type AdminTabKey =
  | "overview"
  | "courses"
  | "categories"
  | "blogs"
  | "stories"
  | "testimonials"
  | "content"
  | "seo"
  | "enquiries"
  | "jobs";
