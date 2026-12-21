"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Mail, Zap } from "lucide-react";
import { PROFILE, STACK_NODES, type StackNode } from "@/data/portfolio";

interface HeroProps {
  hudMode: boolean;
}

function TechNodeBadge({ id }: { id: string }) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-400" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        </svg>
      );
    case "nextjs":
      return (
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-950">
          N
        </span>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-400" fill="none" aria-hidden="true">
          <path
            d="m12 1.8 9 5.1v10.2l-9 5.1-9-5.1V6.9l9-5.1Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <text x="12" y="14.8" fill="currentColor" fontSize="7" fontWeight="700" textAnchor="middle">
            JS
          </text>
        </svg>
      );
    case "springboot":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-green-400" fill="none" aria-hidden="true">
          <path
            d="M19.7 3.2C12.8 3.1 7 4.8 5 9.2c-1.6 3.5.8 6.7 4.3 6.4 4.8-.4 8.6-5.6 10.4-12.4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M4.2 20.5c2-5.4 5.2-8.5 10.5-11.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.8 14.5h4.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 32 20" className="h-4 w-6 text-amber-400" aria-hidden="true">
          <text x="2" y="12.5" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif">
            aws
          </text>
          <path d="M5 15c6 3.5 15 3.5 22-.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-400" fill="none" aria-hidden="true">
          <path
            d="M12 2.5C15.8 7 17.5 11.2 15.8 15.5 14.8 17.8 13.1 19 12 19.6 10.9 19 9.2 17.8 8.2 15.5 6.5 11.2 8.2 7 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 9v12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-400" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 11.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-orange-400" fill="none" aria-hidden="true">
          <path d="M5 12h10v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15 13h2.2a2 2 0 0 1 0 4H15" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 8.5c-.8-1.3.8-2.2 0-3.5M12 8.5c-.8-1.3.8-2.2 0-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-yellow-400" fill="none" aria-hidden="true">
          <path d="M12 3c-3 0-4 1.3-4 3.2V8h4v1H6.5C4.6 9 3.5 10.3 3.5 12.5S4.6 16 6.5 16H8v-2.2c0-1.6 1.2-2.8 2.8-2.8h4.4c1.3 0 2.3-1 2.3-2.3V6.2C17.5 4.3 15.8 3 12 3Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 21c3 0 4-1.3 4-3.2V16h-4v-1h5.5c1.9 0 3-1.3 3-3.5S19.4 8 17.5 8H16v2.2c0 1.6-1.2 2.8-2.8 2.8H8.8c-1.3 0-2.3 1-2.3 2.3v2.5C6.5 19.7 8.2 21 12 21Z" stroke="#38bdf8" strokeWidth="1.4" />
        </svg>
      );
    case "langgraph":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-violet-400" fill="none" aria-hidden="true">
          <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 11 16 7.8M8 13 16 16.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "ragmcp":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-sky-300" fill="none" aria-hidden="true">
          <path d="m12 3 2.1 5.4L19.5 10l-5.4 2.1L12 17.5l-2.1-5.4L4.5 10l5.4-1.6L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-teal-400" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13 6.5 8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5Z" fill="currentColor" />
        </svg>
      );
    default:
      return <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />;
  }
}

