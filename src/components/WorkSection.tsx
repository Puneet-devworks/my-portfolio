"use client";

import { ArrowUpRight, Cpu, ExternalLink } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

interface WorkSectionProps {
  hudMode: boolean;
  onInspectProject: (project: ProjectItem) => void;
}

function badgeClasses(variant: ProjectItem["badgeVariant"], hudMode: boolean) {
  if (hudMode) {
    switch (variant) {
      case "emerald":
        return "border-emerald-400/50 bg-emerald-500/10 text-emerald-300";
      case "amber":
        return "border-amber-400/50 bg-amber-500/10 text-amber-300";
      case "cyan":
        return "border-sky-400/60 bg-sky-500/15 text-sky-200";
      default:
        return "border-sky-400/45 bg-sky-500/10 text-sky-300";
    }
  }
  switch (variant) {
    case "emerald":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
    case "amber":
      return "border-amber-500/30 bg-amber-500/10 text-amber-300";
    case "cyan":
      return "border-sky-500/30 bg-sky-500/10 text-sky-300";
    default:
      return "border-blue-500/30 bg-blue-500/10 text-blue-300";
  }
}

function Sparkline({ points, amber }: { points: number[]; amber: boolean }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const coords = points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * 92 + 4;
      const y = 26 - ((val - min) / Math.max(1, max - min)) * 20;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 30" className="h-7 w-24 shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={amber ? "#f59e0b" : "#38bdf8"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

export function WorkSection({ hudMode, onInspectProject }: WorkSectionProps) {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p
            className={`font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
              hudMode ? "text-sky-400" : "text-slate-400"
            }`}
          >
            THINGS I WORKED ON
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Featured Systems &amp; Products
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Click any card to inspect request flow &amp; architecture
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            onClick={() => onInspectProject(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onInspectProject(project);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect architecture for ${project.title}`}
            className={`group relative flex cursor-pointer flex-col justify-between rounded-xl border p-6 text-left transition-all focus:outline-none focus:ring-2 focus:ring-sky-400/70 ${
              hudMode
                ? "border-sky-500/40 bg-[#08111e]/90 shadow-[0_0_24px_rgba(56,189,248,0.08)] hover:border-sky-400 hover:shadow-[0_0_28px_rgba(56,189,248,0.22)]"
                : "border-slate-800/90 bg-slate-900/55 hover:border-slate-700 hover:bg-slate-900/85"
            }`}
          >
            {/* HUD Corner Brackets */}
            <span
              className={`pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 transition-colors ${
                hudMode
                  ? "border-sky-400"
                  : "border-slate-700/60 group-hover:border-sky-400/70"
              }`}
            />
            <span
              className={`pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 transition-colors ${
                hudMode
                  ? "border-sky-400"
                  : "border-slate-700/60 group-hover:border-sky-400/70"
              }`}
            />
            <span
              className={`pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 transition-colors ${
                hudMode
                  ? "border-sky-400"
                  : "border-slate-700/60 group-hover:border-sky-400/70"
              }`}
            />
            <span
              className={`pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 transition-colors ${
                hudMode
                  ? "border-sky-400"
                  : "border-slate-700/60 group-hover:border-sky-400/70"
              }`}
            />

            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-sky-300">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    {project.subtitle}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClasses(
                    project.badgeVariant,
                    hudMode
                  )}`}
                >
                  {project.badge}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium ${
                      hudMode
                        ? "border-sky-500/30 bg-sky-950/40 text-sky-200"
                        : "border-slate-700/80 bg-slate-800/80 text-slate-300"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Metric Readout + Inspect CTA */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-mono text-xl font-bold ${
                    hudMode
                      ? index % 2 === 1
                        ? "text-amber-400"
                        : "text-sky-300"
                      : "text-white"
                  }`}
                >
                  {project.metricValue}
                </span>
                <span className="text-xs text-slate-400">
                  {hudMode ? `[ ${project.hudStatus} ]` : project.metricLabel}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {hudMode && (
                  <Sparkline points={project.sparkline} amber={index % 2 === 1} />
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-700 bg-slate-800/80 text-slate-300 transition-colors hover:border-sky-400 hover:text-sky-300"
                    title="Open Live Deployment"
                    aria-label={`Open live demo for ${project.title}`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    hudMode
                      ? "bg-sky-500/15 text-sky-300 group-hover:bg-sky-500/25"
                      : "bg-slate-800 text-slate-300 group-hover:bg-blue-600 group-hover:text-white"
                  }`}
                >
                  <Cpu className="h-3 w-3" />
                  <span>Inspect</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
