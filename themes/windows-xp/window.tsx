"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import Icon, { type IconName } from "./icons";
import styles from "./xp.module.css";

export type WindowRect = { x: number; y: number; w: number; h: number };

type XpWindowProps = {
  title: string;
  icon: IconName;
  rect: WindowRect;
  z: number;
  active: boolean;
  maximized: boolean;
  /** Layar kecil: jendela selalu penuh dan tidak bisa digeser */
  compact: boolean;
  menubar?: string[];
  onFocus: () => void;
  onMove: (rect: WindowRect) => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onClose: () => void;
  children: ReactNode;
};

const TASKBAR = 34;

const XpWindow = ({
  title,
  icon,
  rect,
  z,
  active,
  maximized,
  compact,
  menubar,
  onFocus,
  onMove,
  onMinimize,
  onToggleMaximize,
  onClose,
  children,
}: XpWindowProps) => {
  const drag = useRef<{ mode: "move" | "resize"; startX: number; startY: number; rect: WindowRect } | null>(null);
  const full = maximized || compact;

  const startDrag = (mode: "move" | "resize", event: ReactPointerEvent<HTMLElement>) => {
    if (full || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { mode, startX: event.clientX, startY: event.clientY, rect };
    onFocus();
  };

  const onDrag = (event: ReactPointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const maxY = window.innerHeight - TASKBAR - 30;
    if (state.mode === "move") {
      onMove({
        ...state.rect,
        // sisakan minimal 80px jendela di layar supaya tidak hilang
        x: Math.min(Math.max(state.rect.x + dx, 80 - state.rect.w), window.innerWidth - 80),
        y: Math.min(Math.max(state.rect.y + dy, 0), maxY),
      });
    } else {
      onMove({
        ...state.rect,
        w: Math.max(280, state.rect.w + dx),
        h: Math.max(180, state.rect.h + dy),
      });
    }
  };

  const endDrag = () => {
    drag.current = null;
  };

  const style = full
    ? { left: 0, top: 0, width: "100%", height: `calc(100% - ${TASKBAR}px)`, zIndex: z, borderRadius: 0 }
    : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: z };

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      className={`${styles.window} ${active ? "" : styles.windowInactive}`}
      style={style}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.12 }}
      onPointerDownCapture={onFocus}
    >
      <header
        className={styles.titlebar}
        onPointerDown={(event) => startDrag("move", event)}
        onPointerMove={onDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={compact ? undefined : onToggleMaximize}
      >
        <span className={styles.titleIcon}>
          <Icon name={icon} />
        </span>
        <span className={styles.title}>{title}</span>
        <span className={styles.controls}>
          <button type="button" className={styles.controlButton} onClick={onMinimize} aria-label="Minimize">
            <svg viewBox="0 0 10 10" aria-hidden>
              <rect x="1" y="7" width="5" height="2" fill="currentColor" />
            </svg>
          </button>
          {!compact && (
            <button
              type="button"
              className={styles.controlButton}
              onClick={onToggleMaximize}
              aria-label={maximized ? "Restore" : "Maximize"}
            >
              <svg viewBox="0 0 10 10" aria-hidden>
                <rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <rect x="1" y="1" width="8" height="2" fill="currentColor" />
              </svg>
            </button>
          )}
          <button
            type="button"
            className={`${styles.controlButton} ${styles.controlClose}`}
            onClick={onClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 10 10" aria-hidden>
              <path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </span>
      </header>

      {menubar && (
        <nav className={styles.menubar} aria-hidden>
          {menubar.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
      )}

      <div className={styles.body}>{children}</div>

      {!full && (
        <span
          aria-hidden
          className={styles.resize}
          onPointerDown={(event) => startDrag("resize", event)}
          onPointerMove={onDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
      )}
    </motion.section>
  );
};

export default XpWindow;
