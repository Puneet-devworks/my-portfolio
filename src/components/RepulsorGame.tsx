"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Shield, Trophy, X, Zap } from "lucide-react";
import { drawJarvisBot } from "@/lib/drawJarvisBot";

interface RepulsorGameProps {
  onClose: () => void;
}

interface DroneObstacle {
  x: number;
  y: number;
  vx: number;
  radius: number;
  label: "BUG" | "500 ERROR";
  hp: number;
}

interface TechCore {
  x: number;
  y: number;
  vx: number;
  label: "React" | "Next.js" | "Spring Boot" | "AWS";
  color: string;
  pulse: number;
}

interface Beam {
  x: number;
  y: number;
  vx: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

const CORE_TYPES: Array<{ label: TechCore["label"]; color: string }> = [
  { label: "React", color: "#38bdf8" },
  { label: "Next.js", color: "#e2e8f0" },
  { label: "Spring Boot", color: "#4ade80" },
  { label: "AWS", color: "#f59e0b" },
];

const HIGH_SCORE_KEY = "pt_jarvis_repulsor_highscore";

export function RepulsorGame({ onClose }: RepulsorGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [uptime, setUptime] = useState(99.9);
  const [gameOver, setGameOver] = useState(false);

  const stateRef = useRef({
    playerY: 160,
    playerVy: 0,
    thrusting: false,
    score: 0,
    uptime: 99.9,
    gameOver: false,
    drones: [] as DroneObstacle[],
    cores: [] as TechCore[],
    beams: [] as Beam[],
    particles: [] as Particle[],
    floatingTexts: [] as FloatingText[],
    frameCount: 0,
    lastTapAt: 0,
    skylineOffset: 0,
    invulnFrames: 0,
    width: 820,
    height: 320,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      if (saved) setHighScore(Number(saved) || 0);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const syncHighScore = useCallback((nextScore: number) => {
    setHighScore((prev) => {
      const updated = Math.max(prev, nextScore);
      try {
        localStorage.setItem(HIGH_SCORE_KEY, String(updated));
      } catch {
        // Ignore storage failures
      }
      return updated;
    });
  }, []);

  const resetGame = useCallback(() => {
    const s = stateRef.current;
    s.playerY = s.height * 0.48;
    s.playerVy = 0;
    s.thrusting = false;
    s.score = 0;
    s.uptime = 99.9;
    s.gameOver = false;
    s.drones = [];
    s.cores = [];
    s.beams = [];
    s.particles = [];
    s.floatingTexts = [];
    s.frameCount = 0;
    s.invulnFrames = 24;
    setScore(0);
    setUptime(99.9);
    setGameOver(false);
  }, []);

  const fireBeam = useCallback(() => {
    const s = stateRef.current;
    if (s.gameOver) return;
    if (s.beams.length >= 6) return;
    s.beams.push({ x: 112, y: s.playerY + 4, vx: 11.5 });
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        stateRef.current.thrusting = true;
      } else if (e.code === "KeyF") {
        e.preventDefault();
        fireBeam();
      } else if (e.code === "KeyR" && stateRef.current.gameOver) {
        e.preventDefault();
        resetGame();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        stateRef.current.thrusting = false;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [fireBeam, resetGame]);

  // Main Canvas Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(300, Math.floor(rect.width));
      const height = Math.min(340, Math.max(240, Math.floor(width * 0.36)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      stateRef.current.width = width;
      stateRef.current.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;

    const spawnBurst = (x: number, y: number, color: string, count = 10) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 1.5 + Math.random() * 3.5;
        stateRef.current.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 24 + Math.random() * 12,
          color,
        });
      }
    };

    const tick = () => {
      const s = stateRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = canvas.width / s.width;
      ctx.save();
      ctx.scale(dpr, dpr);

      // Background & Blueprint Grid
      ctx.fillStyle = "#060c16";
      ctx.fillRect(0, 0, s.width, s.height);

      ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
      ctx.lineWidth = 1;
      const gridStep = 32;
      const offset = s.skylineOffset % gridStep;
      for (let gx = -offset; gx < s.width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, s.height);
        ctx.stroke();
      }
      for (let gy = 0; gy < s.height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(s.width, gy);
        ctx.stroke();
      }

      // Holographic Skyline Silhouette
      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.fillStyle = "rgba(14, 28, 48, 0.45)";
      const bWidth = 56;
      const numB = Math.ceil(s.width / bWidth) + 2;
      for (let i = 0; i < numB; i++) {
        const bx = i * bWidth - (s.skylineOffset % bWidth);
        const seed = Math.floor(s.skylineOffset / bWidth) + i;
        const bh = 32 + ((seed * 37) % 68);
        ctx.fillRect(bx, s.height - bh, bWidth - 6, bh);
        ctx.strokeRect(bx, s.height - bh, bWidth - 6, bh);
      }

      if (!s.gameOver) {
        s.frameCount += 1;
        s.skylineOffset += 2.6;
        if (s.invulnFrames > 0) s.invulnFrames -= 1;

        // Player Physics
        if (s.thrusting) {
          s.playerVy -= 0.62;
          if (s.frameCount % 2 === 0) {
            s.particles.push({
              x: 68,
              y: s.playerY + 6,
              vx: -2.4 - Math.random() * 1.5,
              vy: 1.2 + Math.random(),
              life: 14,
              color: "#38bdf8",
            });
          }
        } else {
          s.playerVy += 0.34;
        }
        s.playerVy = Math.max(-7.2, Math.min(7.2, s.playerVy));
        s.playerY += s.playerVy;
        s.playerY = Math.max(26, Math.min(s.height - 28, s.playerY));

        // Spawn Drones
        const spawnEvery = Math.max(40, 74 - Math.floor(s.score / 250) * 4);
        if (s.frameCount % spawnEvery === 0) {
          s.drones.push({
            x: s.width + 30,
            y: 34 + Math.random() * (s.height - 74),
            vx: 3.4 + Math.min(3.5, s.score / 400),
            radius: 17,
            label: Math.random() > 0.45 ? "BUG" : "500 ERROR",
            hp: 1,
          });
        }

        // Spawn Tech Cores
        if (s.frameCount % 88 === 0) {
          const coreType = CORE_TYPES[Math.floor(Math.random() * CORE_TYPES.length)];
          s.cores.push({
            x: s.width + 24,
            y: 36 + Math.random() * (s.height - 80),
            vx: 2.9,
            label: coreType.label,
            color: coreType.color,
            pulse: 0,
          });
        }

        // Update Beams & Check Drone Hits
        for (let bi = s.beams.length - 1; bi >= 0; bi--) {
          const beam = s.beams[bi];
          beam.x += beam.vx;
          if (beam.x > s.width + 20) {
            s.beams.splice(bi, 1);
            continue;
          }
          for (let di = s.drones.length - 1; di >= 0; di--) {
            const drone = s.drones[di];
            const dist = Math.hypot(beam.x - drone.x, beam.y - drone.y);
            if (dist < drone.radius + 12) {
              spawnBurst(drone.x, drone.y, "#f59e0b", 12);
              s.drones.splice(di, 1);
              s.beams.splice(bi, 1);
              s.score += 100;
              s.floatingTexts.push({
                x: drone.x,
                y: drone.y - 10,
                text: "+100 XP",
                color: "#38bdf8",
                life: 36,
              });
              setScore(s.score);
              syncHighScore(s.score);
              break;
            }
          }
        }

        // Update Cores
        for (let ci = s.cores.length - 1; ci >= 0; ci--) {
          const core = s.cores[ci];
          core.x -= core.vx;
          core.pulse += 0.1;
          if (core.x < -40) {
            s.cores.splice(ci, 1);
            continue;
          }
          const dist = Math.hypot(88 - core.x, s.playerY - core.y);
          if (dist < 28) {
            spawnBurst(core.x, core.y, core.color, 10);
            s.cores.splice(ci, 1);
            s.score += 150;
            s.floatingTexts.push({
              x: core.x,
              y: core.y - 10,
              text: "+150 XP",
              color: "#fcd34d",
              life: 36,
            });
            s.uptime = Math.min(100, Number((s.uptime + 0.05).toFixed(2)));
            setScore(s.score);
            setUptime(s.uptime);
            syncHighScore(s.score);
          }
        }

        // Update Drones & Player Collision
        for (let di = s.drones.length - 1; di >= 0; di--) {
          const drone = s.drones[di];
          drone.x -= drone.vx;
          if (drone.x < -40) {
            s.drones.splice(di, 1);
            continue;
          }
          const dist = Math.hypot(88 - drone.x, s.playerY - drone.y);
          if (dist < drone.radius + 18 && s.invulnFrames === 0) {
            spawnBurst(88, s.playerY, "#ef4444", 14);
            s.drones.splice(di, 1);
            s.invulnFrames = 36;
            s.score = Math.max(0, s.score - 75);
            s.floatingTexts.push({
              x: 88,
              y: s.playerY - 18,
              text: "-75 XP",
              color: "#f87171",
              life: 44,
            });
            setScore(s.score);
            s.uptime = Number((s.uptime - 15).toFixed(1));
            if (s.uptime <= 40) {
              s.uptime = 0;
              s.gameOver = true;
              setGameOver(true);
              syncHighScore(s.score);
            }
            setUptime(s.uptime);
          }
        }
      }

      // Draw Beams
      for (const beam of s.beams) {
        ctx.save();
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(beam.x - 16, beam.y - 2.5, 28, 5);
        ctx.restore();
      }

      // Draw Tech Cores
      for (const core of s.cores) {
        const r = 13 + Math.sin(core.pulse) * 2;
        ctx.save();
        ctx.shadowColor = core.color;
        ctx.shadowBlur = 14;
        ctx.strokeStyle = core.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(core.x, core.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(8, 17, 30, 0.85)";
        ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.font = "600 9px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText(core.label, core.x, core.y - r - 6);
        ctx.restore();
      }

      // Draw Red BUG / 500 ERROR Drones
      for (const drone of s.drones) {
        ctx.save();
        ctx.shadowColor = "#ef4444";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "rgba(127, 29, 29, 0.9)";
        ctx.strokeStyle = "#f87171";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(drone.x, drone.y, drone.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Drone legs/antennae
        ctx.beginPath();
        ctx.moveTo(drone.x - 18, drone.y - 10);
        ctx.lineTo(drone.x - 10, drone.y - 5);
        ctx.moveTo(drone.x + 18, drone.y - 10);
        ctx.lineTo(drone.x + 10, drone.y - 5);
        ctx.stroke();

        ctx.fillStyle = "#fecaca";
        ctx.font = "700 9px ui-monospace, monospace";
        ctx.textAlign = "center";
        ctx.fillText(drone.label, drone.x, drone.y + 3);
        ctx.restore();
      }

      // Draw Armored J.A.R.V.I.S. Mech Flyer
      const blink = s.invulnFrames > 0 && Math.floor(s.invulnFrames / 4) % 2 === 0;
      if (!blink) {
        drawJarvisBot(ctx, {
          x: 88,
          y: s.playerY,
          tilt: s.playerVy * 0.045,
          thrusting: s.thrusting,
          damaged: s.invulnFrames > 20,
          variant: "red-gold",
          frame: s.frameCount,
        });
      }

      // Floating XP Popups
      for (let fi = s.floatingTexts.length - 1; fi >= 0; fi--) {
        const ft = s.floatingTexts[fi];
        ft.y -= 0.7;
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

      // Update & Draw Particles
      for (let pi = s.particles.length - 1; pi >= 0; pi--) {
        const p = s.particles[pi];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (p.life <= 0) {
          s.particles.splice(pi, 1);
          continue;
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / 30);
        ctx.fillRect(p.x, p.y, 3, 3);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [syncHighScore]);

  const handleCanvasPointerDown = () => {
    const now = Date.now();
    if (now - stateRef.current.lastTapAt < 260) {
      fireBeam();
    }
    stateRef.current.lastTapAt = now;
    stateRef.current.thrusting = true;
  };

  const handleCanvasPointerUp = () => {
    stateRef.current.thrusting = false;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-sky-400/50 bg-[#07101c]/95 shadow-[0_0_36px_rgba(56,189,248,0.2)]">
        {/* Top HUD Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-500/30 bg-sky-950/30 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            <span className="font-mono text-xs font-bold tracking-wider text-sky-200 uppercase">
              REPULSOR FLIGHT SIMULATION // HUD CANVAS
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <span className="text-amber-300">
              ARCH SCORE: <strong className="text-white">{score}</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <Shield className="h-3.5 w-3.5" />
              UPTIME: <strong>{uptime}%</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-sky-300">
              <Trophy className="h-3.5 w-3.5 text-amber-400" />
              BEST: <strong>{highScore}</strong>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:border-sky-400 hover:text-white"
              aria-label="Close Repulsor Flight Sim"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Canvas Viewport */}
        <div ref={containerRef} className="relative w-full select-none">
          <canvas
            ref={canvasRef}
            onPointerDown={handleCanvasPointerDown}
            onPointerUp={handleCanvasPointerUp}
            onPointerLeave={handleCanvasPointerUp}
            onPointerCancel={handleCanvasPointerUp}
            className="block w-full cursor-crosshair touch-none"
          />

          {/* Mobile / Quick Fire Overlay Button */}
          {!gameOver && (
            <button
              type="button"
              onClick={fireBeam}
              className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/25 px-3 py-1.5 font-mono text-xs font-bold text-sky-100 backdrop-blur-md active:scale-95"
            >
              <Zap className="h-3.5 w-3.5 text-amber-300" />
              <span>⚡ BLAST [F]</span>
            </button>
          )}

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 p-4 text-center backdrop-blur-sm">
              <span className="font-mono text-xs tracking-widest text-rose-400 uppercase">
                SYSTEM UPTIME CRITICAL
              </span>
              <h4 className="mt-1 text-2xl font-bold text-white">
                Simulation Ended · Score {score}
              </h4>
              <p className="mt-1 font-mono text-xs text-slate-300">
                High Score: {highScore} XP
              </p>
              <button
                type="button"
                onClick={resetGame}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-sky-400 bg-sky-500/20 px-4 py-2 font-mono text-xs font-bold text-sky-100 hover:bg-sky-500/35"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>INSTANT RESTART [R]</span>
              </button>
            </div>
          )}
        </div>

        {/* Control Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-500/25 bg-[#050a12] px-4 py-2 font-mono text-[11px] text-slate-400">
          <span>
            [ SPACE / HOLD / CLICK ]: THRUST UP · [ F / DOUBLE-TAP ]: REPULSOR BEAM
          </span>
          <span className="text-sky-300">
            Collect React, Next.js, Spring Boot &amp; AWS cores · Blast BUG / 500 drones
          </span>
        </div>
      </div>
    </div>
  );
}
