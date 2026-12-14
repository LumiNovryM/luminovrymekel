"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Chidori: petir ungu-putih yang memercik di sekitar children saat `active`.
 * Digambar di <canvas> yang sedikit lebih besar dari elemennya.
 * Mati total saat prefers-reduced-motion.
 */

const PAD = 28;

function bolt(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // mulai dari titik acak di tepi elemen, menjalar keluar
  const side = Math.floor(Math.random() * 4);
  const inner = { x: PAD, y: PAD, w: w - PAD * 2, h: h - PAD * 2 };
  let x = inner.x + (side === 1 ? inner.w : side === 3 ? 0 : Math.random() * inner.w);
  let y = inner.y + (side === 2 ? inner.h : side === 0 ? 0 : Math.random() * inner.h);
  const base =
    side === 0 ? -Math.PI / 2 : side === 1 ? 0 : side === 2 ? Math.PI / 2 : Math.PI;

  ctx.beginPath();
  ctx.moveTo(x, y);
  const segments = 4 + Math.floor(Math.random() * 4);
  for (let i = 0; i < segments; i++) {
    const angle = base + (Math.random() - 0.5) * 1.9;
    const length = 5 + Math.random() * 9;
    x += Math.cos(angle) * length;
    y += Math.sin(angle) * length;
    ctx.lineTo(x, y);
  }
  ctx.stroke();
}

const Chidori = ({
  active,
  children,
  className = "",
}: {
  active: boolean;
  children: ReactNode;
  className?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (!active || reduceMotion) return;

    let frame = 0;
    let last = 0;
    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (time - last < 55) return; // ±18 fps terasa lebih "kasar" seperti listrik
      last = time;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "#a058e0";
      ctx.shadowBlur = 10;
      ctx.strokeStyle = "rgba(196, 160, 255, 0.85)";
      ctx.lineWidth = 2.2;
      const count = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) bolt(ctx, width, height);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 2; i++) bolt(ctx, width, height);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, reduceMotion]);

  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute"
        style={{ inset: -PAD, width: `calc(100% + ${PAD * 2}px)`, height: `calc(100% + ${PAD * 2}px)` }}
      />
    </span>
  );
};

export default Chidori;
