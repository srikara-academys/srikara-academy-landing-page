import type { Course } from "@/types";

export type WorkflowMode =
  | "chat"
  | "counselling"
  | "demo"
  | "callback"
  | "enquiry";

export interface MessageItem {
  id: string;
  role: "user" | "assistant";
  text: string;
  courses?: Course[];
  showQuickActions?: boolean;
  showContactCard?: boolean;
  actionHint?: "demo" | "callback" | "enquiry" | "courses" | "contact" | "placement";
}

export interface DemoSlotItem {
  id: string;
  label: string;
  available: boolean;
}
