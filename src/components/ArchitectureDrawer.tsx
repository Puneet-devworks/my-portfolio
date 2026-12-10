"use client";

import { useEffect } from "react";
import { ArrowRight, CheckCircle2, ExternalLink, GitBranch, Layers, X } from "lucide-react";
import { type ProjectItem } from "@/data/portfolio";

interface ArchitectureDrawerProps {
  project: ProjectItem | null;
  hudMode: boolean;
  onClose: () => void;
}

export function ArchitectureDrawer({ project, hudMode, onClose }: ArchitectureDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Architecture Blueprint`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex h-full w-full max-w-xl flex-col overflow-y-auto border-l p-6 shadow-2xl sm:p-8 ${
          hudMode
            ? "border-sky-400/50 bg-[#07101c] text-slate-100"
            : "border-slate-800 bg-[#0b0f17] text-slate-100"
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <span className="font-mono text-xs tracking-widest text-sky-400 uppercase">
              SYSTEM ARCHITECTURE BLUEPRINT
            </span>
            <h3 className="mt-1 text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-0.5 text-sm text-slate-400">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
            aria-label="Close Architecture Blueprint"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Metric Banner */}
        <div
          className={`mt-6 flex items-center justify-between rounded-xl border p-4 ${
            hudMode
              ? "border-amber-400/40 bg-amber-500/10"
              : "border-slate-800 bg-slate-900/70"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] text-slate-400 uppercase">
              Primary Production Metric
            </span>
            <p className="mt-0.5 text-sm font-medium text-slate-200">{project.metricLabel}</p>
          </div>
          <div className="text-right">
            <span className="font-mono text-2xl font-bold text-amber-400">
              {project.metricValue}
            </span>
            <p className="font-mono text-[10px] text-sky-300">{project.hudStatus}</p>
          </div>
        </div>

        {/* Request Flow Diagram */}
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <Layers className="h-4 w-4" />
            <span>Request Flow Diagram</span>
          </div>

          <div
            className={`rounded-xl border p-4 ${
              hudMode
                ? "border-sky-500/35 bg-[#040912]"
                : "border-slate-800 bg-slate-950/70"
            }`}
          >
            <div className="grid gap-2.5 sm:grid-cols-4 sm:gap-2">
              {project.flow.map((node, i) => (
                <div key={node.label} className="relative flex items-center gap-2 sm:flex-col sm:items-stretch">
                  <div
                    className={`flex-1 rounded-lg border p-3 text-left transition-all ${
                      hudMode
                        ? "border-sky-400/40 bg-sky-950/35 shadow-[0_0_12px_rgba(56,189,248,0.1)]"
                        : "border-slate-800 bg-slate-900"
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-wider text-amber-400 uppercase">
                      0{i + 1} · {node.layer}
                    </span>
                    <div className="mt-1 text-xs font-semibold text-white">{node.label}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{node.sublabel}</div>
                  </div>
                  {i < project.flow.length - 1 && (
                    <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-sky-400 sm:hidden" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 hidden items-center justify-between px-6 sm:flex">
              <div className="h-[2px] flex-1 bg-gradient-to-r from-sky-500/40 via-amber-400/60 to-sky-500/40" />
            </div>
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Architecture &amp; Engineering Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Technology Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-sky-500/30 bg-sky-950/40 px-2.5 py-1 text-xs font-medium text-sky-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="mt-auto flex flex-wrap gap-3 border-t border-slate-800 pt-6">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Deployment</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>GitHub Profile</span>
            </a>
          )}
          {!project.demoUrl && !project.githubUrl && (
            <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 font-mono text-xs text-slate-400">
              Enterprise Production System (Proprietary)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
