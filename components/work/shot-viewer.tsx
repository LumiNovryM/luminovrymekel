"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FreelanceJob, WorkShot } from "@/content/types";

/**
 * Lightbox bersama untuk galeri hasil kerja freelance.
 * Perilakunya sama di semua tema (Esc, panah kiri/kanan, fokus terkunci di dialog),
 * tampilannya diatur tiap tema lewat `skin`.
 */

export type ViewerItem = WorkShot & {
  /** Mis. "#008 · Instagram keyword scraper" */
  label: string;
};

export type ViewerSkin = {
  /** Lapisan gelap di belakang gambar */
  backdrop: string;
  /** Teks caption & label */
  caption: string;
  /** Label kecil di atas caption */
  label: string;
  /** Tombol tutup, prev, next */
  button: string;
  /** Penghitung "02 / 08" */
  counter: string;
  /** Kelas tambahan untuk bingkai gambar */
  frame?: string;
};

export type ViewerText = {
  close: string;
  previous: string;
  next: string;
  /** Label dialog untuk screen reader */
  dialog: string;
};

/** Semua gambar dari job yang punya shots, diratakan jadi satu urutan untuk lightbox */
export function flattenShots(jobs: FreelanceJob[]): ViewerItem[] {
  return jobs.flatMap((job) =>
    (job.shots ?? []).map((shot) => ({ ...shot, label: `${job.code} · ${job.title}` })),
  );
}

/** Job yang punya bukti visual saja, urutan tetap seperti di data */
export function jobsWithShots(jobs: FreelanceJob[]) {
  return jobs.filter((job) => (job.shots?.length ?? 0) > 0);
}

/** Posisi gambar pertama milik job tertentu di urutan flattenShots */
export function shotOffset(jobs: FreelanceJob[], code: string) {
  let offset = 0;
  for (const job of jobs) {
    if (job.code === code) return offset;
    offset += job.shots?.length ?? 0;
  }
  return 0;
}

/** State lightbox: null = tertutup */
export function useShotViewer() {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((at: number) => setIndex(at), []);
  const close = useCallback(() => setIndex(null), []);
  return { index, open, close, setIndex };
}

const pad = (n: number) => String(n).padStart(2, "0");

const ShotViewer = ({
  items,
  index,
  onIndex,
  onClose,
  skin,
  text,
}: {
  items: ViewerItem[];
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
  skin: ViewerSkin;
  text: ViewerText;
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null && items.length > 0;
  const current = isOpen ? items[index] : null;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      onIndex((index + step + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  // Kunci scroll halaman, fokus ke tombol tutup, kembalikan fokus saat ditutup
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        go(1);
      } else if (event.key === "ArrowLeft") {
        go(-1);
      } else if (event.key === "Tab" && dialogRef.current) {
        // Fokus tidak boleh keluar dari dialog
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, go, onClose]);

  // Geser di HP untuk pindah gambar
  const touchX = useRef<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={text.dialog}
            className={`fixed inset-0 z-[1100] flex flex-col ${skin.backdrop}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.target === event.currentTarget && onClose()}
            onTouchStart={(event) => {
              touchX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchX.current;
              const end = event.changedTouches[0]?.clientX;
              touchX.current = null;
              if (start === null || end === undefined) return;
              if (Math.abs(end - start) > 48) go(end < start ? 1 : -1);
            }}
          >
            <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-8 sm:pt-6">
              <p className={skin.counter} aria-live="polite">
                {pad(index + 1)} / {pad(items.length)}
              </p>
              <button ref={closeRef} type="button" onClick={onClose} className={skin.button}>
                {text.close}
              </button>
            </div>

            <div
              className="relative min-h-0 flex-1 px-4 py-4 sm:px-20 sm:py-6"
              onClick={(event) => event.target === event.currentTarget && onClose()}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.src}
                  className={`relative h-full w-full ${skin.frame ?? ""}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="100vw"
                    quality={85}
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={text.previous}
                    className={`absolute left-2 top-1/2 hidden -translate-y-1/2 sm:flex ${skin.button}`}
                  >
                    <span aria-hidden>←</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={text.next}
                    className={`absolute right-2 top-1/2 hidden -translate-y-1/2 sm:flex ${skin.button}`}
                  >
                    <span aria-hidden>→</span>
                  </button>
                </>
              )}
            </div>

            <div className="flex items-end justify-between gap-6 px-4 pb-5 sm:px-8 sm:pb-8">
              <div className="min-w-0">
                <p className={skin.label}>{current.label}</p>
                <p className={`mt-1.5 ${skin.caption}`}>{current.caption}</p>
              </div>
              {items.length > 1 && (
                <div className="flex shrink-0 gap-2 sm:hidden">
                  <button type="button" onClick={() => go(-1)} aria-label={text.previous} className={skin.button}>
                    <span aria-hidden>←</span>
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={text.next} className={skin.button}>
                    <span aria-hidden>→</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};

export default ShotViewer;
