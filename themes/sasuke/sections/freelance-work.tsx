"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { FreelanceJob, WorkShot } from "@/content/types";
import ShotViewer, {
  flattenShots,
  jobsWithShots,
  shotOffset,
  useShotViewer,
} from "@/components/work/shot-viewer";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";

/**
 * Portfolio freelance versi Sasuke: satu job per tab (seperti gulungan misi),
 * gambar job yang dipilih tampil sebagai mozaik dengan bingkai ungu.
 * Klik gambar = lightbox.
 */

const Shot = ({
  shot,
  label,
  sizes,
  className = "",
  onOpen,
}: {
  shot: WorkShot;
  label: string;
  sizes: string;
  className?: string;
  onOpen: () => void;
}) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={label}
    className={`group/shot relative block w-full cursor-zoom-in overflow-hidden rounded-xl border-2 border-[#351d4f] bg-[#0d0820] text-left outline-none transition-[border-color,box-shadow] duration-500 hover:border-[#a058e0] hover:shadow-[0_0_32px_rgba(160,88,224,0.35)] focus-visible:border-[#a058e0] focus-visible:shadow-[0_0_32px_rgba(160,88,224,0.35)] ${className}`}
  >
    <Image
      src={shot.src}
      alt={shot.alt}
      fill
      sizes={sizes}
      className="object-cover object-top transition-transform duration-700 group-hover/shot:scale-[1.02]"
    />
    {/* Gradasi bawah supaya caption terbaca di atas gambar terang */}
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#05050d] via-[#05050d]/70 to-transparent"
    />
    <span className="absolute inset-x-0 bottom-0 p-4 text-[14px] leading-snug text-[#e4e0f0] sm:p-5">
      {shot.caption}
    </span>
  </button>
);

const JobPanel = ({
  job,
  start,
  onOpen,
}: {
  job: FreelanceJob;
  start: number;
  onOpen: (at: number) => void;
}) => {
  const t = useCopy(COPY);
  const [lead, ...rest] = job.shots ?? [];
  if (!lead) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-12">
      <div>
        <p className="text-[14px] text-[#c9a8ff]">
          {job.code} · {job.field}
        </p>
        <h3 className="mt-2 text-[26px] font-semibold leading-tight sm:text-[30px]">{job.title}</h3>
        <p className="mt-4 text-[16px] leading-relaxed text-[#c4c1d4]">{job.summary}</p>
        <dl className="mt-6 grid gap-4 border-t border-[#351d4f] pt-5 text-[14px]">
          <div>
            <dt className="text-[#9d97b3]">{t.delivered}</dt>
            <dd className="mt-1 text-[#e4e0f0]">{job.deliverables}</dd>
          </div>
          <div>
            <dt className="text-[#9d97b3]">{t.tools}</dt>
            <dd className="mt-1 text-[#c9a8ff]">{job.tools.join("  ·  ")}</dd>
          </div>
        </dl>
      </div>

      <div className={`grid gap-4 ${rest.length > 0 ? "sm:grid-cols-2" : ""}`}>
        <Shot
          shot={lead}
          label={t.viewShot(lead.caption)}
          className={`aspect-[16/10] ${rest.length > 0 ? "sm:col-span-2" : ""}`}
          sizes="(min-width: 1152px) 760px, (min-width: 1024px) 64vw, 90vw"
          onOpen={() => onOpen(start)}
        />
        {rest.map((shot, n) => (
          <Shot
            key={shot.src}
            shot={shot}
            label={t.viewShot(shot.caption)}
            className={`aspect-[4/3] ${rest.length === 1 ? "sm:col-span-2 sm:aspect-[16/9]" : ""}`}
            sizes="(min-width: 1152px) 380px, (min-width: 640px) 45vw, 90vw"
            onOpen={() => onOpen(start + n + 1)}
          />
        ))}
      </div>
    </div>
  );
};

const FreelanceWork = ({ jobs: allJobs }: { jobs: FreelanceJob[] }) => {
  const t = useCopy(COPY);
  const jobs = jobsWithShots(allJobs);
  const items = flattenShots(jobs);
  const viewer = useShotViewer();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  if (jobs.length === 0) return null;

  const job = jobs[active] ?? jobs[0];

  // Panah kiri/kanan pindah tab, sesuai pola tablist WAI-ARIA
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = jobs.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last ? 0 : index + 1
        : event.key === "ArrowLeft"
          ? index === 0 ? last : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="sasuke-work-title"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#05050d] px-6 py-24 text-white sm:px-16 lg:px-28"
    >
      {/* Cahaya ungu samar di belakang mozaik */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/3 h-[520px] w-[520px] rounded-full bg-[#a058e0]/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <p className="flex items-center gap-2 text-[16px] font-bold text-[#a058e0]">
            <Image src="/assets/Sharinggan-Image.png" alt="" width={28} height={28} />
            {t.workKicker}
          </p>
          <h2 id="sasuke-work-title" className="mt-4 text-[28px] font-medium sm:text-[32px]">
            {t.workTitle[0]}
            <span className="text-[#a058e0]">{t.workTitle[1]}</span>
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#c4c1d4]">{t.workBody}</p>
        </header>

        <div
          role="tablist"
          aria-label={t.workTabs}
          className="mt-10 flex gap-2 overflow-x-auto border-b border-[#351d4f] pb-px [scrollbar-width:none]"
        >
          {jobs.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.code}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onTabKey(event, index)}
                className={`relative flex min-h-12 shrink-0 items-center gap-2 px-4 text-[15px] transition-colors ${
                  selected ? "text-white" : "text-[#9d97b3] hover:text-[#e4e0f0]"
                }`}
              >
                <span className={selected ? "text-[#c9a8ff]" : ""}>{item.code}</span>
                {item.title}
                {selected && (
                  <motion.span
                    layoutId={`${baseId}-underline`}
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-[#a058e0] shadow-[0_0_12px_#a058e0]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          className="mt-10"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={job.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <JobPanel job={job} start={shotOffset(jobs, job.code)} onOpen={viewer.open} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ShotViewer
        items={items}
        index={viewer.index}
        onIndex={viewer.setIndex}
        onClose={viewer.close}
        text={t.viewer}
        skin={{
          backdrop: "bg-[#05050d]/95 backdrop-blur-sm font-inter",
          frame: "",
          counter: "text-[14px] font-semibold text-[#a058e0]",
          button:
            "flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-[#a058e0] bg-[#1a0d2e] px-4 text-sm text-white transition-colors hover:bg-[#25123f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a8ff]",
          label: "text-[14px] text-[#c9a8ff]",
          caption: "text-[18px] font-medium leading-snug text-white sm:text-[22px]",
        }}
      />
    </section>
  );
};

export default FreelanceWork;
