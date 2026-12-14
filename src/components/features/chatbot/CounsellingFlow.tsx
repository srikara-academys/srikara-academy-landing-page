"use client";

interface CounsellingFlowProps {
  step: number;
  onSelectArea: (area: string) => void;
  onSelectBackground: (bg: string) => void;
  onSelectProfile: (profile: string) => void;
  onComplete: (learningMode: string) => void;
  onCancel: () => void;
}

const INTEREST_AREAS = [
  "Accounting, Finance & Taxation",
  "Programming & Technology",
  "AI & Data Analytics",
  "Digital Marketing & Creative UX/UI",
  "Office Skills & Career Readiness",
];

const BACKGROUNDS = [
  "Commerce / Finance (B.Com, M.Com, BBA)",
  "Engineering / CS / IT",
  "Any Arts & Science Degree",
  "Non-Tech / Business Background",
];

const PROFILES = [
  "College Student",
  "Fresher / Recent Graduate",
  "Working Professional",
  "Career Changer",
];

const LEARNING_MODES = [
  "Classroom (Gandhipuram, Coimbatore)",
  "Live Online",
  "Hybrid (Classroom + Online)",
];

export function CounsellingFlow({
  step,
  onSelectArea,
  onSelectBackground,
  onSelectProfile,
  onComplete,
  onCancel,
}: CounsellingFlowProps) {
  return (
    <div className="rounded-2xl border border-[#B90012]/25 bg-white p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B90012]">
          Course Counselling · Step {step + 1}/4
        </span>
        <button
          type="button"
          onClick={onCancel}
          className="text-[11px] font-semibold text-[#666666] hover:text-[#111111] cursor-pointer"
        >
          Cancel
        </button>
      </div>

      {step === 0 && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#111111]">
            1. Which subject or career area interests you?
          </p>
          {INTEREST_AREAS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onSelectArea(opt)}
              className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#111111]">
            2. What is your current education or professional background?
          </p>
          {BACKGROUNDS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onSelectBackground(opt)}
              className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#111111]">
            3. Are you a student, fresher, working professional or career
            changer?
          </p>
          {PROFILES.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onSelectProfile(opt)}
              className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#111111]">
            4. What is your preferred learning mode?
          </p>
          {LEARNING_MODES.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onComplete(opt)}
              className="block w-full rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2 text-left text-xs font-semibold text-[#111111] hover:border-[#B90012] hover:bg-white cursor-pointer"
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
