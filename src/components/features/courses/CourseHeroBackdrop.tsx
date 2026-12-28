"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Theme detection                                                           */
/* -------------------------------------------------------------------------- */

export type CourseTheme =
  | "java"
  | "python"
  | "pybasics"
  | "web"
  | "dsa"
  | "genai"
  | "ml"
  | "datascience"
  | "excel"
  | "analytics"
  | "payroll"
  | "zoho"
  | "accounting"
  | "gst"
  | "finance"
  | "marketing"
  | "design"
  | "office"
  | "career"
  | "general";

const THEME_RULES: { theme: CourseTheme; pattern: RegExp }[] = [
  { theme: "java", pattern: /\bjava\b(?!\s*script).*full\s*stack|full\s*stack.*\bjava\b(?!\s*script)/i },
  { theme: "python", pattern: /python.*full\s*stack|full\s*stack.*python/i },
  { theme: "web", pattern: /full\s*stack|web\s*dev/i },
  { theme: "dsa", pattern: /data\s*structure|algorithm|\bdsa\b/i },
  { theme: "genai", pattern: /genai|gen\s*ai|agentic|\bllm\b|prompt/i },
  { theme: "ml", pattern: /machine\s*learning|\bml\b|artificial\s*intelligence/i },
  { theme: "datascience", pattern: /data\s*science/i },
  { theme: "pybasics", pattern: /python/i },
  { theme: "excel", pattern: /excel|spreadsheet/i },
  { theme: "analytics", pattern: /analytics|power\s*bi|data\s*analy/i },
  { theme: "payroll", pattern: /payroll|\bpf\b|\besi\b/i },
  { theme: "zoho", pattern: /zoho/i },
  { theme: "accounting", pattern: /tally|accounting|book\s*keeping/i },
  { theme: "gst", pattern: /\bgst\b|tax/i },
  { theme: "finance", pattern: /financ|\bmis\b|stock|invest|fund/i },
  { theme: "marketing", pattern: /marketing|\bseo\b|advertis|social\s*media/i },
  { theme: "design", pattern: /\bux\b|\bui\b|design|figma/i },
  { theme: "office", pattern: /\bword\b|powerpoint|\boffice\b/i },
  { theme: "career", pattern: /communication|job\s*readiness|interview|resume|soft\s*skill/i },
];

export function detectCourseTheme(input: {
  title: string;
  slug: string;
  category?: string;
}): CourseTheme {
  const primary = `${input.title} ${input.slug.replace(/-/g, " ")}`;
  const hit = THEME_RULES.find((r) => r.pattern.test(primary));
  if (hit) return hit.theme;
  if (input.category) {
    const byCat = THEME_RULES.find((r) => r.pattern.test(input.category!));
    if (byCat) return byCat.theme;
  }
  return "general";
}

const THEME_PHOTO: Record<CourseTheme, string> = {
  java: "/images/cat-technology.jpg",
  python: "/images/cat-technology.jpg",
  pybasics: "/images/cat-technology.jpg",
  web: "/images/cat-technology.jpg",
  dsa: "/images/cat-technology.jpg",
  genai: "/images/cat-ai-ml.jpg",
  ml: "/images/cat-ai-ml.jpg",
  datascience: "/images/cat-ai-ml.jpg",
  excel: "/images/cat-data-analytics.jpg",
  analytics: "/images/cat-data-analytics.jpg",
  payroll: "/images/cat-accounting-finance.jpg",
  zoho: "/images/cat-accounting-finance.jpg",
  accounting: "/images/cat-accounting-finance.jpg",
  gst: "/images/cat-accounting-finance.jpg",
  finance: "/images/cat-accounting-finance.jpg",
  marketing: "/images/cat-digital-marketing.jpg",
  design: "/images/cat-digital-marketing.jpg",
  office: "/images/facility-classroom.jpg",
  career: "/images/career-mentoring.jpg",
  general: "/images/facility-lab.jpg",
};

/* -------------------------------------------------------------------------- */
/*  Background photo layer                                                    */
/* -------------------------------------------------------------------------- */

/** Full-bleed, course-related photo under an ink overlay. Place inside a
 *  `relative overflow-hidden` hero. */
