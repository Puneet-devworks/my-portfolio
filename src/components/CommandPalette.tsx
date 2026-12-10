"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bot,
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  FileText,
  Gamepad2,
  Navigation,
  Rocket,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  sublabel?: string;
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  hudMode: boolean;
  onClose: () => void;
  onToggleHud: () => void;
  onLaunchFlightSim: () => void;
  onToggleCareerTimeline: () => void;
  onOpenJarvisChat: () => void;
  onInspectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  hudMode,
  onClose,
  onToggleHud,
  onLaunchFlightSim,
  onToggleCareerTimeline,
  onOpenJarvisChat,
  onInspectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  const commands = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: "work",
        label: "Jump to Featured Work",
        sublabel: "Group Booking Engine, Concur, BIZWAPP, TradeAstra",
        shortcut: "W",
        icon: <Rocket className="h-4 w-4 text-sky-400" />,
        action: () => scrollTo("work"),
      },
      {
        id: "experience",
        label: "Jump to Experience Timeline",
        sublabel: "TBO.COM, Classic Vacations, SAP Labs",
        shortcut: "E",
        icon: <Briefcase className="h-4 w-4 text-amber-400" />,
        action: () => scrollTo("experience"),
      },
      {
        id: "skills",
        label: "Jump to Core Skills",
        sublabel: "Frontend, Backend, Cloud & Architecture",
        shortcut: "S",
        icon: <Wrench className="h-4 w-4 text-slate-300" />,
        action: () => scrollTo("skills"),
      },
      {
        id: "copy-email",
        label: emailCopied
          ? `Copied: ${PROFILE.email}`
          : `Copy Email: ${PROFILE.email}`,
        sublabel: "Copies address directly to clipboard",
        shortcut: "C",
        icon: emailCopied ? (
          <Check className="h-4 w-4 text-emerald-400" />
        ) : (
          <Copy className="h-4 w-4 text-slate-300" />
        ),
        action: () => {
          onCopyEmail();
          setEmailCopied(true);
          setTimeout(() => setEmailCopied(false), 1800);
        },
      },
      {
        id: "download-resume",
        label: "Download Resume (PDF)",
        sublabel: PROFILE.resumePath,
        shortcut: "R",
        icon: <FileText className="h-4 w-4 text-blue-400" />,
        action: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumePath;
          a.download = "Puneet_Tiwari_Resume.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
          onClose();
        },
      },
      {
        id: "toggle-hud",
        label: hudMode
          ? "Deactivate J.A.R.V.I.S. HUD Mode"
          : "Activate J.A.R.V.I.S. HUD Mode",
        sublabel: "Holographic blueprint grid, Arc Reactor & Canvas sims",
        shortcut: "J",
        icon: <Sparkles className="h-4 w-4 text-sky-400" />,
        action: () => {
          onToggleHud();
          onClose();
        },
      },
      {
        id: "flight-sim",
        label: "Launch Repulsor Flight Simulation",
        sublabel: "Playable Canvas mini-game (enables HUD Mode)",
        shortcut: "G",
        icon: <Gamepad2 className="h-4 w-4 text-amber-400" />,
        action: () => {
          onLaunchFlightSim();
          onClose();
        },
      },
      {
        id: "career-flight",
        label: "Open Career Flight Timeline",
        sublabel: "Interactive horizontal 2014 → Present flight deck",
        shortcut: "T",
        icon: <Navigation className="h-4 w-4 text-sky-300" />,
        action: () => {
          onToggleCareerTimeline();
          onClose();
        },
      },
      {
        id: "jarvis-chat",
        label: "Ask J.A.R.V.I.S. Assistant",
        sublabel: "Chat about Puneet's work, AI / RAG / Agentic Systems & opportunities",
        shortcut: "A",
        icon: <Bot className="h-4 w-4 text-sky-400" />,
        action: () => {
          onOpenJarvisChat();
          onClose();
        },
      },
    ];

    const archCommands: CommandItem[] = PROJECTS.map((proj) => ({
      id: `inspect-${proj.id}`,
      label: `Inspect Architecture: ${proj.title}`,
      sublabel: proj.subtitle,
      icon: <Cpu className="h-4 w-4 text-sky-400" />,
      action: () => {
        onInspectProject(proj);
        onClose();
      },
    }));

    return [...base, ...archCommands];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hudMode, emailCopied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        (c.sublabel && c.sublabel.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
        );
        return;
      }
      if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Terminal"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl transition-all ${
          hudMode
            ? "border-sky-400/60 bg-[#08121f]/95 shadow-[0_0_40px_rgba(56,189,248,0.22)]"
            : "border-slate-700/80 bg-[#0d1420]/95"
        }`}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-sky-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search or type a command..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <span className="hidden rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400 sm:inline-block">
            Cmd + K
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close Command Terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-slate-400">
              No matching commands found.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={cmd.action}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                    active
                      ? hudMode
                        ? "bg-sky-500/20 text-white ring-1 ring-sky-400/50"
                        : "bg-slate-800/90 text-white"
                      : "text-slate-300 hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0">{cmd.icon}</span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{cmd.label}</div>
                      {cmd.sublabel && (
                        <div className="truncate text-xs text-slate-400">
                          {cmd.sublabel}
                        </div>
                      )}
                    </div>
                  </div>
                  {cmd.shortcut && (
                    <kbd className="shrink-0 rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                      {cmd.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/60 px-4 py-2 font-mono text-[11px] text-slate-400">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <a
            href={PROFILE.resumePath}
            download="Puneet_Tiwari_Resume.pdf"
            className="inline-flex items-center gap-1 text-sky-400 hover:underline"
          >
            <Download className="h-3 w-3" />
            Resume PDF
          </a>
        </div>
      </div>
    </div>
  );
}
