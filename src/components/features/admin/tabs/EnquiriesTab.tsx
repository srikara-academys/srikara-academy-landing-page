"use client";

import * as React from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge, Input, Select } from "@/components/ui/Primitives";
import type { EnquiryItem, EnquiryStatus } from "@/types";

interface EnquiriesTabProps {
  enquiries: EnquiryItem[];
  setEnquiries: React.Dispatch<React.SetStateAction<EnquiryItem[]>>;
  notify: (msg: string) => void;
}

export function EnquiriesTab({
  enquiries,
  setEnquiries,
  notify,
}: EnquiriesTabProps) {
  const [leadSearch, setLeadSearch] = React.useState("");
  const [leadTypeFilter, setLeadTypeFilter] = React.useState("ALL");
  const [leadStatusFilter, setLeadStatusFilter] = React.useState("ALL");
  const [draftNotes, setDraftNotes] = React.useState<Record<string, string>>({});
  const [draftAssigned, setDraftAssigned] = React.useState<Record<string, string>>({});

  const updateEnquiry = async (
    id: string,
    status: EnquiryStatus,
    notes?: string,
    assignedTo?: string
  ) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, notes, assignedTo }),
    });
    const json = await res.json();
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((enq) => (enq.id === id ? json.enquiry : enq))
      );
      notify("Lead record updated.");
    } else {
      notify(json.error || "Unable to update lead.");
    }
  };

  const filteredEnquiries = React.useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (leadTypeFilter !== "ALL" && enq.type !== leadTypeFilter) return false;
      if (leadStatusFilter !== "ALL" && enq.status !== leadStatusFilter) return false;
      if (!q) return true;
      const hay = `${enq.referenceId || ""} ${enq.fullName} ${enq.mobileNumber} ${enq.email} ${enq.courseTitle || ""} ${enq.enquiryCategory || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [enquiries, leadSearch, leadTypeFilter, leadStatusFilter]);

  const exportLeadsCsv = () => {
    const headers = [
      "Reference ID",
      "Type",
      "Category",
      "Full Name",
      "Mobile",
      "Email",
      "Course",
      "Preferred Date",
      "Preferred Slot",
      "Demo Mode",
      "Booking Status",
      "Lead Status",
      "Assigned To",
      "Notes",
      "Created At",
    ];
    const esc = (v?: string) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filteredEnquiries.map((e) =>
      [
        esc(e.referenceId || e.id),
        esc(e.type),
        esc(e.enquiryCategory),
        esc(e.fullName),
        esc(e.mobileNumber),
        esc(e.email),
        esc(e.courseTitle),
        esc(e.preferredDate),
        esc(e.preferredSlot),
        esc(e.demoMode),
        esc(e.bookingStatus),
        esc(e.status),
        esc(e.assignedTo),
        esc(e.notes),
        esc(e.createdAt),
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `srikara-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#111111]">
            Leads, Callbacks &amp; Demo Bookings
          </h2>
          <p className="text-xs text-[#666666]">
            Showing {filteredEnquiries.length} of {enquiries.length} stored records
          </p>
        </div>

        <Button type="button" variant="primary" onClick={exportLeadsCsv}>
          Export Leads to CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E5E5E5] bg-white p-4 md:grid-cols-3">
        <Input
          placeholder="Search name, mobile, email, ref ID, course..."
          value={leadSearch}
          onChange={(e) => setLeadSearch(e.target.value)}
        />
        <Select
          aria-label="Filter by lead type"
          value={leadTypeFilter}
          onChange={(e) => setLeadTypeFilter(e.target.value)}
        >
          <option value="ALL">All Lead Types</option>
          <option value="COURSE_ENQUIRY">Course Enquiries</option>
          <option value="CALLBACK_REQUEST">Callback Requests</option>
          <option value="DEMO_BOOKING">Demo Bookings</option>
          <option value="CORPORATE_TRAINING">Corporate Training</option>
          <option value="COLLEGE_PARTNERSHIP">College Partnerships</option>
          <option value="GENERAL_CONTACT">General Contact</option>
        </Select>
        <Select
          aria-label="Filter by lead status"
          value={leadStatusFilter}
          onChange={(e) => setLeadStatusFilter(e.target.value)}
        >
          <option value="ALL">All Lead Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Demo Requested">Demo Requested</option>
          <option value="Demo Confirmed">Demo Confirmed</option>
          <option value="Interested">Interested</option>
          <option value="Follow-up Required">Follow-up Required</option>
          <option value="Enrolled">Enrolled</option>
          <option value="Not Interested">Not Interested</option>
        </Select>
      </div>

      <div className="space-y-3">
        {filteredEnquiries.map((enq) => {
          const noteVal = draftNotes[enq.id] ?? enq.notes ?? "";
          const assignedVal = draftAssigned[enq.id] ?? enq.assignedTo ?? "";

          return (
            <div
              key={enq.id}
              className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-4"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#111111]">
                      {enq.fullName}
                    </span>
                    {enq.referenceId && (
                      <span className="rounded-md bg-[#111111] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F2B400]">
                        {enq.referenceId}
                      </span>
                    )}
                    <Badge variant="crimson">{enq.type}</Badge>
                    <Badge variant="default">{enq.status}</Badge>
                    {enq.bookingStatus && (
                      <Badge variant="gold">
                        Booking: {enq.bookingStatus}
                      </Badge>
                    )}
                  </div>

                  <p className="text-xs text-[#292929]">
                    {enq.mobileNumber}
                    {enq.email ? ` · ${enq.email}` : ""}
                    {enq.enquiryCategory ? ` · Category: ${enq.enquiryCategory}` : ""}
                    {enq.trainingMode ? ` · ${enq.trainingMode}` : ""}
                  </p>

                  {enq.courseTitle && (
                    <p className="text-xs font-semibold text-[#B90012]">
                      Course: {enq.courseTitle}
                    </p>
                  )}

                  {(enq.preferredDate || enq.preferredSlot) && (
                    <p className="text-xs font-semibold text-[#111111]">
                      Scheduled Slot: {enq.preferredDate || "TBD"} ·{" "}
                      {enq.preferredSlot || "TBD"}
                      {enq.demoMode ? ` (${enq.demoMode})` : ""}
                    </p>
                  )}

                  {enq.message && (
                    <p className="text-xs text-[#666666]">
                      Message: &ldquo;{enq.message}&rdquo;
                    </p>
                  )}

                  {enq.conversationSummary && (
                    <details className="pt-1 text-xs text-[#666666]">
                      <summary className="cursor-pointer font-semibold text-[#111111]">
                        View Chatbot Conversation Summary
                      </summary>
                      <p className="mt-1 rounded-xl bg-[#F5F5F5] p-2.5 text-[11px] leading-relaxed">
                        {enq.conversationSummary}
                      </p>
                    </details>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Select
                    aria-label={`Status for ${enq.fullName}`}
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiry(
                        enq.id,
                        e.target.value as EnquiryStatus,
                        noteVal,
                        assignedVal
                      )
                    }
                    className="w-44"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Demo Requested">Demo Requested</option>
                    <option value="Demo Confirmed">Demo Confirmed</option>
                    <option value="Interested">Interested</option>
                    <option value="Follow-up Required">
                      Follow-up Required
                    </option>
                    <option value="Enrolled">Enrolled</option>
                    <option value="Not Interested">Not Interested</option>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[#F0F0F0] pt-3 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4">
                  <Input
                    placeholder="Assign staff (e.g. Admissions Lead)"
                    value={assignedVal}
                    onChange={(e) =>
                      setDraftAssigned((prev) => ({
                        ...prev,
                        [enq.id]: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="md:col-span-6">
                  <Input
                    placeholder="Internal follow-up notes..."
                    value={noteVal}
                    onChange={(e) =>
                      setDraftNotes((prev) => ({
                        ...prev,
                        [enq.id]: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="md:col-span-2">
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={() =>
                      updateEnquiry(
                        enq.id,
                        enq.status,
                        noteVal,
                        assignedVal
                      )
                    }
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredEnquiries.length === 0 && (
          <div className="rounded-2xl border border-[#E5E5E5] bg-white p-8 text-center text-sm text-[#666666]">
            No leads match the current search or filter criteria.
          </div>
        )}
      </div>
    </div>
  );
}
