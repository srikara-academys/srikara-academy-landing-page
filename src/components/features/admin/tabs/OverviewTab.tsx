"use client";

import type {
  BlogPost,
  Course,
  CourseCategory,
  EnquiryItem,
} from "@/types";
import type { AdminPermissions } from "@/components/features/admin/types";

interface OverviewTabProps {
  permissions: AdminPermissions;
  enquiries: EnquiryItem[];
  courses: Course[];
  categories: CourseCategory[];
  blogs: BlogPost[];
}

export function OverviewTab({
  permissions,
  enquiries,
  courses,
  categories,
  blogs,
}: OverviewTabProps) {
  const totalLeadsCount = enquiries.length;
  const newLeadsCount = enquiries.filter(
    (e) => e.status === "New" || e.status === "NEW"
  ).length;
  const callbackCount = enquiries.filter(
    (e) => e.type === "CALLBACK_REQUEST"
  ).length;
  const demoBookingsCount = enquiries.filter(
    (e) => e.type === "DEMO_BOOKING"
  ).length;
  const confirmedDemosCount = enquiries.filter(
    (e) =>
      e.type === "DEMO_BOOKING" &&
      (e.status === "Demo Confirmed" || e.bookingStatus === "CONFIRMED")
  ).length;
  const enrolledLeadsCount = enquiries.filter(
    (e) => e.status === "Enrolled" || e.status === "ENROLLED"
  ).length;
  const conversionRate =
    totalLeadsCount > 0
      ? ((enrolledLeadsCount / totalLeadsCount) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#111111]">
          Academy CMS Overview
        </h1>
        <p className="text-sm text-[#666666]">
          Signed in as{" "}
          <strong className="text-[#111111]">{permissions.label}</strong>.
          Modules available in your navigation reflect your role permissions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Total Enquiries
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#111111]">
            {permissions.canManageEnquiries ? totalLeadsCount : "Restricted"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            New Leads
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#B90012]">
            {permissions.canManageEnquiries ? newLeadsCount : "Restricted"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Callback Requests
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#111111]">
            {permissions.canManageEnquiries ? callbackCount : "Restricted"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Demo Bookings
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#111111]">
            {permissions.canManageEnquiries ? demoBookingsCount : "Restricted"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Confirmed Demos
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-700">
            {permissions.canManageEnquiries ? confirmedDemosCount : "Restricted"}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Enquiry Conversion Rate
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#111111]">
            {permissions.canManageEnquiries ? `${conversionRate}%` : "Restricted"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Published Courses
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#111111]">
            {courses.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Course Categories
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#111111]">
            {categories.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
          <p className="text-xs font-semibold uppercase text-[#666666]">
            Blog Articles
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#111111]">
            {blogs.length}
          </p>
        </div>
      </div>
    </div>
  );
}
