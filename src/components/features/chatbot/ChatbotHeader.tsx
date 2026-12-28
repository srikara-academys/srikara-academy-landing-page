"use client";

import Image from "next/image";
import { Minus, RotateCcw, X } from "lucide-react";

interface ChatbotHeaderProps {
  lang: "en" | "ta";
  onToggleLang: () => void;
  onReset: () => void;
  onMinimise: () => void;
  onClose: () => void;
}

const iconButton =
  "flex h-7 w-7 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F2B400] cursor-pointer";

const LANGS = [
  { value: "en", short: "EN", label: "English" },
  { value: "ta", short: "த", label: "Tamil (தமிழ்)" },
] as const;

export function ChatbotHeader({
  lang,
  onToggleLang,
  onReset,
  onMinimise,
  onClose,
}: ChatbotHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-2 border-t-[3px] border-[#B90012] bg-[#111111] py-2.5 pl-3.5 pr-2 text-white">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="relative shrink-0">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white p-1">
            <Image
              src="/brand/srikara-shield.png"
              alt="Srikara Academy"
              width={28}
              height={28}
              className="h-full w-full object-contain"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#111111] bg-[#22C55E]"
          />
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold leading-tight tracking-tight">
            Srikara Admissions
          </h2>
          <p className="mt-0.5 truncate text-[11px] leading-tight text-white/60">
            Online · Replies instantly
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-0.5">
        {/* Reply language: compact segmented control */}
        <div
          role="group"
          aria-label="Reply language"
          className="mr-0.5 inline-flex rounded-md bg-white/[0.08] p-0.5 text-[10.5px]"
        >
          {LANGS.map(({ value, short, label }) => {
            const active = lang === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                title={`Reply in ${label}`}
                onClick={() => {
                  if (!active) onToggleLang();
                }}
                className={`rounded-[5px] px-1.5 py-0.5 font-semibold min-w-[24px] leading-5 transition-colors cursor-pointer ${
                  active ? "bg-white text-[#111111]" : "text-white/65 hover:text-white"
                }`}
              >
                {short}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Reset conversation"
          title="Start over"
          onClick={onReset}
          className={iconButton}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Minimise chat"
          title="Minimise"
          onClick={onMinimise}
          className={iconButton}
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Close chat"
          title="Close"
          onClick={onClose}
          className={iconButton}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
