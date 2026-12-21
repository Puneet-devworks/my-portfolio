"use client";

import { useState } from "react";
import { Download, Menu, Search, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  hudMode: boolean;
  onToggleHud: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function ReactorIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${active ? "animate-reactor-fast text-sky-300" : "text-sky-400"}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2" />
      <circle cx="12" cy="12" r="5" stroke={active ? "#f59e0b" : "currentColor"} strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

export function Navbar({ hudMode, onToggleHud, onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/70 bg-[#0b0f17]/80 backdrop-blur-xl transition-colors duration-300">
      <div
        className={`relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 ${
          hudMode ? "border-x border-sky-500/20" : ""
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

        {/* Geometric PT Monogram */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Puneet Tiwari Home"
        >
          <div
            className={`relative flex h-9 w-9 items-center justify-center rounded-lg border transition-all ${
              hudMode
                ? "border-sky-400/60 bg-sky-950/50 shadow-[0_0_16px_rgba(56,189,248,0.28)]"
                : "border-slate-700/80 bg-slate-900/90 group-hover:border-sky-500/50"
            }`}
          >
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
              <path
                d="M5 24V8H13C15.8 8 17.5 9.6 17.5 12.2C17.5 14.8 15.8 16.4 13 16.4H8.5V24H5Z"
                stroke={hudMode ? "#38bdf8" : "#60a5fa"}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M16 8H27M21.5 8V24"
                stroke={hudMode ? "#f59e0b" : "#e2e8f0"}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span
            className={`hidden font-mono text-xs tracking-widest uppercase sm:inline-block ${
              hudMode ? "text-sky-300" : "text-slate-400"
            }`}
          >
            {hudMode ? "PT // HUD" : "PUNEET.DEV"}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                hudMode
                  ? "text-slate-300 hover:bg-sky-500/10 hover:text-sky-300"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className={`hidden items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all sm:inline-flex ${
              hudMode
                ? "border-sky-500/40 bg-slate-900/90 text-sky-200 hover:border-sky-400"
                : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white"
            }`}
            title="Open Command Terminal (Cmd+K / Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-mono">Cmd + K</span>
          </button>

          <div className="group/hud relative">
            <button
              type="button"
              onClick={onToggleHud}
              aria-pressed={hudMode}
              title={
                hudMode
                  ? "Exit J.A.R.V.I.S. HUD Mode"
                  : "Activate J.A.R.V.I.S. HUD: Blueprint grid, Arc Reactor, Career Flight Timeline & Mini-Game"
              }
              className={`relative inline-flex items-center gap-2 overflow-hidden rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                hudMode
                  ? "border-sky-400 bg-sky-500/15 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.28)]"
                  : "border-sky-500/45 bg-gradient-to-r from-slate-900 via-sky-950/50 to-slate-900 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.18)] hover:border-sky-400 hover:shadow-[0_0_22px_rgba(56,189,248,0.32)]"
              }`}
            >
              {!hudMode && (
                <span
                  aria-hidden="true"
                  className="animate-hud-shine pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
                />
              )}
              <ReactorIcon active={hudMode} />
              <span className="relative z-10 tracking-wide">J.A.R.V.I.S. HUD</span>
              {hudMode && (
                <span className="relative z-10 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300 ring-1 ring-amber-400/50">
                  ON
                </span>
              )}
            </button>
            <div
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 z-50 mt-2 w-60 rounded-lg border border-sky-400/40 bg-[#07101c]/95 px-3 py-2 text-[11px] leading-snug text-slate-200 opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-150 group-hover/hud:opacity-100 group-focus-within/hud:opacity-100"
            >
              {hudMode
                ? "Click to return to clean Default Mode"
                : "Unlock Holographic HUD: Arc Reactor, Career Flight Timeline & Repulsor Flight Sim"}
            </div>
          </div>

          <a
            href={PROFILE.resumePath}
            download="Puneet_Tiwari_Resume.pdf"
            className={`hidden items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:inline-flex ${
              hudMode
                ? "border border-amber-400/70 bg-amber-500/15 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.2)] hover:bg-amber-500/25"
                : "bg-blue-600 text-white shadow-sm hover:bg-blue-500"
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0b0f17]/95 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-200"
              >
                Cmd + K
              </button>
              <a
                href={PROFILE.resumePath}
                download="Puneet_Tiwari_Resume.pdf"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