export function CourseHeroPhoto({ theme }: { theme: CourseTheme }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Image
        src={THEME_PHOTO[theme]}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center saturate-[0.8]"
      />
      {/* legibility: solid ink on mobile, left-weighted ink on desktop */}
      <div className="absolute inset-0 bg-[#111111]/[0.86] lg:bg-transparent lg:bg-[linear-gradient(90deg,#111111_0%,rgba(17,17,17,0.95)_38%,rgba(17,17,17,0.78)_62%,rgba(17,17,17,0.62)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,#111111,transparent)]" />
      <div className="course-hero-grid absolute inset-0 opacity-60" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Artefacts                                                                 */
/* -------------------------------------------------------------------------- */

type Lang = "java" | "python" | "js";

const KEYWORDS: Record<Lang, Set<string>> = {
  java: new Set("public private final class return new int if else while for static void import package extends implements".split(" ")),
  python: new Set("from import def return async await with as for in if else elif class print lambda".split(" ")),
  js: new Set("export function const let return import from if else".split(" ")),
};

const TOKEN_RE =
  /(\/\/.*$|#.*$|f?"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@\w+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b(?=\s*\()|\b[A-Za-z_]\w*\b)/g;

function highlight(line: string, lang: Lang): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(TOKEN_RE)) {
    const tok = m[0];
    const idx = m.index ?? 0;
    if (idx > last) out.push(line.slice(last, idx));
    let cls = "";
    if ((lang !== "python" && tok.startsWith("//")) || (lang === "python" && tok.startsWith("#")))
      cls = "text-[#6E6E78] italic";
    else if (/^f?["']/.test(tok)) cls = "text-[#E9C46A]";
    else if (tok.startsWith("@")) cls = "text-[#F2B400]";
    else if (/^\d/.test(tok)) cls = "text-[#C3A6FF]";
    else if (KEYWORDS[lang].has(tok)) cls = "text-[#FF8A80]";
    else if (/^[A-Z]/.test(tok)) cls = "text-[#7FC8F8]";
    else if (line.slice(idx + tok.length).trimStart().startsWith("(")) cls = "text-[#9FE0B0]";
    out.push(
      cls ? (
        <span key={k++} className={cls}>
          {tok}
        </span>
      ) : (
        tok
      )
    );
    last = idx + tok.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

const CODE: Partial<Record<CourseTheme, { file: string; lang: Lang; logo: string; lines: string[] }>> = {
  java: {
    file: "CourseController.java",
    lang: "java",
    logo: "/images/tools/spring.svg",
    lines: [
      "@RestController",
      '@RequestMapping("/api/courses")',
      "public class CourseController {",
      "  private final CourseService service;",
      "",
      '  @GetMapping("/{id}")',
      "  public ResponseEntity<CourseDto> get(",
      "      @PathVariable Long id) {",
      "    return ResponseEntity.ok(service.findById(id));",
      "  }",
      "}",
    ],
  },
  python: {
    file: "main.py",
    lang: "python",
    logo: "/images/tools/fastapi.svg",
    lines: [
      "from fastapi import FastAPI",
      "from .models import Course",
      "",
      "app = FastAPI()",
      "",
      '@app.get("/courses/{course_id}")',
      "async def read_course(course_id: int):",
      "    course = await Course.get(id=course_id)",
      '    return {"title": course.title,',
      '            "seats": course.seats}',
    ],
  },
  pybasics: {
    file: "expense_analyzer.py",
    lang: "python",
    logo: "/images/tools/python.svg",
    lines: [
      "import csv",
      "from collections import defaultdict",
      "",
      "totals = defaultdict(float)",
      'with open("expenses.csv") as f:',
      "    for row in csv.DictReader(f):",
      '        totals[row["category"]] += float(row["amount"])',
      "",
      "for name, amount in sorted(totals.items()):",
      '    print(f"{name:<12} Rs.{amount:,.2f}")',
    ],
  },
  web: {
    file: "CourseCard.jsx",
    lang: "js",
    logo: "/images/tools/react.svg",
    lines: [
      "export function CourseCard({ course }) {",
      "  const [saved, setSaved] = useState(false);",
      "",
      "  return (",
      '    <article className="card">',
      "      <h3>{course.title}</h3>",
      "      <button onClick={() => setSaved(!saved)}>",
      '        {saved ? "Saved" : "Save course"}',
      "      </button>",
      "    </article>",
      "  );",
      "}",
    ],
  },
  dsa: {
    file: "BinarySearch.java",
    lang: "java",
    logo: "/images/tools/java.svg",
    lines: [
      "static int search(int[] a, int key) {",
      "  int lo = 0, hi = a.length - 1;",
      "  while (lo <= hi) {",
      "    int mid = (lo + hi) >>> 1;",
      "    if (a[mid] == key) return mid;",
      "    if (a[mid] < key) lo = mid + 1;",
      "    else hi = mid - 1;",
      "  }",
      "  return -1;  // O(log n)",
      "}",
    ],
  },
  genai: {
    file: "rag_pipeline.py",
    lang: "python",
    logo: "/images/tools/langchain.svg",
    lines: [
      "from langchain_openai import ChatOpenAI",
      "",
      "llm = ChatOpenAI(temperature=0)",
      "retriever = store.as_retriever(k=4)",
      "",
      "def answer(question: str) -> str:",
      "    docs = retriever.invoke(question)",
      '    context = "\\n".join(d.page_content for d in docs)',
      "    return llm.invoke(",
      "        prompt.format(context=context, question=question))",
    ],
  },
  ml: {
    file: "train_model.py",
    lang: "python",
    logo: "/images/tools/scikitlearn.svg",
    lines: [
      "from sklearn.model_selection import train_test_split",
      "from sklearn.ensemble import RandomForestClassifier",
      "",
      "X_train, X_test, y_train, y_test = train_test_split(",
      "    X, y, test_size=0.2, random_state=42)",
      "",
      "model = RandomForestClassifier(n_estimators=200)",
      "model.fit(X_train, y_train)",
      'print(f"Accuracy: {model.score(X_test, y_test):.1%}")',
    ],
  },
  datascience: {
    file: "sales_analysis.ipynb",
    lang: "python",
    logo: "/images/tools/jupyter.svg",
    lines: [
      "import pandas as pd",
      "import seaborn as sns",
      "",
      'df = pd.read_csv("sales.csv", parse_dates=["date"])',
      "monthly = (df.groupby(df.date.dt.to_period(\"M\"))",
      "             .revenue.sum())",
      "",
      "sns.lineplot(data=monthly)",
      "df.describe()",
    ],
  },
};

const THEME_CHIPS: Record<CourseTheme, string[]> = {
  java: ["java", "mysql"],
  python: ["python", "postgresql"],
  pybasics: ["jupyter", "vscode"],
  web: ["javascript", "nodejs"],
  dsa: ["python", "github"],
  genai: ["openai", "python"],
  ml: ["tensorflow", "python"],
  datascience: ["pandas", "python"],
  excel: ["microsoftexcel"],
  analytics: ["powerbi", "microsoftexcel"],
  payroll: ["tally", "microsoftexcel"],
  zoho: ["zoho", "microsoftexcel"],
  accounting: ["tally", "microsoftexcel"],
  gst: ["tally", "microsoftexcel"],
  finance: ["microsoftexcel"],
  marketing: ["googleads", "meta"],
  design: ["figma", "canva"],
  office: [],
  career: [],
  general: [],
};

const chipSrc = (name: string) =>
  name === "tally" ? "/images/tools/tally.png" : `/images/tools/${name}.svg`;

function Frame({
  title,
  logo,
  dark = false,
  children,
}: {
  title: string;
  logo?: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ${
        dark ? "border-white/10 bg-[#17171A]/95" : "border-white/20 bg-white"
      }`}
    >
      <div
        className={`flex items-center gap-3 border-b px-4 py-2.5 ${
          dark ? "border-white/[0.07] bg-white/[0.03]" : "border-[#EFEDE9] bg-[#FAFAF8]"
        }`}
      >
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span
          className={`flex-1 truncate font-mono text-[11px] ${
            dark ? "text-white/55" : "text-[#7A7A7A]"
          }`}
        >
          {title}
        </span>
        {logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" className="h-4 w-4 object-contain" />
        )}
      </div>
      {children}
    </div>
  );
}

function CodeArtefact({ theme }: { theme: CourseTheme }) {
  const spec = CODE[theme]!;
  return (
    <Frame title={spec.file} logo={spec.logo} dark>
      <pre className="overflow-hidden px-4 py-4 font-mono text-[12px] leading-[1.75] text-[#E6E6E6]">
        {spec.lines.map((line, i) => (
          <div key={i} className="flex whitespace-pre">
            <span className="mr-4 inline-block w-4 shrink-0 select-none text-right text-[#4A4A52]">
              {i + 1}
            </span>
            <span>{highlight(line, spec.lang)}</span>
          </div>
        ))}
      </pre>
      <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 font-mono text-[10.5px] text-white/45">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
          Build passed
        </span>
        <span>UTF-8 · LF</span>
      </div>
    </Frame>
  );
}

function Ledger({
  title,
  logo,
  head,
  rows,
  foot,
  status,
}: {
  title: string;
  logo?: string;
  head: [string, string, string];
  rows: [string, string, string][];
  foot: [string, string, string];
  status: string;
}) {
  return (
    <Frame title={title} logo={logo}>
      <table className="w-full text-[12.5px]">
        <thead>
          <tr className="border-b border-[#EFEDE9] text-left text-[10.5px] uppercase tracking-[0.08em] text-[#8A8A8A]">
            <th className="px-4 py-2.5 font-semibold">{head[0]}</th>
            <th className="px-4 py-2.5 text-right font-semibold">{head[1]}</th>
            <th className="px-4 py-2.5 text-right font-semibold">{head[2]}</th>
          </tr>
        </thead>
        <tbody className="text-[#292929]">
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-[#F3F1EE]">
              <td className="px-4 py-2.5">{r[0]}</td>
              <td className="px-4 py-2.5 text-right font-mono tabular-nums">{r[1]}</td>
              <td className="px-4 py-2.5 text-right font-mono tabular-nums">{r[2]}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-[#FAFAF8] font-semibold text-[#111111]">
            <td className="px-4 py-3">{foot[0]}</td>
            <td className="px-4 py-3 text-right font-mono tabular-nums">{foot[1]}</td>
            <td className="px-4 py-3 text-right font-mono tabular-nums">{foot[2]}</td>
          </tr>
        </tfoot>
      </table>
      <div className="flex items-center gap-2 border-t border-[#EFEDE9] px-4 py-2.5 text-[11px] font-medium text-[#1E7B46]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#1E7B46]" />
        {status}
      </div>
    </Frame>
  );
}

function BarChart({
  values,
  labels,
  highlight = values.length - 1,
}: {
  values: number[];
  labels: string[];
  highlight?: number;
}) {
  const max = Math.max(...values);
  return (
    <div className="flex h-28 items-end gap-2.5">
      {values.map((v, i) => (
        <div key={labels[i]} className="flex flex-1 flex-col items-center gap-1.5">
          <div
            className={`w-full rounded-t-[3px] ${i === highlight ? "bg-[#B5121B]" : "bg-[#E9E6E1]"}`}
            style={{ height: `${(v / max) * 92}px` }}
          />
          <span className="text-[10px] text-[#8A8A8A]">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function Kpi({ label, value, delta }: { label: string; value: string; delta?: string }) {
  return (
    <div>
      <p className="text-[10.5px] uppercase tracking-[0.08em] text-[#8A8A8A]">{label}</p>
      <p className="mt-1 font-heading text-lg font-bold text-[#111111]">{value}</p>
      {delta && <p className="text-[11px] font-semibold text-[#1E7B46]">{delta}</p>}
    </div>
  );
}

function DashboardArtefact({
  title,
  logo,
  kpis,
  chartTitle,
  values,
  labels,
}: {
  title: string;
  logo?: string;
  kpis: { label: string; value: string; delta?: string }[];
  chartTitle: string;
  values: number[];
  labels: string[];
}) {
  return (
    <Frame title={title} logo={logo}>
      <div className="grid grid-cols-3 gap-4 border-b border-[#EFEDE9] px-5 py-4">
        {kpis.map((k) => (
          <Kpi key={k.label} {...k} />
        ))}
      </div>
      <div className="px-5 py-4">
        <p className="mb-3 text-[11px] font-semibold text-[#555555]">{chartTitle}</p>
        <BarChart values={values} labels={labels} />
      </div>
    </Frame>
  );
}

function SpreadsheetArtefact() {
  const rows = [
    ["Region", "Month", "Units", "Revenue"],
    ["North", "Oct", "1,240", "₹6,82,000"],
    ["South", "Oct", "1,615", "₹8,88,250"],
    ["West", "Oct", "980", "₹5,39,000"],
    ["North", "Nov", "1,402", "₹7,71,100"],
    ["South", "Nov", "1,788", "₹9,83,400"],
  ];
  return (
    <Frame title="Sales_MIS_FY26.xlsx" logo="/images/tools/microsoftexcel.svg">
      <div className="flex items-center gap-2 border-b border-[#EFEDE9] px-3 py-2 font-mono text-[11.5px]">
        <span className="rounded border border-[#E3E0DB] px-1.5 text-[#555555]">F3</span>
        <span className="italic text-[#8A8A8A]">fx</span>
        <span className="text-[#292929]">=SUMIFS(D:D, A:A, &quot;South&quot;)</span>
      </div>
      <table className="w-full border-collapse text-[12px]">
        <thead>
          <tr className="bg-[#F4F3F0] text-[10.5px] text-[#8A8A8A]">
            {["", "A", "B", "C", "D"].map((h) => (
              <th key={h} className="border border-[#E9E6E1] px-2 py-1 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i === 0 ? "font-semibold text-[#111111]" : "text-[#292929]"}>
              <td className="border border-[#E9E6E1] bg-[#F4F3F0] px-2 py-1.5 text-center text-[10.5px] text-[#8A8A8A]">
                {i + 1}
              </td>
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`border border-[#E9E6E1] px-2.5 py-1.5 ${j >= 2 ? "text-right tabular-nums" : ""} ${
                    i === 2 && j === 3 ? "outline outline-2 -outline-offset-2 outline-[#217346]" : ""
                  }`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between px-4 py-2.5 text-[11px] text-[#555555]">
        <span>South total</span>
        <span className="font-mono font-semibold text-[#217346]">₹18,71,650</span>
      </div>
    </Frame>
  );
}

function DesignArtefact() {
  return (
    <Frame title="EduTech App — Onboarding" logo="/images/tools/figma.svg">
      <div className="flex gap-4 bg-[#F4F3F0] p-4">
        <div className="w-[38%] space-y-1.5 text-[11px] text-[#555555]">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8A8A8A]">Layers</p>
          {["Frame · Home", "Header", "Course card", "Progress bar", "CTA button", "Tab bar"].map((l, i) => (
            <p
              key={l}
              className={`truncate rounded px-2 py-1 ${i === 2 ? "bg-[#B5121B]/10 font-semibold text-[#B5121B]" : ""}`}
            >
              {i === 0 ? "▾ " : "   "}
              {l}
            </p>
          ))}
        </div>
        <div className="mx-auto w-[150px] rounded-[18px] border-[5px] border-[#111111] bg-white p-2.5 shadow-lg">
          <div className="mb-2 h-2 w-12 rounded bg-[#E9E6E1]" />
          <div className="mb-2 rounded-md bg-[#111111] p-2">
            <div className="mb-1.5 h-1.5 w-16 rounded bg-white/70" />
            <div className="h-1.5 w-10 rounded bg-[#F2B400]" />
          </div>
          <div className="mb-2 rounded-md border-2 border-dashed border-[#B5121B] p-2">
            <div className="mb-1.5 h-10 rounded bg-[#E9E6E1]" />
            <div className="mb-1 h-1.5 w-20 rounded bg-[#C9C6C0]" />
            <div className="h-1 w-full rounded bg-[#E9E6E1]">
              <div className="h-1 w-2/3 rounded bg-[#B5121B]" />
            </div>
          </div>
          <div className="mb-2 h-6 rounded-md bg-[#B5121B]" />
          <div className="flex justify-between px-1">
            {[0, 1, 2, 3].map((d) => (
              <span key={d} className={`h-1.5 w-1.5 rounded-full ${d === 0 ? "bg-[#B5121B]" : "bg-[#C9C6C0]"}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[#EFEDE9] px-4 py-2.5 text-[11px] text-[#555555]">
        <span>Auto layout · 8pt grid</span>
        <span className="font-semibold text-[#111111]">Contrast AA ✓</span>
      </div>
    </Frame>
  );
}

function DocumentArtefact({ ppt }: { ppt: boolean }) {
  return (
    <Frame
      title={ppt ? "Quarterly_Business_Review.pptx" : "Business_Proposal.docx"}
      logo={ppt ? "/images/tools/microsoftpowerpoint.svg" : "/images/tools/microsoftword.svg"}
    >
      {ppt ? (
        <div className="bg-[#F4F3F0] p-5">
          <div className="aspect-video rounded-md bg-white p-4 shadow-sm">
            <div className="mb-1 h-2.5 w-40 rounded bg-[#111111]" />
            <div className="mb-4 h-1.5 w-24 rounded bg-[#C9C6C0]" />
            <BarChart values={[42, 55, 49, 68]} labels={["Q1", "Q2", "Q3", "Q4"]} />
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 bg-white px-8 py-6">
          <div className="h-3 w-48 rounded bg-[#111111]" />
          <div className="h-1.5 w-24 rounded bg-[#B5121B]" />
          {[100, 96, 92, 98, 60].map((w, i) => (
            <div key={i} className="h-1.5 rounded bg-[#E3E0DB]" style={{ width: `${w}%` }} />
          ))}
          <div className="h-2.5 w-36 rounded bg-[#292929] pt-2" />
          {[94, 100, 70].map((w, i) => (
            <div key={`b${i}`} className="h-1.5 rounded bg-[#E3E0DB]" style={{ width: `${w}%` }} />
          ))}
        </div>
      )}
    </Frame>
  );
}

function ResumeArtefact() {
  return (
    <Frame title="Resume_v4_final.pdf">
      <div className="space-y-4 px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-3 w-32 rounded bg-[#111111]" />
            <div className="mt-1.5 h-1.5 w-24 rounded bg-[#C9C6C0]" />
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.08em] text-[#8A8A8A]">ATS score</p>
            <p className="font-heading text-xl font-bold text-[#1E7B46]">86/100</p>
          </div>
        </div>
        {["Projects", "Experience"].map((s) => (
          <div key={s} className="space-y-1.5">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#B5121B]">{s}</p>
            <div className="h-1.5 w-full rounded bg-[#E3E0DB]" />
            <div className="h-1.5 w-11/12 rounded bg-[#E3E0DB]" />
            <div className="h-1.5 w-3/4 rounded bg-[#E3E0DB]" />
          </div>
        ))}
        <div className="flex flex-wrap gap-1.5">
          {["Communication", "Excel", "SQL", "Teamwork"].map((s) => (
            <span key={s} className="rounded-full border border-[#E3E0DB] px-2 py-0.5 text-[10.5px] text-[#555555]">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ArtefactFor({ theme }: { theme: CourseTheme }) {
  if (CODE[theme]) return <CodeArtefact theme={theme} />;
  switch (theme) {
    case "accounting":
      return (
        <Ledger
          title="Sales Voucher · No. 142"
          logo="/images/tools/tally.png"
          head={["Particulars", "Debit", "Credit"]}
          rows={[
            ["Debtors A/c", "1,18,000", ""],
            ["To Sales A/c", "", "1,00,000"],
            ["To Output CGST @ 9%", "", "9,000"],
            ["To Output SGST @ 9%", "", "9,000"],
          ]}
          foot={["Total", "1,18,000", "1,18,000"]}
          status="Voucher balanced · Posted to ledger"
        />
      );
    case "gst":
      return (
        <Ledger
          title="GSTR-3B Summary · Nov 2026"
          head={["Nature of supply", "Taxable", "Tax"]}
          rows={[
            ["Outward taxable supplies", "12,40,000", "2,23,200"],
            ["Inward supplies (RCM)", "45,000", "8,100"],
            ["Eligible ITC", "", "−1,54,600"],
          ]}
          foot={["Net tax payable", "", "76,700"]}
          status="Reconciled with GSTR-2B"
        />
      );
    case "payroll":
      return (
        <Ledger
          title="Payslip · Nov 2026 · EMP-1042"
          head={["Component", "Earnings", "Deductions"]}
          rows={[
            ["Basic + DA", "18,000", ""],
            ["HRA", "7,200", ""],
            ["Special allowance", "4,800", ""],
            ["PF (12% of ₹15,000)", "", "1,800"],
            ["Professional tax", "", "208"],
          ]}
          foot={["Net pay ₹27,992", "30,000", "2,008"]}
          status="PF ECR & challan ready"
        />
      );
    case "zoho":
      return (
        <Ledger
          title="Invoice INV-000087"
          logo="/images/tools/zoho.svg"
          head={["Item", "Qty", "Amount"]}
          rows={[
            ["Annual maintenance contract", "1", "60,000"],
            ["On-site support (hrs)", "12", "18,000"],
            ["IGST @ 18%", "", "14,040"],
          ]}
          foot={["Total (INR)", "", "92,040"]}
          status="Paid · Synced with bank feed"
        />
      );
    case "excel":
      return <SpreadsheetArtefact />;
    case "analytics":
      return (
        <DashboardArtefact
          title="Sales Performance · FY26"
          logo="/images/tools/powerbi.svg"
          kpis={[
            { label: "Revenue", value: "₹48.2L", delta: "▲ 12.4%" },
            { label: "Orders", value: "3,184", delta: "▲ 8.1%" },
            { label: "Avg. basket", value: "₹1,514" },
          ]}
          chartTitle="Monthly revenue (₹ lakh)"
          values={[31, 34, 29, 38, 41, 48]}
          labels={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]}
        />
      );
    case "finance":
      return (
        <DashboardArtefact
          title="Monthly MIS · P&L Snapshot"
          logo="/images/tools/microsoftexcel.svg"
          kpis={[
            { label: "Revenue", value: "₹1.24Cr", delta: "▲ 9.6%" },
            { label: "EBITDA", value: "18.4%", delta: "▲ 1.2 pts" },
            { label: "Cash runway", value: "14 mo" },
          ]}
          chartTitle="Net profit by quarter (₹ lakh)"
          values={[14, 17, 16, 22]}
          labels={["Q1", "Q2", "Q3", "Q4"]}
        />
      );
    case "marketing":
      return (
        <DashboardArtefact
          title="Lead Gen Campaign · Meta + Google"
          logo="/images/tools/googleanalytics.svg"
          kpis={[
            { label: "CTR", value: "3.8%", delta: "▲ 0.9 pts" },
            { label: "Cost / lead", value: "₹142", delta: "▼ 21%" },
            { label: "ROAS", value: "4.6×" },
          ]}
          chartTitle="Leads per week"
          values={[86, 102, 97, 128, 141, 167]}
          labels={["W1", "W2", "W3", "W4", "W5", "W6"]}
        />
      );
    case "design":
      return <DesignArtefact />;
    case "office":
      return <DocumentArtefact ppt={false} />;
    case "career":
      return <ResumeArtefact />;
    default:
      return null;
  }
}

/** Decorative, course-specific artefact for the hero's right side (desktop). */
export function CourseHeroArtefact({
  theme,
  title,
}: {
  theme: CourseTheme;
  title?: string;
}) {
  const reduced = useReducedMotion();
  const isPpt = theme === "office" && !!title && /powerpoint/i.test(title);
  if (theme === "general") return null;
  const artefact = isPpt ? <DocumentArtefact ppt /> : <ArtefactFor theme={theme} />;
  const chips = THEME_CHIPS[theme];

  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      className="pointer-events-none relative mx-auto w-full max-w-[470px] select-none"
    >
      <div className="course-float">{artefact}</div>
      {chips[0] && (
        <span className="course-float-delayed absolute -left-8 top-[42%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white p-3 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={chipSrc(chips[0])} alt="" className="h-full w-full object-contain" />
        </span>
      )}
      {chips[1] && (
        <span className="course-float absolute -bottom-10 right-[14%] flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white p-2.5 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={chipSrc(chips[1])} alt="" className="h-full w-full object-contain" />
        </span>
      )}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Server-component friendly wrappers (theme resolved on the client module)  */
/* -------------------------------------------------------------------------- */

export function ThemedHeroPhoto(props: { title: string; slug: string; category?: string }) {
  return <CourseHeroPhoto theme={detectCourseTheme(props)} />;
}

export function ThemedHeroArtefact(props: { title: string; slug: string; category?: string }) {
  return <CourseHeroArtefact theme={detectCourseTheme(props)} title={props.title} />;
}