export function Hero({ hudMode }: HeroProps) {
  const [imgSrc, setImgSrc] = useState<string>(PROFILE.photoPath);
  const [activeNode, setActiveNode] = useState<StackNode | null>(null);
  const [bouncing, setBouncing] = useState(false);

  useEffect(() => {
    let scrollEndTimer: ReturnType<typeof setTimeout> | null = null;
    let resetBounceTimer: ReturnType<typeof setTimeout> | null = null;

    const onScroll = () => {
      if (scrollEndTimer) clearTimeout(scrollEndTimer);
      if (resetBounceTimer) clearTimeout(resetBounceTimer);

      scrollEndTimer = setTimeout(() => {
        setBouncing(false);
        requestAnimationFrame(() => {
          setBouncing(true);
          resetBounceTimer = setTimeout(() => setBouncing(false), 1500);
        });
      }, 130);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (scrollEndTimer) clearTimeout(scrollEndTimer);
      if (resetBounceTimer) clearTimeout(resetBounceTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div
            className={`mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
              hudMode
                ? "border-amber-400/50 bg-amber-500/10 font-mono tracking-wide text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.16)]"
                : "border-slate-700/80 bg-slate-900/80 text-slate-300"
            }`}
          >
            {hudMode && <Zap className="h-3.5 w-3.5 text-amber-400" />}
            <span>{hudMode ? PROFILE.hudBadge : PROFILE.defaultBadge}</span>
          </div>

          <h1
            className={`text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.12] ${
              hudMode
                ? "text-white drop-shadow-[0_0_24px_rgba(56,189,248,0.22)]"
                : "text-white"
            }`}
          >
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                hudMode
                  ? "border border-sky-400 bg-sky-500/15 text-sky-100 shadow-[0_0_20px_rgba(56,189,248,0.28)] hover:bg-sky-500/25"
                  : "bg-blue-600 text-white shadow-sm hover:bg-blue-500"
              }`}
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("work")}
              className={`inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-all ${
                hudMode
                  ? "border-amber-400/50 bg-slate-900/70 text-amber-200 hover:border-amber-300 hover:bg-amber-500/10"
                  : "border-slate-700 bg-slate-900/60 text-slate-200 hover:border-slate-500 hover:bg-slate-800/80"
              }`}
            >
              <span>Explore Work</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Circular Portrait + Floating Stack Nodes + HUD Arc Reactor */}
        <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center lg:col-span-5">
          <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[360px] sm:w-[360px]">
            {/* HUD Arc Reactor Rings + Leader Lines */}
            {hudMode && (
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="hudGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="180" cy="180" r="158" fill="url(#hudGlow)" />

                {/* Outer Gold Segmented Ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="146"
                  fill="none"
                  stroke="#f59e0b"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="16 10 4 10"
                  className="animate-reactor-cw"
                />

                {/* Middle Cyan Arc Reactor Ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="128"
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                  strokeDasharray="34 14 8 14"
                  className="animate-reactor-ccw"
                />

                {/* Inner Precision Tick Ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="112"
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                  className="animate-reactor-cw"
                />

                {/* Crosshair Axis Ticks */}
                <line x1="12" y1="180" x2="42" y2="180" stroke="#38bdf8" strokeOpacity="0.4" />
                <line x1="318" y1="180" x2="348" y2="180" stroke="#38bdf8" strokeOpacity="0.4" />
                <line x1="180" y1="12" x2="180" y2="42" stroke="#f59e0b" strokeOpacity="0.4" />
                <line x1="180" y1="318" x2="180" y2="348" stroke="#f59e0b" strokeOpacity="0.4" />

                {/* Leader Lines Connecting Arc Reactor to Stack Nodes */}
                {STACK_NODES.map((node) => {
                  const isSelected = activeNode?.id === node.id;
                  return (
                    <g key={node.id}>
                      <line
                        x1={node.leaderCoords.x1}
                        y1={node.leaderCoords.y1}
                        x2={node.leaderCoords.x2}
                        y2={node.leaderCoords.y2}
                        stroke={isSelected ? "#f59e0b" : "#38bdf8"}
                        strokeOpacity={isSelected ? 0.95 : 0.45}
                        strokeWidth={isSelected ? 1.8 : 1}
                        strokeDasharray={isSelected ? undefined : "3 3"}
                      />
                      <circle
                        cx={node.leaderCoords.x1}
                        cy={node.leaderCoords.y1}
                        r="3"
                        fill={isSelected ? "#f59e0b" : "#38bdf8"}
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Portrait Ring */}
            <div
              className={`relative z-10 h-52 w-52 overflow-hidden rounded-full border-2 transition-all duration-300 sm:h-60 sm:w-60 ${
                hudMode
                  ? "border-sky-400/80 shadow-[0_0_40px_rgba(56,189,248,0.35)]"
                  : "border-sky-500/40 shadow-[0_0_38px_rgba(37,99,235,0.22)]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt="Puneet Tiwari"
                onError={() => {
                  if (imgSrc !== PROFILE.photoPlaceholderPath) {
                    setImgSrc(PROFILE.photoPlaceholderPath);
                  }
                }}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Interactive Floating Stack Nodes */}
            {STACK_NODES.map((node, idx) => {
              const isSelected = activeNode?.id === node.id;
              return (
                <div key={node.id} className={`absolute z-20 ${node.positionClass}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveNode(node)}
                    onMouseLeave={() => setActiveNode((prev) => (prev?.id === node.id ? null : prev))}
                    onClick={() => setActiveNode((prev) => (prev?.id === node.id ? null : node))}
                    style={bouncing ? { animationDelay: `${idx * 45}ms` } : undefined}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-200 ${
                      bouncing ? "animate-badge-bounce" : ""
                    } ${
                      hudMode
                        ? isSelected
                          ? "border-amber-400 bg-slate-900/95 text-amber-200 shadow-[0_0_18px_rgba(245,158,11,0.3)]"
                          : "border-sky-400/45 bg-slate-950/90 text-sky-100 shadow-[0_0_12px_rgba(56,189,248,0.18)] hover:border-sky-300"
                        : isSelected
                          ? "border-blue-400 bg-slate-900 text-white shadow-lg"
                          : "border-slate-700/90 bg-slate-900/90 text-slate-200 shadow-md hover:border-slate-500"
                    }`}
                  >
                    <TechNodeBadge id={node.id} />
                    <span>{node.name}</span>
                  </button>
                </div>
              );
            })}

            {/* Live Diagnostic Tooltip */}
            {activeNode && (
              <div
                role="status"
                className={`absolute -bottom-20 left-1/2 z-30 w-72 -translate-x-1/2 rounded-xl border p-3 text-left shadow-2xl backdrop-blur-xl transition-all sm:w-80 ${
                  hudMode
                    ? "border-sky-400/70 bg-[#07101c]/95 shadow-[0_0_24px_rgba(56,189,248,0.28)]"
                    : "border-slate-700 bg-slate-900/95"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-400">
                    {activeNode.experience}
                  </span>
                  <span className="font-mono text-[10px] text-amber-400">
                    [{activeNode.shortCode}]
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {activeNode.detail}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
