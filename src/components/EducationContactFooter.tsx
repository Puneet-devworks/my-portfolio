"use client";

import { useState } from "react";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { EDUCATION, PROFILE } from "@/data/portfolio";

interface EducationContactFooterProps {
  hudMode: boolean;
  onCopyEmailGlobal?: () => void;
}

export function EducationContactFooter({
  hudMode,
  onCopyEmailGlobal,
}: EducationContactFooterProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (field === "email" && onCopyEmailGlobal) onCopyEmailGlobal();
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback if clipboard API unavailable
    }
  };

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Concise Education Card */}
          <div
            id="education"
            className={`scroll-mt-24 rounded-xl border p-6 lg:col-span-5 ${
              hudMode
                ? "border-sky-500/35 bg-[#08111e]/85"
                : "border-slate-800/90 bg-slate-900/50"
            }`}
          >
            <p
              className={`font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
                hudMode ? "text-sky-400" : "text-slate-400"
              }`}
            >
              EDUCATION
            </p>
            <div className="mt-4 flex items-start gap-3.5">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                  hudMode
                    ? "border-sky-400/40 bg-sky-500/10 text-sky-300"
                    : "border-slate-700 bg-slate-800 text-blue-400"
                }`}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{EDUCATION.degree}</h3>
                <p className="mt-0.5 text-sm font-medium text-sky-300">
                  <a
                    href={EDUCATION.institutionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-sky-200 hover:underline"
                  >
                    <span>{EDUCATION.institution}</span>
                    <ExternalLink className="h-3 w-3 text-sky-400" />
                  </a>{" "}
                  · {EDUCATION.period} · <span className="text-slate-300">{EDUCATION.cpi}</span>
                </p>
              </div>
            </div>

            <div
              className={`mt-4 flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                hudMode
                  ? "border-amber-400/40 bg-amber-500/10 text-amber-200"
                  : "border-slate-800 bg-slate-950/70 text-slate-200"
              }`}
            >
              <Award className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{EDUCATION.highlight}</span>
            </div>

            <div className="mt-3 space-y-2">
              {EDUCATION.awards.map((award) => (
                <div
                  key={award.title}
                  className="rounded-lg border border-slate-800/80 bg-slate-950/50 px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-sky-300">{award.title}:</span>{" "}
                  <span className="text-slate-400">{award.detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div
            id="contact"
            className={`flex scroll-mt-24 flex-col justify-between rounded-xl border p-6 lg:col-span-7 ${
              hudMode
                ? "border-sky-500/40 bg-[#08111e]/90 shadow-[0_0_24px_rgba(56,189,248,0.1)]"
                : "border-slate-800/90 bg-slate-900/55"
            }`}
          >
            <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p
                  className={`font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
                    hudMode ? "text-sky-400" : "text-slate-400"
                  }`}
                >
                  CONTACT
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Let&apos;s build something resilient together.
                </h3>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PROFILE.location}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-[3fr_2fr]">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-xs transition-colors hover:border-sky-400">
                <a
                  href={`mailto:${PROFILE.email}`}
                  title="Open in Email App"
                  className="flex min-w-0 flex-1 items-center gap-2 truncate text-slate-200 transition-colors hover:text-sky-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <span className="truncate font-mono">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email")}
                  title="Copy Email"
                  className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] text-sky-400 transition-colors hover:bg-sky-500/15"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-xs transition-colors hover:border-sky-400">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  title="Open in Phone / Caller App"
                  className="flex min-w-0 flex-1 items-center gap-2 truncate text-slate-200 transition-colors hover:text-sky-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sky-400" />
                  <span className="truncate font-mono">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, "phone")}
                  title="Copy Phone Number"
                  className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] text-sky-400 transition-colors hover:bg-sky-500/15"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-sky-400"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
              >
                <GitBranch className="h-3.5 w-3.5 text-sky-400" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Puneet_Tiwari_Resume.pdf"
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  hudMode
                    ? "border border-amber-400/70 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                    : "bg-blue-600 text-white hover:bg-blue-500"
                }`}
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Open to Generative AI, Agentic Systems &amp; Senior Full-Stack roles
              </span>
              <span className="font-mono text-[11px] text-sky-400">
                Or ask J.A.R.V.I.S. to send a brief ↗
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer
        className={`border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 ${
          hudMode ? "pb-20" : ""
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Press <kbd className="rounded border border-slate-700 px-1.5 py-0.5 text-slate-300">Cmd+K</kbd> for Command Terminal
          </p>
        </div>
      </footer>
    </>
  );
}
