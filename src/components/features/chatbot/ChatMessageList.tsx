"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { KnowledgeBaseSnapshot } from "@/lib/services/knowledge-base";
import {
  QUICK_ACTIONS,
  type QuickActionKey,
} from "@/components/features/chatbot/constants";
import type { MessageItem } from "@/components/features/chatbot/types";

interface ChatMessageListProps {
  messages: MessageItem[];
  kb: KnowledgeBaseSnapshot | null;
  onQuickAction: (key: QuickActionKey) => void;
  onSelectEnquiryCourse: (title: string) => void;
  onSelectDemoCourse: (title: string) => void;
}

export function ChatMessageList({
  messages,
  kb,
  onQuickAction,
  onSelectEnquiryCourse,
  onSelectDemoCourse,
}: ChatMessageListProps) {
  return (
    <>
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex flex-col ${
            msg.role === "user" ? "items-end" : "items-start"
          }`}
        >
          <div
            className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
              msg.role === "user"
                ? "rounded-br-sm bg-[#B90012] text-white"
                : "rounded-bl-sm border border-[#E5E5E5] bg-white text-[#111111]"
            }`}
          >
            {msg.text}
          </div>

          {msg.showQuickActions && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {QUICK_ACTIONS.map((qa) => (
                <button
                  key={qa.key}
                  type="button"
                  onClick={() => onQuickAction(qa.key)}
                  className="rounded-full border border-[#B90012]/30 bg-white px-3 py-1.5 text-[11px] font-bold text-[#B90012] shadow-2xs transition-colors hover:bg-[#B90012] hover:text-white cursor-pointer"
                >
                  {qa.label}
                </button>
              ))}
            </div>
          )}

          {msg.courses && msg.courses.length > 0 && (
            <div className="mt-2.5 w-full space-y-2.5">
              {msg.courses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl border border-[#E5E5E5] bg-white p-3.5 shadow-xs"
                >
                  <h3 className="text-xs font-extrabold text-[#111111]">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#666666]">
                    {course.shortDescription}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#111111]">
                    <Clock className="h-3 w-3 text-[#B90012]" />
                    <span>
                      Duration:{" "}
                      {course.duration || "Admissions team can confirm"}
                    </span>
                  </p>
                  {course.learningObjectives.length > 0 && (
                    <ul className="mt-1.5 space-y-0.5 text-[10px] text-[#666666]">
                      {course.learningObjectives.slice(0, 2).map((obj) => (
                        <li key={obj} className="flex gap-1.5">
                          <span className="text-[#B90012]">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E5] px-2.5 py-1.5 text-[10px] font-bold text-[#111111] hover:border-[#111111]"
                    >
                      <span>View Course</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onSelectEnquiryCourse(course.title)}
                      className="rounded-lg border border-[#B90012]/30 px-2.5 py-1.5 text-[10px] font-bold text-[#B90012] hover:bg-[#B90012]/10 cursor-pointer"
                    >
                      Enquire Now
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectDemoCourse(course.title)}
                      className="rounded-lg bg-[#B90012] px-2.5 py-1.5 text-[10px] font-bold text-white hover:bg-[#8F0010] cursor-pointer"
                    >
                      Book a Free Demo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {msg.showContactCard && (
            <div className="mt-2.5 w-full space-y-2 rounded-2xl border border-[#E5E5E5] bg-white p-3.5 text-xs shadow-xs">
              <a
                href={kb?.academy.phoneHref || "tel:+919843093936"}
                className="flex items-center gap-2 font-bold text-[#111111] hover:text-[#B90012]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B90012]" />
                <span>{kb?.academy.phoneDisplay || "+91 98430 93936"}</span>
              </a>
              <a
                href={`mailto:${kb?.academy.email || "info@srikaraacademy.com"}`}
                className="flex items-center gap-2 text-[#292929] hover:text-[#B90012]"
              >
                <Mail className="h-3.5 w-3.5 text-[#B90012]" />
                <span>{kb?.academy.email || "info@srikaraacademy.com"}</span>
              </a>
              <p className="flex items-start gap-2 text-[11px] text-[#666666]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B90012]" />
                <span>
                  {kb?.academy.address ||
                    "2nd Floor, MM Towers, Srikara Academy, 1083, 3rd Street, Cross Cut Road, Gandhipuram, Coimbatore, Tamil Nadu 641012, India."}
                </span>
              </p>
              <p className="flex items-start gap-2 text-[11px] text-[#666666]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2B400]" />
                <span>
                  {kb?.academy.hours ||
                    "Mon – Sat: 09:00 AM – 08:30 PM | Sun: 09:00 AM – 12:30 PM"}
                </span>
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={
                    kb?.academy.mapsUrl ||
                    "https://www.google.com/maps/search/?api=1&query=MM+Towers+1083+3rd+Street+Cross+Cut+Road+Gandhipuram+Coimbatore+641012"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#111111] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#B90012]"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                {kb?.academy.officialWhatsappUrl && (
                  <a
                    href={kb.academy.officialWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-3 py-1.5 text-[11px] font-bold text-white"
                  >
                    <MessageCircle className="h-3 w-3" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {msg.actionHint &&
            msg.actionHint !== "courses" &&
            msg.actionHint !== "placement" && (
              <button
                type="button"
                onClick={() => onQuickAction(msg.actionHint!)}
                className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold text-[#F2B400] hover:bg-[#B90012] hover:text-white cursor-pointer"
              >
                <span>
                  {msg.actionHint === "demo"
                    ? "Open Demo Scheduler"
                    : msg.actionHint === "callback"
                      ? "Open Callback Form"
                      : msg.actionHint === "enquiry"
                        ? "Open Enquiry Form"
                        : "View Contact Details"}
                </span>
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
        </div>
      ))}
    </>
  );
}
