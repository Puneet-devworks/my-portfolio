import { Code2, Cpu, Database, Layers, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

interface SkillsSectionProps {
  hudMode: boolean;
}

interface TechLogoItem {
  id: string;
  label: string;
}

const TECH_MARQUEE_ITEMS: TechLogoItem[] = [
  { id: "ai", label: "Python / LangGraph" },
  { id: "agentic", label: "RAG / MCP" },
  { id: "react", label: "React" },
  { id: "nextjs", label: "Next.js" },
  { id: "ts", label: "TypeScript" },
  { id: "tailwind", label: "Tailwind" },
  { id: "sap", label: "SAP UI5 / Fiori" },
  { id: "node", label: "Node.js / Express" },
  { id: "java", label: "Java" },
  { id: "spring", label: "Spring Boot" },
  { id: "dotnet", label: ".NET / FastAPI" },
  { id: "aws", label: "AWS / Docker" },
  { id: "sql", label: "PostgreSQL / pgvector" },
  { id: "mongo", label: "MongoDB / Redis" },
  { id: "cicd", label: "Kafka / Temporal / OIDC" },
];

function TechLogoSvg({ id }: { id: string }) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-400" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.6" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.6" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.6" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
      );
    case "nextjs":
      return (
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-bold text-slate-950">
          N
        </span>
      );
    case "ts":
      return (
        <span className="flex h-4 w-4 items-center justify-center rounded bg-blue-500 text-[8px] font-extrabold text-white">
          TS
        </span>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan-400" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.5 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.5 12 7 12Z" />
        </svg>
      );
    case "sap":
      return (
        <svg viewBox="0 0 36 18" className="h-4 w-7" aria-hidden="true">
          <polygon points="0,0 36,0 28,18 0,18" fill="#008FD3" />
          <text x="4" y="12.5" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="Arial, sans-serif">
            SAP
          </text>
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-400" fill="none" aria-hidden="true">
          <path d="m12 2 8.5 4.8v10.4L12 22l-8.5-4.8V6.8L12 2Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-orange-400" fill="none" aria-hidden="true">
          <path d="M5 12h10v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 8.5c-.7-1.2.7-2 0-3.2M12 8.5c-.7-1.2.7-2 0-3.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "spring":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-green-400" fill="none" aria-hidden="true">
          <path d="M19.5 3.5C13 3.4 7.5 5 5.4 9.2c-1.5 3.3.7 6.3 4 6 4.6-.4 8.2-5.2 10.1-11.7Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 20c2-5 5-8 10-10.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "dotnet":
      return (
        <span className="flex h-4 items-center justify-center rounded bg-violet-500/25 px-1 font-mono text-[8px] font-bold text-violet-300 ring-1 ring-violet-400/50">
          .NET
        </span>
      );
    case "aws":
      return (
        <span className="font-mono text-[10px] font-extrabold tracking-tight text-amber-400">
          aws
        </span>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-400" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 6.5v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 11.5v5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "mongo":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-400" fill="none" aria-hidden="true">
          <path d="M12 2.5C15.6 6.8 17.2 11 15.6 15.2c-.9 2.2-2.5 3.4-3.6 4-1.1-.6-2.7-1.8-3.6-4C6.8 11 8.4 6.8 12 2.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 9v12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-400" fill="none" aria-hidden="true">
          <path d="M5 18 8.2 4.5l4.1 7.2L15.8 7 19 18l-7 3.8L5 18Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "ai":
    case "agentic":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-300" fill="none" aria-hidden="true">
          <path d="m12 3 2.1 5.4L19.5 10l-5.4 2.1L12 17.5l-2.1-5.4L4.5 10l5.4-1.6L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-400" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
  }
}

function CategoryIcon({ id, hudMode }: { id: string; hudMode: boolean }) {
  const color = hudMode ? "text-sky-400" : "text-blue-400";
  switch (id) {
    case "ai":
      return <Sparkles className={`h-5 w-5 ${color}`} />;
    case "frontend":
      return <Code2 className={`h-5 w-5 ${color}`} />;
    case "backend":
      return <Cpu className={`h-5 w-5 ${color}`} />;
    case "cloud":
      return <Database className={`h-5 w-5 ${color}`} />;
    default:
      return <Layers className={`h-5 w-5 ${color}`} />;
  }
}

export function SkillsSection({ hudMode }: SkillsSectionProps) {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="shrink-0">
          <p
            className={`font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
              hudMode ? "text-sky-400" : "text-slate-400"
            }`}
          >
            I&apos;M GOOD AT THIS
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Core Engineering Stack
          </h2>
        </div>

        {/* Technology Logo Marquee in remaining space to the right */}
        <div className="min-w-0 flex-1 lg:max-w-2xl">
          <div
            className={`relative overflow-hidden rounded-xl border py-2.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${
              hudMode
                ? "border-sky-500/35 bg-[#07111e]/85"
                : "border-slate-800/80 bg-slate-900/50"
            }`}
          >
            <div className="animate-tech-marquee flex items-center gap-3 px-3">
              {[...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    hudMode
                      ? "border-sky-500/30 bg-sky-950/40 text-sky-100"
                      : "border-slate-700/80 bg-slate-900/90 text-slate-200"
                  }`}
                >
                  <TechLogoSvg id={item.id} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className={`group relative rounded-xl border p-5 transition-all ${
              hudMode
                ? "border-sky-500/35 bg-[#09121f]/85 hover:border-sky-400 hover:shadow-[0_0_24px_rgba(56,189,248,0.14)]"
                : "border-slate-800/90 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80"
            }`}
          >
            {hudMode && (
              <>
                <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-sky-400" />
                <span className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-sky-400" />
                <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-sky-400" />
                <span className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-sky-400" />
              </>
            )}

            <div className="mb-3 flex items-center justify-between">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                  hudMode
                    ? "border-sky-400/40 bg-sky-500/10"
                    : "border-slate-800 bg-slate-950"
                }`}
              >
                <CategoryIcon id={category.id} hudMode={hudMode} />
              </div>
              {hudMode && (
                <span className="font-mono text-[10px] tracking-wider text-amber-300/90">
                  {category.code}
                </span>
              )}
            </div>

            <h3 className="text-base font-semibold text-white">{category.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {category.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className={`rounded-md border px-2 py-0.5 text-xs font-medium ${
                    hudMode
                      ? "border-sky-500/30 bg-sky-950/50 text-sky-100"
                      : "border-slate-700/80 bg-slate-800/70 text-slate-200"
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
