export const WELCOME_MESSAGE = `Hello! Welcome to Srikara Academy.
I'm your virtual admissions assistant. I can help you explore courses, understand training programmes, submit enquiries and schedule a free demo session.
How can I help you today?`;

export const QUICK_ACTIONS = [
  { key: "courses", label: "Explore Courses", hint: "Find the right programme" },
  { key: "demo", label: "Book a Free Demo", hint: "Live class, online or on campus" },
  { key: "callback", label: "Request a Callback", hint: "A counsellor calls you back" },
  { key: "enquiry", label: "Send an Enquiry", hint: "Fees, batches, duration" },
  { key: "placement", label: "Placement Support", hint: "Hiring partners & interview prep" },
  { key: "contact", label: "Contact Academy", hint: "Phone, email & campus address" },
] as const;

export type QuickActionKey = (typeof QUICK_ACTIONS)[number]["key"];

export const ENQUIRY_CATEGORIES = [
  "Course Information",
  "Course Fees",
  "Course Duration",
  "Training Details",
  "Placement Assistance",
  "Corporate Training",
  "College Partnerships",
  "General Enquiry",
];

export function getTodayIst(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}
