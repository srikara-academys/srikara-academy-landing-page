import {
  ClipboardCheck,
  Code2,
  Database,
  FileSpreadsheet,
  Landmark,
  LineChart,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * Maps free-text course tool names (as entered in the CMS / seed data, e.g.
 * "MySQL / PostgreSQL" or "Git & GitHub") to authentic software logos stored
 * in /public/images/tools.
 *
 * Logo sources: Devicon (MIT) full-colour marks for developer tools, Simple
 * Icons (CC0) marks filled with each brand's official colour, and the
 * public-domain TallyPrime mark from Wikimedia Commons.
 *
 * Tools that are not a branded product (SQL, GST portal workflows, templates,
 * generic "AI tools") fall back to a concept icon rather than a fake logo.
 */

export interface ToolLogo {
  name: string;
  src: string;
}

export interface ResolvedTool {
  label: string;
  category: string;
  logos: ToolLogo[];
  fallbackIcon: LucideIcon | null;
}

interface LogoRule {
  pattern: RegExp;
  name: string;
  src: string;
  category: string;
}

const LOGO_DIR = "/images/tools";

// Order matters only for categories; logos are ordered by where they appear
// in the tool string. "javascript" must be tested before "java".
const LOGO_RULES: LogoRule[] = [
  { pattern: /javascript|\bjs\b/i, name: "JavaScript", src: "javascript.svg", category: "Language" },
  { pattern: /\bjava\b(?!\s*script)/i, name: "Java", src: "java.svg", category: "Language" },
  { pattern: /spring/i, name: "Spring Boot", src: "spring.svg", category: "Backend Framework" },
  { pattern: /mysql/i, name: "MySQL", src: "mysql.svg", category: "Database" },
  { pattern: /postgres/i, name: "PostgreSQL", src: "postgresql.svg", category: "Database" },
  { pattern: /html/i, name: "HTML5", src: "html5.svg", category: "Web Foundations" },
  { pattern: /css/i, name: "CSS3", src: "css3.svg", category: "Web Foundations" },
  { pattern: /react/i, name: "React", src: "react.svg", category: "Frontend Library" },
  { pattern: /github/i, name: "GitHub", src: "github.svg", category: "Version Control" },
  { pattern: /\bgit\b/i, name: "Git", src: "git.svg", category: "Version Control" },
  { pattern: /node(\.js|js)?\b/i, name: "Node.js", src: "nodejs.svg", category: "Runtime" },
  { pattern: /express/i, name: "Express", src: "express.svg", category: "Backend Framework" },
  { pattern: /postman/i, name: "Postman", src: "postman.svg", category: "API Testing" },
  { pattern: /pandas/i, name: "Pandas", src: "pandas.svg", category: "Data Analysis" },
  { pattern: /numpy/i, name: "NumPy", src: "numpy.svg", category: "Numerical Computing" },
  { pattern: /python/i, name: "Python", src: "python.svg", category: "Language" },
  { pattern: /django/i, name: "Django", src: "django.svg", category: "Web Framework" },
  { pattern: /fastapi/i, name: "FastAPI", src: "fastapi.svg", category: "Web Framework" },
  { pattern: /vs\s?code/i, name: "VS Code", src: "vscode.svg", category: "Code Editor" },
  { pattern: /jupyter/i, name: "Jupyter", src: "jupyter.svg", category: "Notebooks" },
  { pattern: /matplotlib|seaborn/i, name: "Matplotlib", src: "matplotlib.svg", category: "Visualisation" },
  { pattern: /scikit/i, name: "scikit-learn", src: "scikitlearn.svg", category: "Machine Learning" },
  { pattern: /tensorflow/i, name: "TensorFlow", src: "tensorflow.svg", category: "Deep Learning" },
  { pattern: /pytorch/i, name: "PyTorch", src: "pytorch.svg", category: "Deep Learning" },
  { pattern: /openai/i, name: "OpenAI", src: "openai.svg", category: "LLM Platform" },
  { pattern: /gemini/i, name: "Google Gemini", src: "googlegemini.svg", category: "LLM Platform" },
  { pattern: /langchain/i, name: "LangChain", src: "langchain.svg", category: "Agent Framework" },
  { pattern: /leetcode(?!-style)/i, name: "LeetCode", src: "leetcode.svg", category: "Coding Practice" },
  { pattern: /power\s?bi/i, name: "Power BI", src: "powerbi.svg", category: "Business Intelligence" },
  { pattern: /excel|power\s?query|pivot/i, name: "Microsoft Excel", src: "microsoftexcel.svg", category: "Spreadsheets" },
  { pattern: /microsoft word|\bms word\b/i, name: "Microsoft Word", src: "microsoftword.svg", category: "Documents" },
  { pattern: /powerpoint/i, name: "Microsoft PowerPoint", src: "microsoftpowerpoint.svg", category: "Presentations" },
  { pattern: /tally/i, name: "TallyPrime", src: "tally.png", category: "Accounting Software" },
  { pattern: /zoho/i, name: "Zoho", src: "zoho.svg", category: "Cloud Accounting" },
  { pattern: /google ads/i, name: "Google Ads", src: "googleads.svg", category: "Paid Search" },
  { pattern: /\bmeta\b/i, name: "Meta", src: "meta.svg", category: "Social Advertising" },
  { pattern: /google analytics|\bga4\b/i, name: "Google Analytics", src: "googleanalytics.svg", category: "Web Analytics" },
  { pattern: /search console/i, name: "Search Console", src: "googlesearchconsole.svg", category: "SEO" },
  { pattern: /hubspot/i, name: "HubSpot", src: "hubspot.svg", category: "CRM" },
  { pattern: /figma|figjam/i, name: "Figma", src: "figma.svg", category: "UI Design" },
  { pattern: /wordpress/i, name: "WordPress", src: "wordpress.svg", category: "CMS" },
  { pattern: /elementor/i, name: "Elementor", src: "elementor.svg", category: "Page Builder" },
  { pattern: /adobe|photoshop/i, name: "Adobe Photoshop", src: "photoshop.svg", category: "Visual Design" },
  { pattern: /canva/i, name: "Canva", src: "canva.svg", category: "Visual Design" },
];

interface ConceptRule {
  pattern: RegExp;
  icon: LucideIcon;
  category: string;
}

const CONCEPT_RULES: ConceptRule[] = [
  { pattern: /\bsql\b|vector|database/i, icon: Database, category: "Data & Queries" },
  { pattern: /gst|epfo|esic|portal|utility/i, icon: Landmark, category: "Statutory Compliance" },
  { pattern: /\bai\b|llm|prompt|notebooklm|assistant/i, icon: Sparkles, category: "AI Tools" },
  { pattern: /screener|market/i, icon: LineChart, category: "Market Research" },
  { pattern: /practice|coding|drill/i, icon: Code2, category: "Coding Practice" },
  { pattern: /checklist|rubric|guide|interview|resume|linkedin/i, icon: ClipboardCheck, category: "Career Toolkit" },
  { pattern: /template|model|planner|framework/i, icon: FileSpreadsheet, category: "Templates" },
];

/** Category label overrides when the tool string adds meaning to the logo. */
function refineCategory(label: string, base: string): string {
  if (/figjam/i.test(label)) return "Whiteboarding";
  if (/payroll/i.test(label)) return "Payroll";
  if (/gst/i.test(label)) return "GST Accounting";
  if (/\bai\b/i.test(label) && base === "Spreadsheets") return "AI Spreadsheets";
  if (/react/i.test(label) && /javascript/i.test(label)) return "Frontend";
  if (/mysql/i.test(label) && /postgres/i.test(label)) return "Relational Databases";
  if (/html/i.test(label) && /css/i.test(label)) return "Web Foundations";
  if (/git/i.test(label) && /github/i.test(label)) return "Version Control";
  if (/java/i.test(label) && /python/i.test(label)) return "Languages";
  return base;
}

export function resolveTool(label: string): ResolvedTool {
  const matches = LOGO_RULES.map((rule) => {
    const m = rule.pattern.exec(label);
    return m ? { rule, index: m.index } : null;
  })
    .filter((x): x is { rule: LogoRule; index: number } => x !== null)
    .sort((a, b) => a.index - b.index);

  // De-duplicate logos sharing the same file (e.g. "Excel" + "PivotCharts").
  const seen = new Set<string>();
  const logos: ToolLogo[] = [];
  for (const { rule } of matches) {
    if (seen.has(rule.src)) continue;
    seen.add(rule.src);
    logos.push({ name: rule.name, src: `${LOGO_DIR}/${rule.src}` });
  }

  if (logos.length > 0) {
    return {
      label,
      category: refineCategory(label, matches[0].rule.category),
      logos: logos.slice(0, 2),
      fallbackIcon: null,
    };
  }

  const concept = CONCEPT_RULES.find((r) => r.pattern.test(label));
  return {
    label,
    category: concept?.category ?? "Industry Tool",
    logos: [],
    fallbackIcon: concept?.icon ?? Wrench,
  };
}

/* -------------------------------------------------------------------------- */
/*  Fallback stacks                                                           */
/* -------------------------------------------------------------------------- */

// Standard stacks per programme, mirroring the seed curriculum. Used only when
// a course record's own tool list has nothing that maps to a real logo (for
// example a CMS/Sheets placeholder such as "Industry Tools"). Ordered from
// most to least specific.
const PROGRAMME_STACKS: { pattern: RegExp; tools: string[] }[] = [
  {
    pattern: /java\s*full\s*stack/i,
    tools: ["Java", "Spring Boot", "MySQL / PostgreSQL", "HTML5 & CSS3", "JavaScript / React", "Git & GitHub", "Postman"],
  },
  {
    pattern: /python\s*full\s*stack/i,
    tools: ["Python 3", "Django / FastAPI", "PostgreSQL", "HTML/CSS/JavaScript", "Git", "OpenAI / Gemini APIs"],
  },
  {
    pattern: /full\s*stack|web\s*development/i,
    tools: ["HTML5 & CSS3", "JavaScript", "React", "Node.js / Express", "SQL", "Git & GitHub"],
  },
  { pattern: /data\s*structure|algorithm|\bdsa\b/i, tools: ["Java / Python", "VS Code", "Git & GitHub"] },
  {
    pattern: /data\s*analytics/i,
    tools: ["Microsoft Excel", "SQL", "Python (Pandas & NumPy)", "Power BI", "AI Analytics Assistants"],
  },
  {
    pattern: /data\s*science/i,
    tools: ["Python", "Pandas", "Matplotlib / Seaborn", "Scikit-Learn", "SQL", "Jupyter"],
  },
  {
    pattern: /machine\s*learning|\bai\s*(and|&)\s*ml\b/i,
    tools: ["Python", "Scikit-Learn", "TensorFlow / PyTorch Basics", "NumPy", "Jupyter"],
  },
  { pattern: /genai|agentic/i, tools: ["Python", "OpenAI / Gemini APIs", "LangChain / Agent Frameworks", "Vector Databases"] },
  { pattern: /python/i, tools: ["Python 3", "VS Code", "Jupyter Notebook"] },
  { pattern: /zoho/i, tools: ["Zoho Books", "Zoho Inventory Concepts", "Microsoft Excel"] },
  { pattern: /payroll/i, tools: ["Excel Payroll Models", "Tally Payroll", "EPFO/ESIC Workflow Templates"] },
  { pattern: /tally/i, tools: ["Tally Prime", "GST Portal Workflows", "Microsoft Excel"] },
  { pattern: /\bgst\b/i, tools: ["Tally Prime GST", "GST Portal Workflows", "Excel Reconciliation Templates"] },
  { pattern: /excel/i, tools: ["Microsoft Excel", "Power Query", "PivotCharts"] },
  {
    pattern: /digital\s*marketing/i,
    tools: ["Google Ads", "Meta Ads Manager", "Google Analytics 4", "Search Console", "Canva", "WordPress"],
  },
  { pattern: /ux|ui\s*design/i, tools: ["Figma", "FigJam", "WordPress / Elementor", "Adobe / Canva Visual Tools"] },
  { pattern: /powerpoint/i, tools: ["Microsoft PowerPoint"] },
  { pattern: /\bword\b/i, tools: ["Microsoft Word"] },
];

const PLACEHOLDER_TOOL = /^(industry\s*tools?|tools?|tbd|n\/a)$/i;

/**
 * The tool list to display for a course: its own tools when at least one maps
 * to a real logo, otherwise the programme's standard stack (inferred from the
 * title/slug) plus any non-placeholder tools from the record.
 */
export function effectiveTools(course: {
  title: string;
  slug: string;
  tools: string[];
}): string[] {
  const own = course.tools.filter((t) => t.trim().length > 0);
  if (own.some((t) => resolveTool(t).logos.length > 0)) return own;

  const haystack = `${course.title} ${course.slug.replace(/-/g, " ")}`;
  const stack = PROGRAMME_STACKS.find((s) => s.pattern.test(haystack));
  if (!stack) return own.filter((t) => !PLACEHOLDER_TOOL.test(t.trim()));

  const extras = own.filter(
    (t) => !PLACEHOLDER_TOOL.test(t.trim()) && !stack.tools.includes(t)
  );
  return [...stack.tools, ...extras];
}

/** Unique logos across a course's tools, for compact "tech stack" rows. */
export function collectStackLogos(tools: string[], limit = 7): ToolLogo[] {
  const resolved = tools.map((t) => resolveTool(t).logos);
  const seen = new Set<string>();
  const out: ToolLogo[] = [];
  const take = (logo: ToolLogo | undefined) => {
    if (!logo || seen.has(logo.src) || out.length >= limit) return;
    seen.add(logo.src);
    out.push(logo);
  };
  // First pass: one primary logo per tool so every tool is represented;
  // second pass: fill remaining slots with secondary logos.
  resolved.forEach((logos) => take(logos[0]));
  resolved.forEach((logos) => logos.slice(1).forEach(take));
  return out;
}
