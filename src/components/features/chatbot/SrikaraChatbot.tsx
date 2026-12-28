"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { ACADEMY_INFO } from "@/config/brand";
import type { KnowledgeBaseSnapshot } from "@/lib/services/knowledge-base";
import { CallbackFlow } from "@/components/features/chatbot/CallbackFlow";
import { ChatbotHeader } from "@/components/features/chatbot/ChatbotHeader";
import { ChatMessageList } from "@/components/features/chatbot/ChatMessageList";
import {
  ENQUIRY_CATEGORIES,
  getTodayIst,
  type QuickActionKey,
  WELCOME_MESSAGE,
} from "@/components/features/chatbot/constants";
import { CounsellingFlow } from "@/components/features/chatbot/CounsellingFlow";
import { DemoBookingFlow } from "@/components/features/chatbot/DemoBookingFlow";
import { EnquiryFlow } from "@/components/features/chatbot/EnquiryFlow";
import type {
  DemoSlotItem,
  MessageItem,
  WorkflowMode,
} from "@/components/features/chatbot/types";

export function SrikaraChatbot() {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isMinimised, setIsMinimised] = React.useState(false);
  const [lang, setLang] = React.useState<"en" | "ta">("en");
  const [mode, setMode] = React.useState<WorkflowMode>("chat");
  const [kb, setKb] = React.useState<KnowledgeBaseSnapshot | null>(null);

  const [messages, setMessages] = React.useState<MessageItem[]>([
    {
      id: "welcome",
      role: "assistant",
      text: WELCOME_MESSAGE,
      showQuickActions: true,
    },
  ]);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  // Counselling 4-step state
  const [cStep, setCStep] = React.useState(0);
  const [cArea, setCArea] = React.useState("");
  const [cBg, setCBg] = React.useState("");
  const [cProfile, setCProfile] = React.useState("");

  // Demo booking state
  const [demoName, setDemoName] = React.useState("");
  const [demoMobile, setDemoMobile] = React.useState("");
  const [demoEmail, setDemoEmail] = React.useState("");
  const [demoCourse, setDemoCourse] = React.useState("");
  const [demoMode, setDemoMode] = React.useState<
    "Online" | "In-Person (Coimbatore)"
  >("Online");
  const [demoDate, setDemoDate] = React.useState(getTodayIst());
  const [demoSlots, setDemoSlots] = React.useState<DemoSlotItem[]>([]);
  const [demoSlotNotice, setDemoSlotNotice] = React.useState("");
  const [demoSelectedSlot, setDemoSelectedSlot] = React.useState("");
  const [demoLoadedDate, setDemoLoadedDate] = React.useState("");
  const demoLoadingSlots = mode === "demo" && demoLoadedDate !== demoDate;
  const [demoSubmitting, setDemoSubmitting] = React.useState(false);
  const [demoError, setDemoError] = React.useState("");
  const [demoConfirmedRef, setDemoConfirmedRef] = React.useState<string | null>(
    null
  );

  // Callback state
  const [cbName, setCbName] = React.useState("");
  const [cbMobile, setCbMobile] = React.useState("");
  const [cbCourse, setCbCourse] = React.useState("");
  const [cbDate, setCbDate] = React.useState(getTodayIst());
  const [cbTime, setCbTime] = React.useState("10:00 AM – 12:00 PM");
  const [cbMessage, setCbMessage] = React.useState("");
  const [cbConsent, setCbConsent] = React.useState(false);
  const [cbSubmitting, setCbSubmitting] = React.useState(false);
  const [cbError, setCbError] = React.useState("");

  // Enquiry state
  const [enqName, setEnqName] = React.useState("");
  const [enqMobile, setEnqMobile] = React.useState("");
  const [enqEmail, setEnqEmail] = React.useState("");
  const [enqCourse, setEnqCourse] = React.useState("");
  const [enqCategory, setEnqCategory] = React.useState(ENQUIRY_CATEGORIES[0]);
  const [enqMessage, setEnqMessage] = React.useState("");
  const [enqSubmitting, setEnqSubmitting] = React.useState(false);
  const [enqError, setEnqError] = React.useState("");

  // Load live knowledge base when widget opens
  React.useEffect(() => {
    if (!isOpen || kb) return;
    fetch("/api/chatbot/knowledge")
      .then((r) => r.json())
      .then((data: KnowledgeBaseSnapshot) => {
        setKb(data);
        if (data.courses[0]?.title) {
          setDemoCourse((prev) => prev || data.courses[0].title);
          setCbCourse((prev) => prev || data.courses[0].title);
          setEnqCourse((prev) => prev || data.courses[0].title);
        }
      })
      .catch(() => {});
  }, [isOpen, kb]);

  // Fetch demo slots whenever date changes in demo mode
  React.useEffect(() => {
    if (mode !== "demo" || !demoDate) return;
    let cancelled = false;
    fetch(`/api/chatbot/demo-booking?date=${encodeURIComponent(demoDate)}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setDemoSlots(data.slots ?? []);
        setDemoSlotNotice(data.notice ?? "");
        setDemoSelectedSlot("");
        setDemoLoadedDate(demoDate);
      })
      .catch(() => {
        if (cancelled) return;
        setDemoSlots([]);
        setDemoSlotNotice("Unable to load slots right now.");
        setDemoLoadedDate(demoDate);
      });
    return () => {
      cancelled = true;
    };
  }, [mode, demoDate]);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, mode, cStep, isTyping]);

  const buildSummary = () =>
    messages
      .slice(-6)
      .map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.text}`)
      .join(" | ")
      .slice(0, 1500);

  const appendMessage = (msg: Omit<MessageItem, "id">) => {
    setMessages((prev) => [
      ...prev,
      {
        ...msg,
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
  };

  const resetChat = () => {
    setMode("chat");
    setCStep(0);
    setDemoConfirmedRef(null);
    setDemoError("");
    setCbError("");
    setEnqError("");
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        text: WELCOME_MESSAGE,
        showQuickActions: true,
      },
    ]);
  };

  const handleQuickAction = (key: QuickActionKey) => {
    if (key === "courses") {
      appendMessage({ role: "user", text: "Explore Courses" });
      setCStep(0);
      setMode("counselling");
      return;
    }
    if (key === "demo") {
      appendMessage({ role: "user", text: "Book a Free Demo" });
      setDemoConfirmedRef(null);
      setDemoError("");
      setMode("demo");
      return;
    }
    if (key === "callback") {
      appendMessage({ role: "user", text: "Request a Callback" });
      setCbError("");
      setMode("callback");
      return;
    }
    if (key === "enquiry") {
      appendMessage({ role: "user", text: "Send an Enquiry" });
      setEnqError("");
      setMode("enquiry");
      return;
    }
    if (key === "placement") {
      appendMessage({ role: "user", text: "Placement Support" });
      setMode("chat");
      appendMessage({
        role: "assistant",
        text:
          kb?.academy.placementNote ||
          "Srikara Academy provides dedicated placement assistance including ATS resume building, portfolio guidance, mock interviews, and interview scheduling with hiring partners. We do not guarantee jobs—final selection depends on student performance and employer interviews.",
        showQuickActions: true,
      });
      return;
    }
    if (key === "contact") {
      appendMessage({ role: "user", text: "Contact Academy" });
      setMode("chat");
      appendMessage({
        role: "assistant",
        text: "Here are our verified Coimbatore campus contact details:",
        showContactCard: true,
      });
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    setInput("");
    setMode("chat");
    appendMessage({ role: "user", text: trimmed });
    setIsTyping(true);

    try {
      const res = await fetch("/api/chatbot/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });
      const data = await res.json();
      appendMessage({
        role: "assistant",
        text:
          data.reply ||
          "Our admissions team can confirm that for you. Would you like to request a callback?",
        courses: data.recommendedCourses,
        actionHint: data.suggestedAction,
      });
    } catch {
      appendMessage({
        role: "assistant",
        text: "I'm having trouble connecting right now. You can call us at +91 98430 93936 or request a callback.",
        showContactCard: true,
      });
    } finally {
      setIsTyping(false);
    }
  };

  const completeCounselling = (learningMode: string) => {
    const allCourses = kb?.courses ?? [];
    const areaLower = cArea.toLowerCase();
    let matched = allCourses.filter((c) => {
      if (areaLower.includes("accounting")) {
        return c.categorySlug === "accounting-finance-taxation";
      }
      if (areaLower.includes("programming")) {
        return (
          c.categorySlug === "technology-software-development" &&
          !c.title.toLowerCase().includes("data analytics")
        );
      }
      if (areaLower.includes("ai & data")) {
        return (
          c.title.toLowerCase().includes("ai") ||
          c.title.toLowerCase().includes("data")
        );
      }
      if (areaLower.includes("marketing")) {
        return c.categorySlug === "digital-marketing-creative-design";
      }
      return c.featured;
    });

    if (matched.length === 0) matched = allCourses.slice(0, 3);
    const topCourses = matched.slice(0, 3);

    setMode("chat");
    appendMessage({
      role: "assistant",
      text: `Based on your preferences (${cArea} · ${cBg} · ${cProfile} · ${learningMode}), here are the recommended courses from our verified catalogue:`,
      courses: topCourses,
    });
  };

  const submitDemoBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setDemoError("");
    if (!demoSelectedSlot) {
      setDemoError("Please select an available time slot.");
      return;
    }
    setDemoSubmitting(true);
    try {
      const endpoint = "/api/chatbot/demo-booking";
      const method = demoConfirmedRef ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: demoConfirmedRef || undefined,
          fullName: demoName,
          mobileNumber: demoMobile,
          email: demoEmail,
          courseTitle: demoCourse,
          demoMode,
          preferredDate: demoDate,
          preferredSlot: demoSelectedSlot,
          conversationSummary: buildSummary(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDemoError(data.error || "Unable to submit demo booking.");
      } else {
        const refId =
          data.referenceId || data.booking?.referenceId || demoConfirmedRef;
        setDemoConfirmedRef(refId);
        setMode("chat");
        appendMessage({
          role: "assistant",
          text: `${data.message}\nReference ID: ${refId}`,
          showQuickActions: true,
        });
      }
    } catch {
      setDemoError("Network error. Please try again.");
    } finally {
      setDemoSubmitting(false);
    }
  };

  const submitCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError("");
    if (!cbConsent) {
      setCbError("Please agree to be contacted by Srikara Academy.");
      return;
    }
    setCbSubmitting(true);
    try {
      const res = await fetch("/api/chatbot/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cbName,
          mobileNumber: cbMobile,
          courseTitle: cbCourse,
          preferredDate: cbDate,
          preferredSlot: cbTime,
          message: cbMessage,
          consent: cbConsent,
          conversationSummary: buildSummary(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCbError(data.error || "Unable to submit callback request.");
      } else {
        setMode("chat");
        setCbName("");
        setCbMobile("");
        setCbMessage("");
        setCbConsent(false);
        appendMessage({
          role: "assistant",
          text: `${data.message}\nReference ID: ${data.referenceId}`,
          showQuickActions: true,
        });
      }
    } catch {
      setCbError("Network error. Please try again.");
    } finally {
      setCbSubmitting(false);
    }
  };

  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnqError("");
    setEnqSubmitting(true);
    try {
      const res = await fetch("/api/chatbot/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: enqName,
          mobileNumber: enqMobile,
          email: enqEmail,
          courseTitle: enqCourse,
          enquiryCategory: enqCategory,
          message: enqMessage,
          conversationSummary: buildSummary(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setEnqError(data.error || "Unable to submit enquiry.");
      } else {
        setMode("chat");
        setEnqName("");
        setEnqMobile("");
        setEnqEmail("");
        setEnqMessage("");
        appendMessage({
          role: "assistant",
          text: data.message,
          showQuickActions: true,
        });
      }
    } catch {
      setEnqError("Network error. Please try again.");
    } finally {
      setEnqSubmitting(false);
    }
  };

  const coursesList = kb?.courses ?? [];

  return (
    <>
      <AnimatePresence>
        {(!isOpen || isMinimised) && (
          <motion.button
            type="button"
            aria-label="Open Srikara AI Assistant"
            initial={prefersReduced ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReduced ? undefined : { scale: 0.8, opacity: 0 }}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            onClick={() => {
              setIsOpen(true);
              setIsMinimised(false);
            }}
            className="fixed bottom-16 right-4 z-[65] flex h-14 w-14 items-center justify-center gap-2.5 rounded-full border-t-2 border-[#B90012] bg-[#111111] text-white shadow-[0_12px_28px_-8px_rgba(17,17,17,0.55)] transition-colors hover:bg-[#1E1E1E] lg:bottom-6 lg:right-6 lg:h-12 lg:w-auto lg:rounded-xl lg:pl-3 lg:pr-4 cursor-pointer"
          >
            <span className="relative flex">
              <MessageSquare className="h-6 w-6 lg:h-5 lg:w-5" />
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#111111] bg-[#22C55E]"
              />
            </span>
            <span className="hidden text-sm font-semibold lg:inline">
              Ask Admissions
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && !isMinimised && (
          <motion.section
            role="dialog"
            aria-label="Srikara AI Assistant"
            initial={
              prefersReduced ? false : { opacity: 0, y: 20, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? undefined : { opacity: 0, y: 20, scale: 0.96 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-2 z-[70] flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white font-sans shadow-[0_24px_64px_-14px_rgba(17,17,17,0.32)] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(600px,calc(100dvh-3rem))] sm:w-[390px]"
          >
            <ChatbotHeader
              lang={lang}
              onToggleLang={() => setLang(lang === "en" ? "ta" : "en")}
              onReset={resetChat}
              onMinimise={() => setIsMinimised(true)}
              onClose={() => setIsOpen(false)}
            />

            <div
              ref={scrollRef}
              className="chat-scroll min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-[#F7F6F3] p-3.5"
            >
              <ChatMessageList
                messages={messages}
                kb={kb}
                onQuickAction={handleQuickAction}
                onSelectEnquiryCourse={(title) => {
                  setEnqCourse(title);
                  setMode("enquiry");
                }}
                onSelectDemoCourse={(title) => {
                  setDemoCourse(title);
                  setMode("demo");
                }}
              />

              {isTyping && (
                <div
                  role="status"
                  aria-label="Assistant is typing"
                  className="ml-9 inline-flex items-center gap-1 rounded-2xl rounded-tl-md border border-[#E8E8E8] bg-white px-3.5 py-3"
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="chat-typing-dot h-1.5 w-1.5 rounded-full bg-[#999999]"
                      style={{ animationDelay: `${i * 0.16}s` }}
                    />
                  ))}
                </div>
              )}

              {mode === "counselling" && (
                <CounsellingFlow
                  step={cStep}
                  onSelectArea={(opt) => {
                    setCArea(opt);
                    setCStep(1);
                  }}
                  onSelectBackground={(opt) => {
                    setCBg(opt);
                    setCStep(2);
                  }}
                  onSelectProfile={(opt) => {
                    setCProfile(opt);
                    setCStep(3);
                  }}
                  onComplete={completeCounselling}
                  onCancel={() => setMode("chat")}
                />
              )}

              {mode === "demo" && (
                <DemoBookingFlow
                  coursesList={coursesList}
                  demoName={demoName}
                  setDemoName={setDemoName}
                  demoMobile={demoMobile}
                  setDemoMobile={setDemoMobile}
                  demoEmail={demoEmail}
                  setDemoEmail={setDemoEmail}
                  demoCourse={demoCourse}
                  setDemoCourse={setDemoCourse}
                  demoMode={demoMode}
                  setDemoMode={setDemoMode}
                  demoDate={demoDate}
                  setDemoDate={setDemoDate}
                  demoSlots={demoSlots}
                  demoSlotNotice={demoSlotNotice}
                  demoSelectedSlot={demoSelectedSlot}
                  setDemoSelectedSlot={setDemoSelectedSlot}
                  demoLoadingSlots={demoLoadingSlots}
                  demoSubmitting={demoSubmitting}
                  demoError={demoError}
                  demoConfirmedRef={demoConfirmedRef}
                  onSubmit={submitDemoBooking}
                  onCancel={() => setMode("chat")}
                />
              )}

              {mode === "callback" && (
                <CallbackFlow
                  coursesList={coursesList}
                  cbName={cbName}
                  setCbName={setCbName}
                  cbMobile={cbMobile}
                  setCbMobile={setCbMobile}
                  cbCourse={cbCourse}
                  setCbCourse={setCbCourse}
                  cbDate={cbDate}
                  setCbDate={setCbDate}
                  cbTime={cbTime}
                  setCbTime={setCbTime}
                  cbMessage={cbMessage}
                  setCbMessage={setCbMessage}
                  cbConsent={cbConsent}
                  setCbConsent={setCbConsent}
                  cbSubmitting={cbSubmitting}
                  cbError={cbError}
                  onSubmit={submitCallback}
                  onCancel={() => setMode("chat")}
                />
              )}

              {mode === "enquiry" && (
                <EnquiryFlow
                  coursesList={coursesList}
                  enqName={enqName}
                  setEnqName={setEnqName}
                  enqMobile={enqMobile}
                  setEnqMobile={setEnqMobile}
                  enqEmail={enqEmail}
                  setEnqEmail={setEnqEmail}
                  enqCategory={enqCategory}
                  setEnqCategory={setEnqCategory}
                  enqCourse={enqCourse}
                  setEnqCourse={setEnqCourse}
                  enqMessage={enqMessage}
                  setEnqMessage={setEnqMessage}
                  enqSubmitting={enqSubmitting}
                  enqError={enqError}
                  onSubmit={submitEnquiry}
                  onCancel={() => setMode("chat")}
                />
              )}

              {demoConfirmedRef && mode === "chat" && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    onClick={() => setMode("demo")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-3 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#B90012] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                    <span>Change Demo Booking ({demoConfirmedRef})</span>
                  </button>
                </div>
              )}
            </div>

            <form
              onSubmit={handleSendChat}
              className="relative z-10 shrink-0 border-t border-[#E5E5E5] bg-white px-3 pb-2.5 pt-3 shadow-[0_-8px_16px_-12px_rgba(17,17,17,0.25)]"
            >
              <div className="flex items-center gap-1 rounded-xl border border-[#E0E0E0] bg-white pl-3.5 pr-1 transition-colors focus-within:border-[#111111]">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "ta"
                    ? "உங்கள் கேள்வியை தமிழில் அல்லது ஆங்கிலத்தில் கேளுங்கள்..."
                    : "Ask about courses, demos, or admissions..."
                }
                aria-label="Message Srikara AI Assistant"
                className="min-w-0 flex-1 bg-transparent py-2.5 text-[12.5px] text-[#111111] placeholder:text-[#8A8A8A] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={isTyping || !input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B90012] text-white transition-colors hover:bg-[#8F0010] disabled:bg-[#E5E5E5] disabled:text-[#999999] cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
              </div>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-[10.5px] text-[#888888]">
                <span>Prefer to talk?</span>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-semibold text-[#292929] hover:text-[#B90012]"
                >
                  <Phone className="h-3 w-3" />
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
