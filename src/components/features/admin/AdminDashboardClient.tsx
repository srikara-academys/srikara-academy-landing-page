"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  FileText,
  FolderOpen,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
} from "lucide-react";
import { SrikaraLogo } from "@/components/shared/SrikaraLogo";
import { BlogsTab } from "@/components/features/admin/tabs/BlogsTab";
import { CategoriesTab } from "@/components/features/admin/tabs/CategoriesTab";
import { CoursesTab } from "@/components/features/admin/tabs/CoursesTab";
import { EnquiriesTab } from "@/components/features/admin/tabs/EnquiriesTab";
import { JobAggregatorTab } from "@/components/features/admin/tabs/JobAggregatorTab";
import { OverviewTab } from "@/components/features/admin/tabs/OverviewTab";
import { SeoTab } from "@/components/features/admin/tabs/SeoTab";
import { SiteContentTab } from "@/components/features/admin/tabs/SiteContentTab";
import { StoriesTab } from "@/components/features/admin/tabs/StoriesTab";
import { TestimonialsTab } from "@/components/features/admin/tabs/TestimonialsTab";
import type {
  AdminDashboardClientProps,
  AdminTabKey,
} from "@/components/features/admin/types";

export function AdminDashboardClient({
  user,
  permissions,
  initialData,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<AdminTabKey>("overview");
  const [toast, setToast] = React.useState<string | null>(null);

  const [categories, setCategories] = React.useState(initialData.categories);
  const [courses, setCourses] = React.useState(initialData.courses);
  const [blogs, setBlogs] = React.useState(initialData.blogs);
  const [stories, setStories] = React.useState(initialData.successStories);
  const [testimonials, setTestimonials] = React.useState(
    initialData.testimonials
  );
  const [siteContent, setSiteContent] = React.useState(initialData.siteContent);
  const [mediaAssets, setMediaAssets] = React.useState(initialData.mediaAssets);
  const [seoMeta, setSeoMeta] = React.useState(initialData.seoMeta);
  const [enquiries, setEnquiries] = React.useState(initialData.enquiries);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const navItems: {
    key: AdminTabKey;
    label: string;
    icon: React.ElementType;
    allowed: boolean;
  }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard, allowed: true },
    {
      key: "enquiries",
      label: `Enquiries (${enquiries.length})`,
      icon: Inbox,
      allowed: permissions.canManageEnquiries,
    },
    {
      key: "jobs",
      label: "Job Aggregator",
      icon: Briefcase,
      allowed: true,
    },
    {
      key: "courses",
      label: `Courses & Syllabus (${courses.length})`,
      icon: BookOpen,
      allowed: permissions.canManageCourses,
    },
    {
      key: "categories",
      label: `Categories (${categories.length})`,
      icon: FolderOpen,
      allowed: permissions.canManageCourses,
    },
    {
      key: "blogs",
      label: `Blogs (${blogs.length})`,
      icon: FileText,
      allowed: permissions.canManageBlogs,
    },
    {
      key: "stories",
      label: `Success Stories (${stories.length})`,
      icon: Award,
      allowed: permissions.canManageStoriesAndTestimonials,
    },
    {
      key: "testimonials",
      label: `Testimonials (${testimonials.length})`,
      icon: MessageSquareQuote,
      allowed: permissions.canManageStoriesAndTestimonials,
    },
    {
      key: "content",
      label: "Site Content & Media",
      icon: ImageIcon,
      allowed: permissions.canManageSiteContent || permissions.canManageMedia,
    },
    {
      key: "seo",
      label: "SEO Metadata",
      icon: Globe,
      allowed: permissions.canManageSeo,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col lg:flex-row">
      <aside className="w-full lg:w-72 shrink-0 bg-[#111111] text-white flex flex-col justify-between p-5">
        <div className="space-y-6">
          <div className="flex items-center justify-between lg:block space-y-3">
            <SrikaraLogo variant="footer" />
            <div className="rounded-xl border border-white/10 bg-[#292929] p-3 text-xs">
              <p className="font-bold text-white">{user.name}</p>
              <p className="text-[#F2B400] font-semibold mt-0.5">
                {permissions.label}
              </p>
              <p className="text-white/60 truncate mt-0.5">{user.email}</p>
            </div>
          </div>

          <nav aria-label="CMS Navigation" className="space-y-1">
            {navItems
              .filter((item) => item.allowed)
              .map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      tab === item.key
                        ? "bg-[#B90012] text-white font-semibold"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex w-full items-center justify-center rounded-lg border border-white/20 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            View Live Website →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#292929] py-2 text-xs font-semibold text-white/85 hover:text-white cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 p-5 md:p-8 overflow-x-hidden">
        {toast && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
          >
            {toast}
          </div>
        )}

        {tab === "overview" && (
          <OverviewTab
            permissions={permissions}
            enquiries={enquiries}
            courses={courses}
            categories={categories}
            blogs={blogs}
          />
        )}

        {tab === "courses" && permissions.canManageCourses && (
          <CoursesTab
            categories={categories}
            courses={courses}
            setCourses={setCourses}
            notify={notify}
          />
        )}

        {tab === "categories" && permissions.canManageCourses && (
          <CategoriesTab
            categories={categories}
            setCategories={setCategories}
            notify={notify}
          />
        )}

        {tab === "blogs" && permissions.canManageBlogs && (
          <BlogsTab
            user={user}
            roleLabel={permissions.label}
            blogs={blogs}
            setBlogs={setBlogs}
            notify={notify}
          />
        )}

        {tab === "stories" && permissions.canManageStoriesAndTestimonials && (
          <StoriesTab
            stories={stories}
            setStories={setStories}
            notify={notify}
          />
        )}

        {tab === "testimonials" &&
          permissions.canManageStoriesAndTestimonials && (
            <TestimonialsTab
              testimonials={testimonials}
              setTestimonials={setTestimonials}
              notify={notify}
            />
          )}

        {tab === "content" &&
          (permissions.canManageSiteContent || permissions.canManageMedia) && (
            <SiteContentTab
              permissions={permissions}
              siteContent={siteContent}
              setSiteContent={setSiteContent}
              mediaAssets={mediaAssets}
              setMediaAssets={setMediaAssets}
              notify={notify}
            />
          )}

        {tab === "seo" && permissions.canManageSeo && (
          <SeoTab seoMeta={seoMeta} setSeoMeta={setSeoMeta} notify={notify} />
        )}

        {tab === "enquiries" && permissions.canManageEnquiries && (
          <EnquiriesTab
            enquiries={enquiries}
            setEnquiries={setEnquiries}
            notify={notify}
          />
        )}

        {tab === "jobs" && <JobAggregatorTab />}
      </div>
    </div>
  );
}
