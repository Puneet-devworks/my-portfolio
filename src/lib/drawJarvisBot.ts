export interface DrawJarvisBotOptions {
  x: number;
  y: number;
  tilt: number;
  thrusting?: boolean;
  facingLeft?: boolean;
  damaged?: boolean;
  variant?: "red-gold" | "cyan-gold";
  frame?: number;
}

/**
 * Draws an armored flying humanoid J.A.R.V.I.S. mech/suit on an HTML5 2D canvas
 * with helmet visor, chest Arc Reactor, extended repulsor arm, and articulated legs + boot jets.
 */
export function drawJarvisBot(
  ctx: CanvasRenderingContext2D,
  {
    x,
    y,
    tilt,
    thrusting = false,
    facingLeft = false,
    damaged = false,
    variant = "red-gold",
    frame = 0,
  }: DrawJarvisBotOptions
) {
  ctx.save();
  ctx.translate(x, y);
  if (facingLeft) ctx.scale(-1, 1);
  ctx.rotate(tilt);

  const primaryArmor = damaged
    ? "#ef4444"
    : variant === "red-gold"
      ? "#dc2626"
      : "#0f2942";
  const secondaryArmor = variant === "red-gold" ? "#991b1b" : "#1e3a5f";
  const trimColor = "#f59e0b";
  const glowColor = damaged ? "#ef4444" : "#38bdf8";

  const flameLen = (thrusting ? 16 : 9) + Math.sin(frame * 0.6) * 3;

  // 1. Twin Boot Jet Flames (trailing behind legs)
  ctx.save();
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 10;
  for (const legOffsetY of [-5, 5]) {
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(-24, legOffsetY - 2.5);
    ctx.lineTo(-24 - flameLen, legOffsetY);
    ctx.lineTo(-24, legOffsetY + 2.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.moveTo(-24, legOffsetY - 1.2);
    ctx.lineTo(-24 - flameLen * 0.5, legOffsetY);
    ctx.lineTo(-24, legOffsetY + 1.2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 2. Trailing Armored Legs (upper + lower segments)
  ctx.save();
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = 1.3;

  // Back/Lower Leg
  ctx.fillStyle = secondaryArmor;
  ctx.beginPath();
  ctx.roundRect(-24, 2, 16, 6, 2.5);
  ctx.fill();
  ctx.stroke();

  // Front/Upper Leg
  ctx.fillStyle = primaryArmor;
  ctx.beginPath();
  ctx.roundRect(-24, -7, 17, 6.5, 2.5);
  ctx.fill();
  ctx.stroke();

  // Gold Knee Caps
  ctx.fillStyle = trimColor;
  ctx.fillRect(-16, -6.5, 3, 5.5);
  ctx.fillRect(-16, 2.5, 3, 5);
  ctx.restore();

  // 3. Swept-Back Stabilizer Arm (behind torso)
  ctx.save();
  ctx.fillStyle = secondaryArmor;
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.lineTo(-14, -12);
  ctx.lineTo(-17, -9);
  ctx.lineTo(-4, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4. Armored Torso + Gold Chestplate
  ctx.save();
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 12;
  ctx.fillStyle = primaryArmor;
  ctx.strokeStyle = variant === "cyan-gold" ? "#38bdf8" : trimColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-8, -7);
  ctx.lineTo(9, -8);
  ctx.lineTo(11, 6);
  ctx.lineTo(-8, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold Shoulder Pauldron
  ctx.fillStyle = trimColor;
  ctx.beginPath();
  ctx.arc(6, -6, 4.2, 0, Math.PI * 2);
  ctx.fill();

  // Glowing Arc Reactor Core on Chest
  ctx.fillStyle = "#e0f2fe";
  ctx.beginPath();
  ctx.arc(3, 0, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // 5. Outstretched Forward Repulsor Arm + Palm Emitter
  ctx.save();
  ctx.fillStyle = primaryArmor;
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(7, 1, 16, 5.5, 2.5);
  ctx.fill();
  ctx.stroke();

  // Glowing Palm Repulsor Node
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#e0f2fe";
  ctx.beginPath();
  ctx.arc(23.5, 3.8, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. Mech Helmet Head + Gold Faceplate + Cyan Visor Eyes
  ctx.save();
  ctx.fillStyle = primaryArmor;
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(12, -10, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Gold Faceplate
  ctx.fillStyle = trimColor;
  ctx.beginPath();
  ctx.roundRect(12, -14, 5.8, 8, 2);
  ctx.fill();

  // Glowing Cyan Visor Eye
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 8;
  ctx.fillStyle = "#e0f2fe";
  ctx.fillRect(14.5, -12, 3.5, 2.2);
  ctx.restore();

  ctx.restore();
}
