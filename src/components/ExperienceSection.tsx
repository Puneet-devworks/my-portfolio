import { Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

function CompanyLogoIcon({ id }: { id: string }) {
  switch (id) {
    case "tbo":
      return (
        <svg viewBox="0 0 116 32" className="h-8 w-auto" role="img" aria-label="TBO.COM">
          <text
            x="2"
            y="24"
            fontSize="26"
            fontWeight="800"
            fontFamily="Inter, Arial, sans-serif"
            letterSpacing="-0.8"
          >
            <tspan fill="#2574ea">tbo</tspan>
            <tspan fill="#f16522">.com</tspan>
          </text>
        </svg>
      );
    case "classic":
      return (
        <svg viewBox="0 0 156 44" className="h-10 w-auto" role="img" aria-label="Classic Vacations">
          <text
            x="4"
            y="24"
            fill="#f1f5f9"
            fontSize="24"
            fontWeight="400"
            fontFamily="Georgia, 'Times New Roman', serif"
            letterSpacing="3.5"
          >
            CLASSIC
          </text>
          <text
            x="76"
            y="38"
            fill="#94a3b8"
            fontSize="19"
            fontStyle="italic"
            fontFamily="'Brush Script MT', 'Segoe Script', cursive"
          >
            Vacations
          </text>
          <text
            x="140"
            y="29"
            fill="#94a3b8"
            fontSize="5"
            fontFamily="Arial, sans-serif"
          >
            TM
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 72 36" className="h-8 w-auto" role="img" aria-label="SAP">
          <polygon points="0,0 72,0 56,36 0,36" fill="#008FD3" />
          <text
            x="9"
            y="26"
            fill="#ffffff"
            fontSize="21"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
          >
            SAP
          </text>
        </svg>
      );
  }
}

interface ExperienceSectionProps {
  hudMode: boolean;
  highlightedSectionId?: string | null;
}

export function ExperienceSection({ hudMode, highlightedSectionId }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p
            className={`font-mono text-xs font-semibold tracking-[0.2em] uppercase ${
              hudMode ? "text-sky-400" : "text-slate-400"
            }`}
          >
            EXPERIENCE
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            8+ Years of Engineering Impact
          </h2>
        </div>

        {/* Simple medium-sized Company Icons (non-linked, no badges) */}
        <div className="flex flex-wrap items-center gap-6 opacity-90">
          <CompanyLogoIcon id="tbo" />
          <CompanyLogoIcon id="classic" />
          <CompanyLogoIcon id="sap" />
        </div>
      </div>

      <div className="relative space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-[2px] before:bg-gradient-to-b before:from-sky-400 before:via-blue-500/50 before:to-slate-800 sm:pl-8">
        {EXPERIENCES.map((exp) => {
          const isHighlighted = highlightedSectionId === exp.anchorId;
          return (
            <div
              key={exp.id}
              id={exp.anchorId}
              className={`relative scroll-mt-24 rounded-xl border p-6 transition-all duration-300 ${
                isHighlighted
                  ? "border-amber-400 bg-amber-500/10 shadow-[0_0_28px_rgba(245,158,11,0.22)]"
                  : hudMode
                    ? "border-sky-500/35 bg-[#08111e]/85 hover:border-sky-400/70"
                    : "border-slate-800/90 bg-slate-900/50 hover:border-slate-700"
              }`}
            >
              {/* Timeline Dot */}
              <span
                className={`absolute top-7 -left-[22px] h-3.5 w-3.5 rounded-full border-2 sm:-left-[30px] ${
                  hudMode
                    ? "border-sky-300 bg-[#070b12] shadow-[0_0_10px_#38bdf8]"
                    : "border-blue-400 bg-[#0b0f17]"
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold tracking-tight text-white">
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1.5 transition-colors hover:text-sky-300"
                      >
                        <span>{exp.company}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover/link:text-sky-400" />
                      </a>
                    </h3>
                    {exp.badge && (
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          hudMode
                            ? "border-amber-400/50 bg-amber-500/15 text-amber-300"
                            : "border-blue-500/30 bg-blue-500/10 text-blue-300"
                        }`}
                      >
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-sm font-medium text-sky-300">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.role}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {exp.subRoles && exp.subRoles.length > 0 ? (
                <div className="mt-4 space-y-4">
                  {exp.subRoles.map((sub) => (
                    <div
                      key={sub.organization}
                      className={`rounded-lg border p-4 ${
                        hudMode
                          ? "border-sky-500/25 bg-sky-950/20"
                          : "border-slate-800/80 bg-slate-950/50"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-semibold text-white">
                            {sub.organization}
                          </h4>
                          <p className="text-xs font-medium text-sky-300/90">
                            {sub.unit}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">
                          {sub.period}
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5">
                        {sub.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-4 space-y-2">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium ${
                      hudMode
                        ? "border-sky-500/30 bg-sky-950/40 text-sky-200"
                        : "border-slate-700/80 bg-slate-800/70 text-slate-300"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
