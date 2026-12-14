import type { EnquiryItem } from "@/types";

export const SEED_ENQUIRIES: EnquiryItem[] = [
  {
    id: "enq-sample-1",
    type: "DEMO_BOOKING",
    fullName: "Aravind Kumar",
    mobileNumber: "+91 98430 00001",
    email: "aravind.example@srikaraacademy.com",
    courseSlug: "java-full-stack-development",
    courseTitle: "Java Full Stack Development with GenAI",
    trainingMode: "Classroom (Coimbatore)",
    message: "Interested in upcoming morning batch demo session.",
    consent: true,
    status: "NEW",
    notes: "Sample initial enquiry record in CMS.",
    crmSynced: true,
    sourcePage: "/book-demo",
    createdAt: "2026-11-28T09:30:00.000Z",
    updatedAt: "2026-11-28T09:30:00.000Z",
  },
];
