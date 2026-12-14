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

export function ChatbotHeader({
  lang,
  onToggleLang,
  onReset,
  onMinimise,
  onClose,
}: ChatbotHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-2 bg-[#B90012] px-4 py-3 text-white">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-xs">
          <Image
            src="/brand/srikara-shield.png"
            alt="Srikara Academy"
            width={32}
            height={32}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-sm font-extrabold leading-tight">
            Srikara AI Assistant
          </h2>
          <p className="flex items-center gap-1.5 text-[11px] text-white/90">
            <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
            <span>Online · Admissions Counsellor</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onToggleLang}
          title="Switch Language (English / Tamil)"
          className="rounded-lg bg-white/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-white/25 cursor-pointer"
        >
          {lang === "en" ? "தமிழ்" : "EN"}
        </button>
        <button
          type="button"
          aria-label="Reset conversation"
          onClick={onReset}
          className="rounded-lg p-1.5 text-white/85 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Minimise chat"
          onClick={onMinimise}
          className="rounded-lg p-1.5 text-white/85 hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Close chat"
          onClick={onClose}
          className="rounded-lg p-1.5 text-white/85 hover:bg-[#8F0010] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
