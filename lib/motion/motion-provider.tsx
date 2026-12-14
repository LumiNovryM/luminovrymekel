"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * reducedMotion="user": kalau OS/browser pengunjung set
 * prefers-reduced-motion, semua animasi transform/layout dari motion
 * otomatis dimatikan (opacity & warna tetap jalan).
 *
 * Untuk efek yang bukan dari motion (GSAP, canvas, audio, CSS),
 * cek manual pakai useReducedMotion() dari "motion/react".
 */
const MotionProvider = ({ children }: { children: ReactNode }) => {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
};

export default MotionProvider;
