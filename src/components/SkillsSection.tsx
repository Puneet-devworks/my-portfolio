import { Code2, Cpu, Database, Layers } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

interface SkillsSectionProps {
  hudMode: boolean;
}

function CategoryIcon({ id, hudMode }: { id: string; hudMode: boolean }) {
  const color = hudMode ? "text-sky-400" : "text-blue-400";
  switch (id) {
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
      <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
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
        {hudMode && (
          <span className="font-mono text-xs text-amber-400">
            [ 4 MODULES // VERIFIED PRODUCTION STACK ]
          </span>
        )}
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
