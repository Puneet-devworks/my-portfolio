"use client";

import { useEffect, useRef } from "react";

interface CursorGlowProps {
  hudMode: boolean;
}

/**
 * GPU-composited ambient cursor glow.
 * Updates transform directly via ref + rAF (zero React re-renders on pointer move)
 * and sleeps automatically when the cursor settles.
 */
export function CursorGlow({ hudMode }: CursorGlowProps) {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let rafId = 0;
    let running = false;
    let visible = false;

    const renderFrame = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.35 && Math.abs(dy) < 0.35) {
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
        running = false;
        return;
      }

      currentX += dx * 0.22;
      currentY += dy * 0.22;
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      rafId = requestAnimationFrame(renderFrame);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        el.style.opacity = "1";
      }
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onPointerLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={glowRef}
        style={{
          width: 480,
          height: 480,
          opacity: 0,
          willChange: "transform, opacity",
          background: hudMode
            ? "radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(245, 158, 11, 0.06) 38%, rgba(56, 189, 248, 0) 70%)"
            : "radial-gradient(circle, rgba(59, 130, 246, 0.13) 0%, rgba(56, 189, 248, 0.05) 36%, rgba(11, 15, 23, 0) 70%)",
        }}
        className="rounded-full transition-opacity duration-300"
      />
    </div>
  );
}
