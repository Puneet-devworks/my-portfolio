"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { Check, Navigation, Play } from "lucide-react";
import { PROFILE, type ProjectItem } from "@/data/portfolio";
import { ArchitectureDrawer } from "./ArchitectureDrawer";
import { CommandPalette } from "./CommandPalette";
import { CursorGlow } from "./CursorGlow";
import { EducationContactFooter } from "./EducationContactFooter";
import { ExperienceSection } from "./ExperienceSection";
import { Hero } from "./Hero";
import { JarvisChat } from "./JarvisChat";
import { Navbar } from "./Navbar";
import { SkillsSection } from "./SkillsSection";
import { WorkSection } from "./WorkSection";

const RepulsorGame = dynamic(
  () => import("./RepulsorGame").then((m) => m.RepulsorGame),
  { ssr: false }
);

const CareerFlightTimeline = dynamic(
  () => import("./CareerFlightTimeline").then((m) => m.CareerFlightTimeline),
  { ssr: false }
);

export function PortfolioShell() {
  const [hudMode, setHudMode] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);
  const [flightSimOpen, setFlightSimOpen] = useState(false);
  const [careerTimelineOpen, setCareerTimelineOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [highlightedSectionId, setHighlightedSectionId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email} to clipboard`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }, [showToast]);

  const handleToggleHud = useCallback(() => {
    setHudMode((prev) => {
      const next = !prev;
      if (next) {
        setCareerTimelineOpen(true);
      } else {
        setFlightSimOpen(false);
      }
      return next;
    });
  }, []);

  const scrollToHudDeck = useCallback(() => {
    setTimeout(() => {
      document.getElementById("hud-deck")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  }, []);

  const handleLaunchFlightSim = useCallback(() => {
    setHudMode(true);
    setFlightSimOpen(true);
    scrollToHudDeck();
  }, [scrollToHudDeck]);

  const handleToggleCareerTimeline = useCallback(() => {
    if (!hudMode) {
      setHudMode(true);
      setCareerTimelineOpen(true);
      scrollToHudDeck();
    } else {
      setCareerTimelineOpen((prev) => {
        const next = !prev;
        if (next) scrollToHudDeck();
        return next;
      });
    }
  }, [hudMode, scrollToHudDeck]);

  const handleJumpToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setHighlightedSectionId(sectionId);
      setTimeout(() => {
        setHighlightedSectionId((prev) => (prev === sectionId ? null : prev));
      }, 2200);
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      className={`relative min-h-screen transition-colors duration-500 ${
        hudMode ? "bg-grid-hud" : "bg-grid-default"
      }`}
    >
      <CursorGlow hudMode={hudMode} />

      <div className="relative z-10">
        <Navbar
          hudMode={hudMode}
          onToggleHud={handleToggleHud}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />

        <main>
          <Hero hudMode={hudMode} />
          <SkillsSection hudMode={hudMode} />

          {/* J.A.R.V.I.S. HUD Interactive Deck between Core Engineering Stack & Featured Systems */}
          {hudMode && (careerTimelineOpen || flightSimOpen) && (
            <section id="hud-deck" className="scroll-mt-20 py-4">
              {careerTimelineOpen && (
                <CareerFlightTimeline
                  onClose={() => setCareerTimelineOpen(false)}
                  onJumpToSection={handleJumpToSection}
                  onCopyEmail={() => showToast(`Copied ${PROFILE.email} to clipboard`)}
                />
              )}

              {flightSimOpen && <RepulsorGame onClose={() => setFlightSimOpen(false)} />}
            </section>
          )}

          <WorkSection hudMode={hudMode} onInspectProject={setInspectedProject} />
          <ExperienceSection
            hudMode={hudMode}
            highlightedSectionId={highlightedSectionId}
          />
          <EducationContactFooter
            hudMode={hudMode}
            onCopyEmailGlobal={() => showToast(`Copied ${PROFILE.email} to clipboard`)}
          />
        </main>
      </div>

      {/* J.A.R.V.I.S. Sticky Bottom Telemetry Dock */}
      {hudMode && (
        <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-sky-400/40 bg-[#050a14]/92 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] text-sky-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="hidden sm:inline">
                SYSTEM STATUS: ONLINE // AWS INFRASTRUCTURE // MEMORY OPTIMIZED // LATENCY &lt; 45ms
              </span>
              <span className="sm:hidden">SYSTEM: ONLINE // LATENCY &lt; 45ms</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="group/ft relative">
                <button
                  type="button"
                  title={
                    careerTimelineOpen
                      ? "Hide the interactive Career Flight Timeline"
                      : "Fly through Puneet's career milestones (2014 → Present) or click any node for Autopilot Warp"
                  }
                  onClick={() => {
                    setCareerTimelineOpen((prev) => {
                      const next = !prev;
                      if (next) scrollToHudDeck();
                      return next;
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                    careerTimelineOpen
                      ? "border-amber-400/70 bg-amber-500/15 text-amber-200"
                      : "border-sky-500/40 bg-slate-900 text-sky-200 hover:border-sky-400"
                  }`}
                >
                  <Navigation className="h-3 w-3" />
                  <span>{careerTimelineOpen ? "Hide Flight Timeline" : "Flight Timeline"}</span>
                </button>
                <div
                  role="tooltip"
                  className="pointer-events-none absolute right-0 bottom-full z-50 mb-2 w-64 rounded-lg border border-sky-400/40 bg-[#07101c]/95 px-3 py-2 font-sans text-[11px] leading-snug text-slate-200 opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-150 group-hover/ft:opacity-100 group-focus-within/ft:opacity-100"
                >
                  {careerTimelineOpen
                    ? "Collapse the horizontal Career Flight Timeline deck"
                    : "Fly through 2014 → Present career milestones or click any node for Autopilot Warp"}
                </div>
              </div>

              <div className="group/fs relative">
                <button
                  type="button"
                  title={
                    flightSimOpen
                      ? "Close the Repulsor Flight Simulation mini-game"
                      : "Play Repulsor Flight: dodge BUG/500 drones, fire repulsor beams & collect tech cores"
                  }
                  onClick={() => {
                    setFlightSimOpen((prev) => {
                      const next = !prev;
                      if (next) scrollToHudDeck();
                      return next;
                    });
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                    flightSimOpen
                      ? "border-sky-300 bg-sky-500/25 text-white"
                      : "border-sky-400/60 bg-sky-500/15 text-sky-100 hover:bg-sky-500/25"
                  }`}
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>{flightSimOpen ? "Close Flight Sim" : "Launch Flight Sim"}</span>
                </button>
                <div
                  role="tooltip"
                  className="pointer-events-none absolute right-0 bottom-full z-50 mb-2 w-64 rounded-lg border border-sky-400/40 bg-[#07101c]/95 px-3 py-2 font-sans text-[11px] leading-snug text-slate-200 opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-150 group-hover/fs:opacity-100 group-focus-within/fs:opacity-100"
                >
                  {flightSimOpen
                    ? "Close the Repulsor Flight Canvas mini-game"
                    : "Play Repulsor Flight: thrust, blast BUG/500 drones & collect tech cores"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Command Terminal Modal */}
      <CommandPalette
        open={paletteOpen}
        hudMode={hudMode}
        onClose={() => setPaletteOpen(false)}
        onToggleHud={handleToggleHud}
        onLaunchFlightSim={handleLaunchFlightSim}
        onToggleCareerTimeline={handleToggleCareerTimeline}
        onOpenJarvisChat={() => setChatOpen(true)}
        onInspectProject={setInspectedProject}
        onCopyEmail={handleCopyEmail}
      />

      {/* J.A.R.V.I.S. AI Assistant Chatbot */}
      <JarvisChat
        hudMode={hudMode}
        open={chatOpen}
        onToggleOpen={() => setChatOpen((prev) => !prev)}
        onCopyEmail={handleCopyEmail}
        onJumpToSection={handleJumpToSection}
      />

      {/* System Architecture Inspector Drawer */}
      <ArchitectureDrawer
        project={inspectedProject}
        hudMode={hudMode}
        onClose={() => setInspectedProject(null)}
      />

      {/* Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          className="fixed right-4 bottom-16 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-slate-900/95 px-4 py-2.5 text-xs font-medium text-emerald-200 shadow-xl backdrop-blur-md"
        >
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
