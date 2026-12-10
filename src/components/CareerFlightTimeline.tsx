"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  Check,
  Copy,
  Download,
  Navigation,
  Play,
  Square,
  X,
  Zap,
} from "lucide-react";
import { CAREER_WAYPOINTS, PROFILE, type CareerWaypoint } from "@/data/portfolio";
import { drawJarvisBot } from "@/lib/drawJarvisBot";

interface CareerFlightTimelineProps {
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
  onCopyEmail: () => void;
}

interface Drone {
  x: number;
  y: number;
  baseY: number;
  phase: number;
  label: "BUG" | "500";
  alive: boolean;
}

interface TechOrb {
  x: number;
  y: number;
  label: string;
  color: string;
  collected: boolean;
}

interface Beam {
  x: number;
  y: number;
  vx: number;
}

interface RingBurst {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color?: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

const WAYPOINT_FRACTIONS = [0.09, 0.25, 0.42, 0.59, 0.76, 0.91];

export function CareerFlightTimeline({
  onClose,
  onJumpToSection,
  onCopyEmail,
}: CareerFlightTimelineProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [activeWaypointIdx, setActiveWaypointIdx] = useState(2); // Classic Vacations showcase by default
  const [unlockedSet, setUnlockedSet] = useState<Record<string, boolean>>({
    mnnit: true,
    sap: true,
    classic: true,
  });
  const [xp, setXp] = useState(750);
  const [autoCruise, setAutoCruise] = useState(false);
  const [autopilotTarget, setAutopilotTarget] = useState<number | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const activeWaypoint: CareerWaypoint = CAREER_WAYPOINTS[activeWaypointIdx];

  const simRef = useRef({
    width: 960,
    height: 230,
    px: 400,
    py: 105,
    vy: 0,
    vx: 0,
    keys: {
      left: false,
      right: false,
      up: false,
    },
    thrusting: false,
    autoCruise: false,
    autopilotIdx: null as number | null,
    beams: [] as Beam[],
    bursts: [] as RingBurst[],
    floatingTexts: [] as FloatingText[],
    invulnFrames: 0,
    drones: [
      { x: 0.34, y: 0.45, baseY: 0.45, phase: 0, label: "BUG", alive: true },
      { x: 0.51, y: 0.42, baseY: 0.42, phase: 1.5, label: "500", alive: true },
      { x: 0.68, y: 0.46, baseY: 0.46, phase: 2.8, label: "BUG", alive: true },
      { x: 0.84, y: 0.44, baseY: 0.44, phase: 4.1, label: "500", alive: true },
    ] as Drone[],
    orbs: [
      { x: 0.17, y: 0.32, label: "React", color: "#38bdf8", collected: false },
      { x: 0.34, y: 0.25, label: "Next.js", color: "#e2e8f0", collected: false },
      { x: 0.51, y: 0.28, label: "Spring Boot", color: "#4ade80", collected: false },
      { x: 0.68, y: 0.24, label: "AWS", color: "#f59e0b", collected: false },
    ] as TechOrb[],
    unlocked: { mnnit: true, sap: true, classic: true } as Record<string, boolean>,
    activeIdx: 2,
    frame: 0,
  });

  useEffect(() => {
    simRef.current.autoCruise = autoCruise;
  }, [autoCruise]);

  useEffect(() => {
    simRef.current.autopilotIdx = autopilotTarget;
  }, [autopilotTarget]);

  const fireBeam = useCallback(() => {
    const s = simRef.current;
    if (s.beams.length >= 6) return;
    const facingLeft = s.vx < -0.5;
    s.beams.push({
      x: s.px + (facingLeft ? -24 : 24),
      y: s.py + 3,
      vx: facingLeft ? -11 : 11,
    });
  }, []);

  const engageAutopilot = useCallback(
    (idx: number) => {
      setAutopilotTarget(idx);
      setActiveWaypointIdx(idx);
      simRef.current.activeIdx = idx;
      const wp = CAREER_WAYPOINTS[idx];
      if (!simRef.current.unlocked[wp.id]) {
        simRef.current.unlocked[wp.id] = true;
        setUnlockedSet((prev) => ({ ...prev, [wp.id]: true }));
        setXp((prev) => prev + wp.xp);
      }
      onJumpToSection(wp.sectionId);
    },
    [onJumpToSection]
  );

  // Keyboard Flight & Combat Controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const s = simRef.current;
      if (e.code === "ArrowRight" || e.code === "KeyD") {
        s.keys.right = true;
        s.autopilotIdx = null;
        setAutopilotTarget(null);
      } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
        s.keys.left = true;
        s.autopilotIdx = null;
        setAutopilotTarget(null);
      } else if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        s.keys.up = true;
      } else if (e.code === "KeyF") {
        e.preventDefault();
        fireBeam();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const s = simRef.current;
      if (e.code === "ArrowRight" || e.code === "KeyD") s.keys.right = false;
      if (e.code === "ArrowLeft" || e.code === "KeyA") s.keys.left = false;
      if (e.code === "Space" || e.code === "ArrowUp") s.keys.up = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [fireBeam]);

  // Canvas Render & Physics Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(320, Math.floor(rect.width));
      const height = 220;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const prevW = simRef.current.width;
      simRef.current.width = width;
      simRef.current.height = height;
      if (prevW > 0) {
        simRef.current.px = (simRef.current.px / prevW) * width;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;

    const tick = () => {
      const s = simRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      s.frame += 1;
      if (s.invulnFrames > 0) s.invulnFrames -= 1;
      const trackY = s.height - 46;

      // Autopilot Warp or Manual Horizontal Flight
      if (s.autopilotIdx !== null) {
        const targetX = WAYPOINT_FRACTIONS[s.autopilotIdx] * s.width;
        const dx = targetX - s.px;
        if (Math.abs(dx) < 5) {
          s.px = targetX;
          s.vx = 0;
          s.autopilotIdx = null;
          setAutopilotTarget(null);
          s.bursts.push({ x: targetX, y: trackY, radius: 10, alpha: 1 });
        } else {
          s.vx = dx * 0.14;
          s.px += s.vx;
        }
        s.py += (trackY - 78 - s.py) * 0.12;
      } else {
        if (s.keys.right || s.autoCruise) {
          s.vx = Math.min(4.2, s.vx + 0.45);
        } else if (s.keys.left) {
          s.vx = Math.max(-4.2, s.vx - 0.45);
        } else {
          s.vx *= 0.86;
        }

        s.px += s.vx;
        if (s.px < 28) s.px = 28;
        if (s.px > s.width - 28) {
          s.px = s.width - 28;
          if (s.autoCruise) setAutoCruise(false);
        }

        // Vertical Thrust
        if (s.keys.up || s.thrusting) {
          s.vy = Math.max(-5.5, s.vy - 0.55);
        } else {
          s.vy = Math.min(4.5, s.vy + 0.28);
        }
        s.py += s.vy;
        s.py = Math.max(24, Math.min(trackY - 22, s.py));
      }

      // Check Milestone Ring Crossing
      WAYPOINT_FRACTIONS.forEach((frac, idx) => {
        const wx = frac * s.width;
        if (Math.abs(s.px - wx) < 26) {
          const wp = CAREER_WAYPOINTS[idx];
          if (s.activeIdx !== idx) {
            s.activeIdx = idx;
            setActiveWaypointIdx(idx);
          }
          if (!s.unlocked[wp.id]) {
            s.unlocked[wp.id] = true;
            setUnlockedSet((prev) => ({ ...prev, [wp.id]: true }));
            setXp((prev) => prev + wp.xp);
            s.bursts.push({ x: wx, y: trackY, radius: 12, alpha: 1 });
            s.floatingTexts.push({
              x: wx,
              y: trackY - 36,
              text: `+${wp.xp} XP`,
              color: "#38bdf8",
              life: 44,
            });
          }
        }
      });

      // Update Tech Orbs
      for (const orb of s.orbs) {
        if (orb.collected) continue;
        const ox = orb.x * s.width;
        const oy = orb.y * s.height;
        if (Math.hypot(s.px - ox, s.py - oy) < 26) {
          orb.collected = true;
          setXp((prev) => prev + 100);
          s.bursts.push({ x: ox, y: oy, radius: 8, alpha: 1 });
          s.floatingTexts.push({
            x: ox,
            y: oy - 14,
            text: "+100 XP",
            color: "#fcd34d",
            life: 36,
          });
        }
      }

      // Update Beams & Drones
      for (let bi = s.beams.length - 1; bi >= 0; bi--) {
        const beam = s.beams[bi];
        beam.x += beam.vx;
        if (beam.x > s.width + 20) {
          s.beams.splice(bi, 1);
          continue;
        }
        for (const drone of s.drones) {
          if (!drone.alive) continue;
          const dx = drone.x * s.width;
          const dy = drone.y * s.height;
          if (Math.hypot(beam.x - dx, beam.y - dy) < 22) {
            drone.alive = false;
            s.beams.splice(bi, 1);
            setXp((prev) => prev + 120);
            s.bursts.push({ x: dx, y: dy, radius: 10, alpha: 1 });
            s.floatingTexts.push({
              x: dx,
              y: dy - 14,
              text: "+120 XP",
              color: "#38bdf8",
              life: 36,
            });
            break;
          }
        }
      }

      // Check Player Collision with Alive BUG / 500 Drones (deducts XP)
      if (s.invulnFrames === 0 && s.autopilotIdx === null) {
        for (const drone of s.drones) {
          if (!drone.alive) continue;
          const dx = drone.x * s.width;
          const dy = drone.y * s.height;
          if (Math.hypot(s.px - dx, s.py - dy) < 28) {
            s.invulnFrames = 48;
            setXp((prev) => Math.max(0, prev - 100));
            s.bursts.push({ x: s.px, y: s.py, radius: 10, alpha: 1, color: "#ef4444" });
            s.floatingTexts.push({
              x: s.px,
              y: s.py - 20,
              text: "-100 XP",
              color: "#f87171",
              life: 44,
            });
            break;
          }
        }
      }

      // Render
      const dpr = canvas.width / s.width;
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = "#050b14";
      ctx.fillRect(0, 0, s.width, s.height);

      // Blueprint grid
      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < s.width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, s.height);
        ctx.stroke();
      }
      for (let gy = 0; gy < s.height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(s.width, gy);
        ctx.stroke();
      }

      // Horizontal Glowing Timeline Rail
      ctx.save();
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 10;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(WAYPOINT_FRACTIONS[0] * s.width, trackY);
      ctx.lineTo(WAYPOINT_FRACTIONS[WAYPOINT_FRACTIONS.length - 1] * s.width, trackY);
      ctx.stroke();
      ctx.restore();

      // Waypoint Rings & Labels
      WAYPOINT_FRACTIONS.forEach((frac, idx) => {
        const wx = frac * s.width;
        const wp = CAREER_WAYPOINTS[idx];
        const isUnlocked = !!s.unlocked[wp.id];
        const isCurrent = s.activeIdx === idx;

        ctx.save();
        ctx.strokeStyle = isCurrent ? "#f59e0b" : isUnlocked ? "#38bdf8" : "#475569";
        ctx.lineWidth = isCurrent ? 2.5 : 1.5;
        ctx.shadowColor = isCurrent ? "#f59e0b" : "#38bdf8";
        ctx.shadowBlur = isCurrent ? 14 : 6;

        // Concentric base rings
        ctx.beginPath();
        ctx.ellipse(wx, trackY, 18, 6, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(wx, trackY, 6, 0, Math.PI * 2);
        ctx.fillStyle = isCurrent ? "#f59e0b" : isUnlocked ? "#38bdf8" : "#1e293b";
        ctx.fill();

        // Vertical Milestone Ring Gate
        ctx.strokeStyle = isCurrent
          ? "rgba(245, 158, 11, 0.55)"
          : "rgba(56, 189, 248, 0.28)";
        ctx.beginPath();
        ctx.ellipse(wx, trackY - 58, 8, 28, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Label
        ctx.fillStyle = isCurrent ? "#fcd34d" : "#94a3b8";
        ctx.font = "700 10px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText(wp.year, wx, trackY + 18);
        ctx.fillStyle = isCurrent ? "#ffffff" : "#64748b";
        ctx.font = "600 9px ui-sans-serif, system-ui, sans-serif";
        ctx.fillText(wp.shortTitle, wx, trackY + 31);
        ctx.restore();
      });

      // Draw Tech Orbs
      for (const orb of s.orbs) {
        if (orb.collected) continue;
        const ox = orb.x * s.width;
        const oy = orb.y * s.height + Math.sin(s.frame * 0.06 + orb.x * 10) * 4;
        ctx.save();
        ctx.shadowColor = orb.color;
        ctx.shadowBlur = 12;
        ctx.strokeStyle = orb.color;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(ox, oy, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "600 9px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText(orb.label, ox, oy - 16);
        ctx.restore();
      }

      // Draw Drones
      for (const drone of s.drones) {
        if (!drone.alive) continue;
        drone.phase += 0.05;
        drone.y = drone.baseY + Math.sin(drone.phase) * 0.05;
        const dx = drone.x * s.width;
        const dy = drone.y * s.height;
        ctx.save();
        ctx.shadowColor = "#ef4444";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "rgba(127, 29, 29, 0.92)";
        ctx.strokeStyle = "#f87171";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(dx, dy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#fecaca";
        ctx.font = "700 9px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText(drone.label, dx, dy + 3);
        ctx.restore();
      }

      // Draw Repulsor Beams
      for (const beam of s.beams) {
        ctx.save();
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(beam.x - 12, beam.y - 2, 26, 4);
        ctx.restore();
      }

      // Draw Ring Bursts
      for (let i = s.bursts.length - 1; i >= 0; i--) {
        const b = s.bursts[i];
        b.radius += 2.2;
        b.alpha -= 0.04;
        if (b.alpha <= 0) {
          s.bursts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.strokeStyle = b.color ?? "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw Red-and-Gold Armored J.A.R.V.I.S. Mech
      const blink = s.invulnFrames > 0 && Math.floor(s.invulnFrames / 4) % 2 === 0;
      if (!blink) {
        drawJarvisBot(ctx, {
          x: s.px,
          y: s.py,
          tilt: s.vy * 0.04,
          thrusting: s.keys.up || s.thrusting || Math.abs(s.vx) > 0.5,
          facingLeft: s.vx < -0.5,
          damaged: s.invulnFrames > 24,
          variant: "red-gold",
          frame: s.frame,
        });
      }

      // Draw Floating XP Feedback
      for (let fi = s.floatingTexts.length - 1; fi >= 0; fi--) {
        const ft = s.floatingTexts[fi];
        ft.y -= 0.65;
        ft.life -= 1;
        if (ft.life <= 0) {
          s.floatingTexts.splice(fi, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life / 20);
        ctx.fillStyle = ft.color;
        ctx.font = "700 11px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // If user clicks near the track/node, engage Autopilot Warp to nearest waypoint
    if (clickY > rect.height - 75) {
      let nearestIdx = 0;
      let minDist = Infinity;
      WAYPOINT_FRACTIONS.forEach((frac, idx) => {
        const dist = Math.abs(clickX - frac * rect.width);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
      });
      if (minDist < 65) {
        engageAutopilot(nearestIdx);
      }
    }
  };

  const handleCopyBeaconEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onCopyEmail();
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-sky-400/55 bg-[#060d18]/95 shadow-[0_0_40px_rgba(56,189,248,0.2)]">
        {/* Top Protocol Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-500/30 bg-sky-950/35 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <Navigation className="h-4 w-4 text-sky-400" />
            <span className="font-mono text-xs font-bold tracking-wider text-sky-200 uppercase">
              J.A.R.V.I.S. CAREER FLIGHT TIMELINE // MISSION NAVIGATION PROTOCOL
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAutoCruise((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                autoCruise
                  ? "border-amber-400 bg-amber-500/20 text-amber-200"
                  : "border-sky-500/40 bg-slate-900/80 text-sky-200 hover:border-sky-400"
              }`}
            >
              {autoCruise ? (
                <>
                  <Square className="h-3 w-3" />
                  <span>AUTO-CRUISE: ON</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  <span>AUTO-CRUISE</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={fireBeam}
              className="inline-flex items-center gap-1 rounded-md border border-sky-400/60 bg-sky-500/20 px-2.5 py-1 font-mono text-[11px] font-bold text-sky-100 hover:bg-sky-500/35"
            >
              <Zap className="h-3 w-3 text-amber-300" />
              <span>⚡ BLAST [F]</span>
            </button>

            <span className="font-mono text-xs font-bold text-amber-300">
              SCORE: {xp} XP
            </span>

            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:border-sky-400 hover:text-white"
              aria-label="Close Career Flight Timeline"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main Grid: Canvas + Active Waypoint Dossier */}
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div ref={containerRef} className="relative w-full select-none">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                onPointerDown={() => {
                  simRef.current.thrusting = true;
                }}
                onPointerUp={() => {
                  simRef.current.thrusting = false;
                }}
                onPointerLeave={() => {
                  simRef.current.thrusting = false;
                }}
                className="block w-full cursor-pointer touch-none"
              />
            </div>

            {/* Clickable Recruiter Autopilot Waypoint Bar */}
            <div className="grid grid-cols-3 gap-1.5 border-t border-sky-500/25 bg-[#040911] p-2 sm:grid-cols-6">
              {CAREER_WAYPOINTS.map((wp, idx) => {
                const isActive = activeWaypointIdx === idx;
                const isUnlocked = !!unlockedSet[wp.id];
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => engageAutopilot(idx)}
                    className={`rounded-lg border px-2 py-1.5 text-left transition-all ${
                      isActive
                        ? "border-amber-400 bg-amber-500/15 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.22)]"
                        : isUnlocked
                          ? "border-sky-500/35 bg-sky-950/35 text-sky-200 hover:border-sky-400"
                          : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-sky-500/40 hover:text-slate-200"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold">{wp.year}</div>
                    <div className="truncate text-[11px] font-medium">{wp.shortTitle}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Active Waypoint Dossier */}
          <div className="flex flex-col justify-between border-t border-sky-500/30 bg-[#081322]/90 p-4 lg:col-span-4 lg:border-t-0 lg:border-l">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-wider text-amber-400 uppercase">
                  {autopilotTarget !== null
                    ? "AUTOPILOT WARP: ENGAGED"
                    : "ACTIVE WAYPOINT DOSSIER"}
                </span>
                <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                  +{activeWaypoint.xp} XP
                </span>
              </div>

              <h4 className="mt-1.5 text-sm font-bold text-white">
                {activeWaypoint.title}
              </h4>
              <p className="mt-0.5 text-xs font-medium text-sky-300">
                {activeWaypoint.role}
              </p>

              <div className="mt-2 inline-block rounded border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                ⚡ {activeWaypoint.badge}
              </div>

              <ul className="mt-3 space-y-1.5">
                {activeWaypoint.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1">
                {activeWaypoint.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-sky-500/30 bg-sky-950/50 px-1.5 py-0.5 font-mono text-[10px] text-sky-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-sky-500/20 pt-3">
              {activeWaypoint.isContactBeacon && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopyBeaconEmail}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-sky-400/60 bg-sky-500/15 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-sky-100 hover:bg-sky-500/25"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={PROFILE.resumePath}
                    download="Puneet_Tiwari_Resume.pdf"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-amber-400/60 bg-amber-500/15 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-amber-200 hover:bg-amber-500/25"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              )}

              <button
                type="button"
                onClick={() => onJumpToSection(activeWaypoint.sectionId)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/15 px-3 py-2 font-mono text-xs font-bold text-sky-100 transition-colors hover:bg-sky-500/30"
              >
                <span>[ JUMP TO SECTION</span>
                <ArrowDown className="h-3.5 w-3.5" />
                <span>]</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Controls Hint */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-500/25 bg-[#040810] px-4 py-2 font-mono text-[11px] text-slate-400">
          <span>
            [ ←/→ OR A/D ]: FLY HORIZONTAL · [ SPACE/↑/CLICK ]: THRUST · [ F ]: REPULSOR BLAST
          </span>
          <span className="text-amber-300">
            Click any milestone node for Recruiter Autopilot Warp
          </span>
        </div>
      </div>
    </div>
  );
}
