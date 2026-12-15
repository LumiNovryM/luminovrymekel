"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import type { Portfolio } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY, type XpCopy } from "./copy";
import { APPS, type AppId } from "./apps";
import Icon from "./icons";
import StartMenu from "./start-menu";
import XpWindow, { type WindowRect } from "./window";
import styles from "./xp.module.css";
import wallpaper from "@/public/assets/xp/wallpaper.webp";

type Win = {
  key: string;
  app: AppId;
  payload?: string;
  rect: WindowRect;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

const desktopIcons = (t: XpCopy): { app: AppId; label: string }[] => [
  { app: "about", label: t.places.about },
  { app: "services", label: t.places.services },
  { app: "experience", label: t.places.experience },
  { app: "skills", label: t.places.skills },
  { app: "projects", label: t.places.projects },
  { app: "pictures", label: t.places.pictures },
  { app: "contact", label: t.places.contact },
  { app: "cv", label: t.cvFile },
  { app: "readme", label: t.readmeFile },
  { app: "recycle", label: t.recycleBin },
];

/** Bukit hijau & langit, dirender dari SVG noise jadi gambar (bukan aset Microsoft) */
const Wallpaper = () => (
  <Image
    src={wallpaper}
    alt=""
    fill
    priority
    sizes="100vw"
    placeholder="blur"
    className={styles.wallpaper}
    style={{ objectFit: "cover", objectPosition: "50% 60%" }}
  />
);

const Clock = () => {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 15_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return (
    <time>
      {now
        ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
        : ""}
    </time>
  );
};

const COMPACT_QUERY = "(max-width: 639px)";

function subscribeCompact(onChange: () => void) {
  const query = window.matchMedia(COMPACT_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Layar kecil: jendela dibuka penuh, tanpa drag */
function useCompact() {
  return useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  );
}

const Desktop = ({
  data,
  onLogOff,
  onShutdown,
}: {
  data: Portfolio;
  onLogOff: () => void;
  onShutdown: () => void;
}) => {
  const compact = useCompact();
  const t = useCopy(COPY);
  const [windows, setWindows] = useState<Win[]>([]);
  const [selected, setSelected] = useState<AppId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [balloon, setBalloon] = useState(true);
  const zRef = useRef(10);
  const opened = useRef(0);

  const topKey = windows
    .filter((win) => !win.minimized)
    .sort((a, b) => b.z - a.z)[0]?.key;

  const focus = useCallback((key: string) => {
    setWindows((prev) => {
      const target = prev.find((win) => win.key === key);
      if (!target) return prev;
      if (target.z === zRef.current && !target.minimized) return prev;
      zRef.current += 1;
      return prev.map((win) =>
        win.key === key ? { ...win, z: zRef.current, minimized: false } : win,
      );
    });
  }, []);

  const open = useCallback((app: AppId, payload?: string) => {
    setStartOpen(false);
    // Picture viewer cuma satu jendela (seperti XP asli): buka gambar lain = ganti isinya
    const key = payload && !APPS[app].single ? `${app}:${payload}` : app;
    setWindows((prev) => {
      zRef.current += 1;
      if (prev.some((win) => win.key === key)) {
        return prev.map((win) =>
          win.key === key
            ? { ...win, payload, z: zRef.current, minimized: false }
            : win,
        );
      }
      const { w, h } = APPS[app].size;
      const vw = window.innerWidth;
      const vh = window.innerHeight - 34;
      const width = Math.min(w, vw - 24);
      const height = Math.min(h, vh - 24);
      const cascade = (opened.current++ % 6) * 28;
      const x = Math.max(
        12,
        Math.min((vw - width) / 2 - 80 + cascade, vw - width - 12),
      );
      const y = Math.max(
        12,
        Math.min((vh - height) / 2 - 60 + cascade, vh - height - 12),
      );
      return [
        ...prev,
        {
          key,
          app,
          payload,
          rect: { x, y, w: width, h: height },
          z: zRef.current,
          minimized: false,
          maximized: false,
        },
      ];
    });
  }, []);

  const update = (key: string, patch: Partial<Win>) =>
    setWindows((prev) =>
      prev.map((win) => (win.key === key ? { ...win, ...patch } : win)),
    );

  const close = (key: string) =>
    setWindows((prev) => prev.filter((win) => win.key !== key));

  // Buka "About Me" otomatis supaya pengunjung langsung lihat isi
  useEffect(() => {
    const frame = requestAnimationFrame(() => open("about"));
    const hideBalloon = window.setTimeout(() => setBalloon(false), 12_000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hideBalloon);
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setStartOpen(false);
      if (event.key === "Meta" || (event.ctrlKey && event.key === "Escape"))
        setStartOpen((prev) => !prev);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={styles.root}>
      <div
        className={styles.desktop}
        onPointerDown={(event) => {
          setStartOpen(false);
          if (!(event.target as Element).closest("button, section"))
            setSelected(null);
        }}
      >
        <Wallpaper />

        <ul className={styles.icons} aria-label="Desktop">
          {desktopIcons(t).map((item) => (
            <li key={item.app}>
              <button
                type="button"
                className={`${styles.icon} ${selected === item.app ? styles.iconSelected : ""}`}
                onClick={() => setSelected(item.app)}
                onDoubleClick={() => open(item.app)}
                onKeyDown={(event) => event.key === "Enter" && open(item.app)}
                onPointerUp={(event) =>
                  event.pointerType === "touch" && open(item.app)
                }
              >
                <Icon name={APPS[item.app].icon} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <AnimatePresence>
          {windows
            .filter((win) => !win.minimized)
            .map((win) => {
              const app = APPS[win.app];
              const ctx = { data, payload: win.payload, open, t };
              return (
                <XpWindow
                  key={win.key}
                  title={app.title(ctx)}
                  icon={app.icon}
                  rect={win.rect}
                  z={win.z}
                  active={win.key === topKey}
                  maximized={win.maximized}
                  compact={compact}
                  menubar={compact ? undefined : app.menubar}
                  onFocus={() => focus(win.key)}
                  onMove={(rect) => update(win.key, { rect })}
                  onMinimize={() => update(win.key, { minimized: true })}
                  onToggleMaximize={() =>
                    update(win.key, { maximized: !win.maximized })
                  }
                  onClose={() => close(win.key)}
                >
                  {app.render(ctx)}
                </XpWindow>
              );
            })}
        </AnimatePresence>
      </div>

      {startOpen && (
        <StartMenu
          name={data.profile.name}
          onOpen={open}
          onLogOff={onLogOff}
          onShutdown={onShutdown}
          onClose={() => setStartOpen(false)}
        />
      )}

      {balloon && (
        <div className={styles.balloon} role="status">
          <strong>
            <span style={{ width: 16, height: 16, display: "inline-block" }}>
              <Icon name="info" />
            </span>
            {t.welcome}
          </strong>
          {compact ? t.tipCompact : t.tipDesktop}
          <button
            type="button"
            className={styles.balloonClose}
            onClick={() => setBalloon(false)}
            aria-label={t.closeTip}
          >
            ✕
          </button>
        </div>
      )}

      <footer className={styles.taskbar}>
        <button
          type="button"
          className={`${styles.start} ${startOpen ? styles.startOpen : ""}`}
          onClick={() => setStartOpen((prev) => !prev)}
          aria-expanded={startOpen}
          aria-haspopup="menu"
        >
          <Icon name="start" />
          start
        </button>
        <div className={styles.tasks}>
          {windows.map((win) => {
            const app = APPS[win.app];
            const active = win.key === topKey;
            return (
              <button
                key={win.key}
                type="button"
                className={`${styles.task} ${active ? styles.taskActive : ""}`}
                onClick={() =>
                  active ? update(win.key, { minimized: true }) : focus(win.key)
                }
                title={app.title({ data, payload: win.payload, open, t })}
              >
                <Icon name={app.icon} />
                <span>
                  {app.title({ data, payload: win.payload, open, t })}
                </span>
              </button>
            );
          })}
        </div>
        <div className={styles.tray}>
          <Icon name="volume" />
          <Clock />
        </div>
      </footer>
    </div>
  );
};

export default Desktop;
