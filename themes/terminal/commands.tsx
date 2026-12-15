"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Image from "next/image";
import type { FreelanceJob, Portfolio, WorkShot } from "@/content/types";
import { jobsWithShots } from "@/components/work/shot-viewer";
import {
  LOCALES,
  LOCALE_NAMES,
  isLocale,
  type Locale,
} from "@/lib/i18n/locale";
import { THEMES, isThemeId, type ThemeId } from "@/themes/registry";

/* ---------- Teks per bahasa ---------- */

/** Nama command tetap Inggris (ini shell), penjelasan dan outputnya ikut bahasa. */
type Text = string | Record<Locale, string>;

export const tr = (text: Text, locale: Locale) =>
  typeof text === "string" ? text : text[locale];

export const T = {
  en: {
    helpIntro:
      "Click a command or type it. Tab completes, ↑ ↓ walks through history.",
    next: "Next:",
    pastJobs: "Past freelance work: ",
    ready: ". Ready? Run ",
    howItWorks: "how it works: ",
    clientsPrivate: "client names kept private",
    similar: "Got something similar? Run ",
    hireBrief:
      "Send a short brief: what you want to build, timeline and budget.",
    mailSubject: "Project inquiry",
    orSee: "Or see ",
    first: " first.",
    unknownGroup: "unknown group",
    tryWord: "Try",
    detailsPerGroup: "Details per group: ",
    moreOn: "More on ",
    projectNotFound: "project: not found.",
    runProjects: "to see the list.",
    run: "Run",
    rowType: "type",
    rowFor: "for",
    rowWhen: "when",
    rowAbout: "about",
    orGrab: ". Or grab the ",
    downloading: "Downloading",
    nothingHappened: "Nothing happened? ",
    openHere: "Open it here",
    themeNotFound: "not found.",
    alreadyHere: "Already here.",
    switchingTo: "Switching to",
    openingSimple: "Opening the simple view…",
    langUsage: "Languages:",
    langSwitch: "Switching language to",
    langAlready: "Already in",
    notFound: "command not found",
    didYouMean: "did you mean",
    tryHelp: "try",
    rowRole: "role",
    rowAlso: "also",
    rowLocation: "location",
    rowStatus: "status",
    rowProjects: "projects",
    noFile: "No such file",
    noDir: "no such directory",
    sudo: "This incident will be reported.",
    rm: "Nice try. These files are load-bearing.",
    vim: "You can check out any time you like, but you can never leave. (Type exit.)",
    welcomeA: "Need something built? Try ",
    welcomeB: " or ",
    welcomeC: ". Type ",
    welcomeD: " for everything else, or click any underlined word.",
    galleryIntro: "Screens, renders and maps from finished jobs. Private details are blurred.",
    galleryHint: "Click a picture to switch between phosphor and true colour.",
    viewUsage: "Usage: view <job>, for example",
    viewNotFound: "no pictures for that job.",
    trueColour: "true colour",
    phosphor: "phosphor",
    screenshots: "Screenshots: ",
    statusSimple: "SIMPLE VIEW",
    statusSwitch: "SWITCH THEME",
    quickCommands: "Quick commands",
    command: "Command",
  },
  id: {
    helpIntro:
      "Klik command atau ketik. Tab untuk melengkapi, ↑ ↓ untuk menelusuri history.",
    next: "Lanjut:",
    pastJobs: "Freelance yang sudah selesai: ",
    ready: ". Siap? Jalankan ",
    howItWorks: "cara kerja: ",
    clientsPrivate: "nama klien dirahasiakan",
    similar: "Butuh yang mirip? Jalankan ",
    hireBrief:
      "Kirim brief singkat: apa yang mau dibangun, timeline, dan budget.",
    mailSubject: "Tanya project",
    orSee: "Atau lihat ",
    first: " dulu.",
    unknownGroup: "grup tidak dikenal",
    tryWord: "Coba",
    detailsPerGroup: "Detail per grup: ",
    moreOn: "Lainnya di ",
    projectNotFound: "project: tidak ditemukan.",
    runProjects: "untuk lihat daftarnya.",
    run: "Jalankan",
    rowType: "jenis",
    rowFor: "untuk",
    rowWhen: "kapan",
    rowAbout: "tentang",
    orGrab: ". Atau ambil ",
    downloading: "Mengunduh",
    nothingHappened: "Tidak terjadi apa-apa? ",
    openHere: "Buka di sini",
    themeNotFound: "tidak ditemukan.",
    alreadyHere: "Sudah di sini.",
    switchingTo: "Pindah ke",
    openingSimple: "Membuka versi simpel…",
    langUsage: "Bahasa:",
    langSwitch: "Ganti bahasa ke",
    langAlready: "Sudah pakai",
    notFound: "command tidak ditemukan",
    didYouMean: "maksudnya",
    tryHelp: "coba",
    rowRole: "peran",
    rowAlso: "juga",
    rowLocation: "lokasi",
    rowStatus: "status",
    rowProjects: "project",
    noFile: "File tidak ada",
    noDir: "folder tidak ada",
    sudo: "Kejadian ini akan dilaporkan.",
    rm: "Nice try. File ini penyangga bangunan.",
    vim: "Kamu bisa masuk kapan saja, tapi tidak akan pernah bisa keluar. (Ketik exit.)",
    welcomeA: "Butuh sesuatu dibuatkan? Coba ",
    welcomeB: " atau ",
    welcomeC: ". Ketik ",
    welcomeD: " untuk yang lain, atau klik kata yang bergaris bawah.",
    galleryIntro: "Layar, render, dan peta dari job yang sudah selesai. Detail pribadi diburamkan.",
    galleryHint: "Klik gambar untuk ganti antara warna fosfor dan warna asli.",
    viewUsage: "Cara pakai: view <job>, contoh",
    viewNotFound: "tidak ada gambar untuk job itu.",
    trueColour: "warna asli",
    phosphor: "fosfor",
    screenshots: "Tangkapan layar: ",
    statusSimple: "VERSI SIMPEL",
    statusSwitch: "GANTI TEMA",
    quickCommands: "Command cepat",
    command: "Command",
  },
} satisfies Record<Locale, Record<string, string>>;

/* ---------- Konteks & potongan UI ---------- */

export const TerminalContext = createContext<{
  execute: (input: string) => void;
}>({
  execute: () => {},
});

/** Kata yang bisa diklik untuk menjalankan command (penting di HP) */
export const Cmd = ({
  run,
  children,
}: {
  run: string;
  children?: ReactNode;
}) => {
  const { execute } = useContext(TerminalContext);
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        execute(run);
      }}
      className="text-[#c6ffcf] underline decoration-[#c6ffcf]/40 underline-offset-4 hover:decoration-[#c6ffcf] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c6ffcf]"
    >
      {children ?? run}
    </button>
  );
};

const Dim = ({ children }: { children: ReactNode }) => (
  <span className="text-[#3f9a5a]">{children}</span>
);
const Accent = ({ children }: { children: ReactNode }) => (
  <span className="text-[#c6ffcf]">{children}</span>
);
const Blue = ({ children }: { children: ReactNode }) => (
  <span className="text-[#7dffa0]">{children}</span>
);
const Warn = ({ children }: { children: ReactNode }) => (
  <span className="text-[#e4ffb8]">{children}</span>
);
const Err = ({ children }: { children: ReactNode }) => (
  <span className="text-[#ffffff]">{children}</span>
);

const ExtLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("mailto:") ? undefined : "_blank"}
    rel="noreferrer"
    onClick={(event) => event.stopPropagation()}
    className="text-[#7dffa0] underline decoration-[#7dffa0]/40 underline-offset-4 hover:decoration-[#7dffa0]"
  >
    {children}
  </a>
);

/** Baris "kunci : nilai" dengan kolom kunci rata */
const Rows = ({
  rows,
  keyWidth = "12ch",
}: {
  rows: [ReactNode, ReactNode][];
  keyWidth?: string;
}) => (
  <dl
    className="grid gap-x-4 gap-y-0.5"
    style={{ gridTemplateColumns: `${keyWidth} minmax(0,1fr)` }}
  >
    {rows.map(([key, value], index) => (
      <div key={index} className="contents">
        <dt className="text-[#3f9a5a]">{key}</dt>
        <dd className="min-w-0 break-words">{value}</dd>
      </div>
    ))}
  </dl>
);

/**
 * Gambar yang tampil seperti di monitor fosfor hijau (grayscale × hijau).
 * Klik = warna asli, klik lagi = balik ke fosfor.
 */
const PhosphorImage = ({
  shot,
  sizes,
  locale,
}: {
  shot: WorkShot;
  sizes: string;
  locale: Locale;
}) => {
  const [colour, setColour] = useState(false);
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        setColour((prev) => !prev);
      }}
      aria-pressed={colour}
      title={colour ? T[locale].phosphor : T[locale].trueColour}
      className="group/ph relative block w-full overflow-hidden border border-[#3f9a5a] bg-[#8dffaa] text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c6ffcf]"
      style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={sizes}
        className={`object-cover transition-[filter] duration-300 ${
          colour
            ? ""
            : "grayscale contrast-[1.15] brightness-[0.95] mix-blend-multiply"
        }`}
      />
      {!colour && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#031309]/25 mix-blend-multiply"
        />
      )}
    </button>
  );
};

function findJob(data: Portfolio, key?: string): FreelanceJob | undefined {
  if (!key) return undefined;
  const digits = key.replace(/^#/, "");
  return jobsWithShots(data.freelance.jobs).find(
    (job) => Number(job.code.slice(1)) === Number(digits),
  );
}

export const LOGO = String.raw` _      _   _  __  __  ___
| |    | | | ||  \/  ||_ _|
| |    | | | || |\/| | | |
| |___ | |_| || |  | | | |
|_____| \___/ |_|  |_||___|`;

/* ---------- Definisi command ---------- */

export type CommandContext = {
  data: Portfolio;
  args: string[];
  history: string[];
  clear: () => void;
  goTheme: (id: ThemeId) => void;
  goSimple: () => void;
  goSelect: () => void;
  locale: Locale;
  goLocale: (locale: Locale) => void;
};

type Command = {
  description: Text;
  usage?: string;
  /** Tidak tampil di help (easter egg) */
  hidden?: boolean;
  /** Kandidat argumen untuk tab completion */
  complete?: (data: Portfolio) => string[];
  run: (ctx: CommandContext) => ReactNode;
};

const FILES: Record<string, string> = {
  "about.txt": "about",
  "experience.log": "experience",
  "education.md": "education",
  "skills/": "skills",
  "projects/": "projects",
  "pictures/": "gallery",
  "contact.vcf": "contact",
  "cv.pdf": "cv",
};

function findProject(data: Portfolio, key?: string) {
  if (!key) return undefined;
  const index = Number(key);
  if (Number.isInteger(index) && index >= 1) return data.projects[index - 1];
  return data.projects.find((project) => project.slug === key.toLowerCase());
}

export const COMMANDS: Record<string, Command> = {
  help: {
    description: {
      en: "List the available commands",
      id: "Daftar command yang tersedia",
    },
    run: ({ locale }) => (
      <div className="grid gap-3">
        <p>{T[locale].helpIntro}</p>
        <Rows
          keyWidth="14ch"
          rows={Object.entries(COMMANDS)
            .filter(([, command]) => !command.hidden)
            .map(([name, command]) => [
              <Cmd key={name} run={command.usage ? name : name}>
                {name}
              </Cmd>,
              <span key={`${name}-d`}>
                {tr(command.description, locale)}
                {command.usage && <Dim> · {command.usage}</Dim>}
              </span>,
            ])}
        />
      </div>
    ),
  },

  about: {
    description: { en: "Who I am", id: "Siapa saya" },
    run: ({ data, locale }) => (
      <div className="grid max-w-[70ch] gap-3">
        <p>
          <Accent>{data.profile.name}</Accent>
        </p>
        <p>
          {data.profile.role}
          <br />
          <Dim>{data.profile.secondaryRole}</Dim>
        </p>
        <p>{data.profile.summary}</p>
        <p>
          <Dim>{T[locale].next}</Dim> <Cmd run="services" /> ·{" "}
          <Cmd run="projects" /> · <Cmd run="hire" />
        </p>
      </div>
    ),
  },

  services: {
    description: {
      en: "What I can build for you",
      id: "Apa yang bisa saya buatkan",
    },
    run: ({ data, locale }) => (
      <div className="grid max-w-[80ch] gap-3">
        <p>
          <Accent>{data.profile.availability}.</Accent>
        </p>
        {data.services.map((service) => (
          <div key={service.id}>
            <p>
              <Accent>{service.title}</Accent>
            </p>
            <p>{service.description}</p>
            <p>
              <Blue>{service.tools.join("  ")}</Blue>
            </p>
          </div>
        ))}
        <p>
          <Dim>{T[locale].pastJobs}</Dim>
          <Cmd run="jobs" />
          <Dim>{T[locale].ready}</Dim>
          <Cmd run="hire" />
          <Dim>.</Dim>
        </p>
      </div>
    ),
  },

  jobs: {
    description: {
      en: "Freelance jobs I have finished",
      id: "Job freelance yang sudah selesai",
    },
    run: ({ data, locale }) => (
      <div className="grid max-w-[80ch] gap-3">
        <p>{data.freelance.intro}</p>
        <Rows
          keyWidth="5ch"
          rows={data.freelance.stats.map((stat) => [
            <Accent key={stat.label}>{stat.value}</Accent>,
            stat.label,
          ])}
        />
        <p>
          <Dim>{T[locale].howItWorks}</Dim>
          {data.freelance.process
            .map((step, index) => `${index + 1}. ${step.title}`)
            .join("  ")}
        </p>
        <p>
          <Dim>
            {"-".repeat(24)} {T[locale].clientsPrivate}
          </Dim>
        </p>
        {data.freelance.jobs.map((job) => (
          <div key={job.code}>
            <p>
              <Accent>
                {job.code} {job.title}
              </Accent>{" "}
              <Dim>· {job.field}</Dim>
            </p>
            <p>{job.summary}</p>
            <p>
              <Blue>{job.tools.join("  ")}</Blue>{" "}
              <Dim>→ {job.deliverables}</Dim>
            </p>
            {job.shots && job.shots.length > 0 && (
              <p>
                <Dim>{T[locale].screenshots}</Dim>
                <Cmd run={`view ${job.code.slice(1)}`}>
                  view {job.code.slice(1)}
                </Cmd>
              </p>
            )}
          </div>
        ))}
        <p>
          <Dim>{T[locale].similar}</Dim>
          <Cmd run="hire" />
          <Dim>.</Dim>
        </p>
      </div>
    ),
  },

  gallery: {
    description: {
      en: "Freelance work in pictures",
      id: "Hasil freelance dalam gambar",
    },
    run: ({ data, locale }) => {
      const jobs = jobsWithShots(data.freelance.jobs);
      return (
        <div className="grid max-w-[96ch] gap-4">
          <p>{T[locale].galleryIntro}</p>
          {jobs.map((job) => (
            <div key={job.code} className="grid gap-2">
              <p>
                <Accent>
                  {job.code} {job.title}
                </Accent>{" "}
                <Dim>· {job.field} · </Dim>
                <Cmd run={`view ${job.code.slice(1)}`}>
                  view {job.code.slice(1)}
                </Cmd>
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(job.shots ?? []).map((shot, index) => (
                  <figure key={shot.src} className="grid content-start gap-1">
                    <PhosphorImage
                      shot={shot}
                      sizes="(min-width: 640px) 30ch, 45vw"
                      locale={locale}
                    />
                    <figcaption className="text-[0.85em] leading-tight">
                      <Dim>[{index + 1}]</Dim> {shot.src.split("/").pop()}{" "}
                      <Dim>
                        {shot.width}×{shot.height}
                      </Dim>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <p>
            <Dim>{T[locale].galleryHint}</Dim>
          </p>
        </div>
      );
    },
  },

  view: {
    description: {
      en: "Open the pictures of one job",
      id: "Buka gambar satu job",
    },
    usage: "view <job>",
    complete: (data) =>
      jobsWithShots(data.freelance.jobs).map((job) => job.code.slice(1)),
    run: ({ data, args, locale }) => {
      const job = findJob(data, args[0]);
      const first = jobsWithShots(data.freelance.jobs)[0]?.code.slice(1);
      if (!job) {
        return (
          <p>
            {args[0] ? (
              <>
                <Err>
                  view: {args[0]}: {T[locale].viewNotFound}
                </Err>{" "}
              </>
            ) : null}
            <Dim>{T[locale].viewUsage} </Dim>
            {first && <Cmd run={`view ${first}`}>view {first}</Cmd>}
            <Dim>. </Dim>
            <Cmd run="gallery" />
          </p>
        );
      }
      return (
        <div className="grid max-w-[80ch] gap-4">
          <p>
            <Accent>
              {job.code} {job.title}
            </Accent>{" "}
            <Dim>· {job.field}</Dim>
          </p>
          <p>{job.summary}</p>
          {(job.shots ?? []).map((shot, index) => (
            <figure key={shot.src} className="grid gap-1.5">
              <PhosphorImage
                shot={shot}
                sizes="(min-width: 900px) 80ch, 92vw"
                locale={locale}
              />
              <figcaption>
                <Dim>[{index + 1}] </Dim>
                {shot.caption}
              </figcaption>
            </figure>
          ))}
          <p>
            <Blue>{job.tools.join("  ")}</Blue>{" "}
            <Dim>→ {job.deliverables}</Dim>
          </p>
          <p>
            <Dim>{T[locale].galleryHint} </Dim>
            <Cmd run="gallery" />
            <Dim> · </Dim>
            <Cmd run="hire" />
          </p>
        </div>
      );
    },
  },

  hire: {
    description: {
      en: "Start a project with me",
      id: "Mulai project bareng saya",
    },
    run: ({ data, locale }) => (
      <div className="grid gap-2">
        <p>{T[locale].hireBrief}</p>
        <p>
          <ExtLink
            href={`mailto:${data.profile.email}?subject=${encodeURIComponent(T[locale].mailSubject)}`}
          >
            {data.profile.email}
          </ExtLink>
        </p>
        <p>
          <Dim>{T[locale].orSee}</Dim>
          <Cmd run="projects" />
          <Dim>{T[locale].first}</Dim>
        </p>
      </div>
    ),
  },

  experience: {
    description: { en: "Where I've worked", id: "Tempat saya bekerja" },
    run: ({ data }) => (
      <div className="grid max-w-[80ch] gap-4">
        {data.experience.map((item) => (
          <div key={`${item.company}-${item.period}`}>
            <p>
              <Accent>{item.role}</Accent> <Dim>@</Dim> {item.company}
            </p>
            <p>
              <Dim>
                {item.period}
                {item.location ? ` · ${item.location}` : ""}
              </Dim>
            </p>
            <ul className="mt-1">
              {item.highlights.map((highlight) => (
                <li key={highlight}>
                  <Dim>- </Dim>
                  {highlight}
                </li>
              ))}
            </ul>
            {item.stack && (
              <p className="mt-1">
                <Blue>{item.stack.join("  ")}</Blue>
              </p>
            )}
          </div>
        ))}
      </div>
    ),
  },

  skills: {
    description: { en: "What I work with", id: "Tools yang saya pakai" },
    usage: "skills [frontend|backend|infra|ai|design]",
    complete: (data) => data.skills.map((category) => category.id),
    run: ({ data, args, locale }) => {
      const filter = args[0]?.toLowerCase();
      const categories = filter
        ? data.skills.filter((category) => category.id === filter)
        : data.skills;
      if (categories.length === 0) {
        return (
          <p>
            <Err>
              skills: {T[locale].unknownGroup} &apos;{args[0]}&apos;.
            </Err>{" "}
            {T[locale].tryWord}{" "}
            {data.skills.map((category, index) => (
              <span key={category.id}>
                {index > 0 && ", "}
                <Cmd run={`skills ${category.id}`}>{category.id}</Cmd>
              </span>
            ))}
            .
          </p>
        );
      }
      return (
        <div className="grid gap-3">
          {categories.map((category) => (
            <div key={category.id}>
              <p>
                <Accent>{category.label}</Accent>{" "}
                <Dim>({category.skills.length})</Dim>
              </p>
              {filter ? (
                <Rows
                  keyWidth="20ch"
                  rows={category.skills.map((skill) => [
                    skill.name,
                    skill.description,
                  ])}
                />
              ) : (
                <p className="max-w-[90ch]">
                  {category.skills.map((skill) => skill.name).join("  ·  ")}
                </p>
              )}
            </div>
          ))}
          {!filter && (
            <p>
              <Dim>{T[locale].detailsPerGroup}</Dim>
              {data.skills.map((category, index) => (
                <span key={category.id}>
                  {index > 0 && " · "}
                  <Cmd run={`skills ${category.id}`}>{category.id}</Cmd>
                </span>
              ))}
            </p>
          )}
        </div>
      );
    },
  },

  projects: {
    description: { en: "What I've built", id: "Yang sudah saya bangun" },
    run: ({ data, locale }) => (
      <div className="grid gap-2">
        {data.projects.map((project, index) => (
          <div
            key={project.slug}
            className="grid grid-cols-[3ch_minmax(0,1fr)] gap-2"
          >
            <Dim>{index + 1}.</Dim>
            <div>
              <Cmd run={`project ${index + 1}`}>{project.title}</Cmd>
              {project.context && <Dim> · {project.context}</Dim>}
              <p>
                <Dim>{project.category} · </Dim>
                {project.description}
              </p>
            </div>
          </div>
        ))}
        <p className="mt-1">
          <Dim>{T[locale].moreOn}</Dim>
          <ExtLink href={data.allProjectsHref}>GitHub</ExtLink>
        </p>
      </div>
    ),
  },

  project: {
    description: { en: "Show one project", id: "Lihat satu project" },
    usage: "project <number>",
    complete: (data) => data.projects.map((_, index) => String(index + 1)),
    run: ({ data, args, locale }) => {
      const project = findProject(data, args[0]);
      if (!project) {
        return (
          <p>
            <Err>{T[locale].projectNotFound}</Err> {T[locale].run}{" "}
            <Cmd run="projects" /> {T[locale].runProjects}
          </p>
        );
      }
      return (
        <div className="grid max-w-[80ch] gap-2">
          <p>
            <Accent>{project.title}</Accent>
          </p>
          <Rows
            rows={[
              [T[locale].rowType, project.category],
              ...(project.context
                ? [
                    [T[locale].rowFor, project.context] as [
                      ReactNode,
                      ReactNode,
                    ],
                  ]
                : []),
              ...(project.period
                ? [
                    [T[locale].rowWhen, project.period] as [
                      ReactNode,
                      ReactNode,
                    ],
                  ]
                : []),
              [T[locale].rowAbout, project.description],
              ["stack", <Blue key="stack">{project.stack.join(", ")}</Blue>],
              ...(project.href
                ? [
                    [
                      "live",
                      <ExtLink key="live" href={project.href}>
                        {project.href}
                      </ExtLink>,
                    ] as [ReactNode, ReactNode],
                  ]
                : []),
              ...(project.repo
                ? [
                    [
                      "repo",
                      <ExtLink key="repo" href={project.repo}>
                        {project.repo}
                      </ExtLink>,
                    ] as [ReactNode, ReactNode],
                  ]
                : []),
            ]}
          />
          {project.highlights && (
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <Dim>- </Dim>
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    },
  },

  education: {
    description: {
      en: "School, leadership and certifications",
      id: "Sekolah, kepemimpinan, dan sertifikasi",
    },
    run: ({ data }) => (
      <div className="grid max-w-[80ch] gap-3">
        {data.education.map((item) => (
          <p key={item.school}>
            <Accent>{item.school}</Accent> · {item.major}
            <br />
            <Dim>{[item.period, item.note].filter(Boolean).join(" · ")}</Dim>
          </p>
        ))}
        {data.leadership.map((item) => (
          <p key={item.role}>
            <Accent>{item.role}</Accent> · {item.organization}{" "}
            <Dim>({item.period})</Dim>
            <br />
            {item.highlights.join(" ")}
          </p>
        ))}
        <p>
          <Dim>certs: </Dim>
          {data.certifications.join(", ")}
        </p>
      </div>
    ),
  },

  contact: {
    description: { en: "How to reach me", id: "Cara menghubungi saya" },
    run: ({ data, locale }) => (
      <div className="grid gap-2">
        <Rows
          rows={data.socials.map((social) => [
            social.id,
            <ExtLink key={social.id} href={social.href}>
              {social.handle}
            </ExtLink>,
          ])}
        />
        <p>
          <Dim>
            {data.profile.availability}
            {T[locale].orGrab}
          </Dim>
          <Cmd run="cv" />
          <Dim>.</Dim>
        </p>
      </div>
    ),
  },

  cv: {
    description: { en: "Download my CV (PDF)", id: "Download CV saya (PDF)" },
    run: ({ data, locale }) => {
      const link = document.createElement("a");
      link.href = data.cv.href;
      link.download = data.cv.fileName;
      link.click();
      return (
        <p>
          {T[locale].downloading} <Accent>{data.cv.fileName}</Accent>…{" "}
          <Dim>{T[locale].nothingHappened}</Dim>
          <ExtLink href={data.cv.href}>{T[locale].openHere}</ExtLink>
        </p>
      );
    },
  },

  themes: {
    description: { en: "List the other themes", id: "Daftar tema lain" },
    run: ({ locale }) => (
      <div className="grid gap-1">
        {THEMES.map((theme) => (
          <p key={theme.id}>
            {theme.id === "terminal" ? (
              <Accent>* {theme.id}</Accent>
            ) : (
              <Cmd run={`theme ${theme.id}`}>{`  ${theme.id}`}</Cmd>
            )}
            <Dim> · {theme.tagline[locale]}</Dim>
          </p>
        ))}
      </div>
    ),
  },

  theme: {
    description: { en: "Switch theme", id: "Ganti tema" },
    usage: "theme <name>",
    complete: () => THEMES.map((theme) => theme.id),
    run: ({ args, goTheme, locale }) => {
      const id = args[0];
      if (!isThemeId(id)) {
        return (
          <p>
            <Err>
              theme: &apos;{id ?? ""}&apos; {T[locale].themeNotFound}
            </Err>{" "}
            {T[locale].run} <Cmd run="themes" />.
          </p>
        );
      }
      if (id === "terminal") return <p>{T[locale].alreadyHere}</p>;
      goTheme(id);
      return (
        <p>
          {T[locale].switchingTo} {id}…
        </p>
      );
    },
  },

  simple: {
    description: {
      en: "Plain, printable version",
      id: "Versi polos yang bisa dicetak",
    },
    run: ({ goSimple, locale }) => {
      goSimple();
      return <p>{T[locale].openingSimple}</p>;
    },
  },

  lang: {
    description: {
      en: "Switch language (English / Indonesian)",
      id: "Ganti bahasa (Inggris / Indonesia)",
    },
    usage: "lang <en|id>",
    complete: () => [...LOCALES],
    run: ({ args, locale, goLocale }) => {
      const next = args[0]?.toLowerCase();
      if (!isLocale(next)) {
        return (
          <div>
            <p>{T[locale].langUsage}</p>
            {LOCALES.map((option) => (
              <p key={option}>
                {option === locale ? (
                  <Accent>* {option}</Accent>
                ) : (
                  <Cmd run={`lang ${option}`}>{`  ${option}`}</Cmd>
                )}
                <Dim> · {LOCALE_NAMES[option]}</Dim>
              </p>
            ))}
          </div>
        );
      }
      if (next === locale) {
        return (
          <p>
            {T[locale].langAlready} {LOCALE_NAMES[next]}.
          </p>
        );
      }
      goLocale(next);
      return (
        <p>
          {T[locale].langSwitch} {LOCALE_NAMES[next]}…
        </p>
      );
    },
  },

  neofetch: {
    description: { en: "System summary", id: "Ringkasan sistem" },
    run: ({ data, locale }) => {
      const stack = data.skills.flatMap((category) =>
        category.skills.slice(0, 2).map((skill) => skill.name),
      );
      return (
        <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
          <pre aria-hidden className="hidden text-[#c6ffcf] sm:block">
            {LOGO}
          </pre>
          <div className="min-w-0 flex-1">
            <p>
              <Accent>lumi</Accent>@<Accent>portfolio</Accent>
            </p>
            <p>
              <Dim>{"-".repeat(16)}</Dim>
            </p>
            <Rows
              keyWidth="10ch"
              rows={[
                [T[locale].rowRole, data.profile.role],
                [T[locale].rowAlso, data.profile.secondaryRole],
                [T[locale].rowLocation, data.profile.location],
                [
                  T[locale].rowStatus,
                  <Accent key="s">{data.profile.availability}</Accent>,
                ],
                ["stack", stack.join(", ")],
                [T[locale].rowProjects, String(data.projects.length)],
                ["shell", "portfolio-sh 1.0"],
              ]}
            />
          </div>
        </div>
      );
    },
  },

  ls: {
    description: { en: "List files", id: "Daftar file" },
    run: () => (
      <p className="flex flex-wrap gap-x-6">
        {Object.entries(FILES).map(([file, command]) => (
          <Cmd key={file} run={file.endsWith("/") ? command : `cat ${file}`}>
            {file}
          </Cmd>
        ))}
      </p>
    ),
  },

  cat: {
    description: "Read a file",
    usage: "cat <file>",
    hidden: true,
    complete: () => Object.keys(FILES).filter((file) => !file.endsWith("/")),
    run: (ctx) => {
      const target = FILES[ctx.args[0] ?? ""];
      if (!target)
        return (
          <Err>
            cat: {ctx.args[0] ?? ""}: {T[ctx.locale].noFile}
          </Err>
        );
      return COMMANDS[target].run(ctx);
    },
  },

  cd: {
    description: "Change directory",
    hidden: true,
    complete: () => ["skills", "projects"],
    run: (ctx) => {
      const dir = (ctx.args[0] ?? "").replace(/\/$/, "");
      if (dir === "skills" || dir === "projects")
        return COMMANDS[dir].run({ ...ctx, args: [] });
      if (!dir || dir === "~" || dir === "..") return null;
      return (
        <Err>
          cd: {T[ctx.locale].noDir}: {dir}
        </Err>
      );
    },
  },

  whoami: {
    description: "Print the current user",
    hidden: true,
    run: (ctx) => COMMANDS.about.run(ctx),
  },
  pwd: {
    description: "Print working directory",
    hidden: true,
    run: () => <p>/home/lumi</p>,
  },
  date: {
    description: "Print the date",
    hidden: true,
    run: () => <p>{new Date().toString()}</p>,
  },
  echo: {
    description: "Print text",
    hidden: true,
    run: ({ args }) => <p>{args.join(" ")}</p>,
  },
  history: {
    description: "Command history",
    hidden: true,
    run: ({ history }) => (
      <div>
        {history.map((entry, index) => (
          <p key={index}>
            <Dim>{String(index + 1).padStart(4)} </Dim>
            {entry}
          </p>
        ))}
      </div>
    ),
  },
  sudo: {
    description: "",
    hidden: true,
    run: ({ locale }) => (
      <p>
        <Warn>lumi is not in the sudoers file.</Warn> {T[locale].sudo}
      </p>
    ),
  },
  rm: {
    description: "",
    hidden: true,
    run: ({ locale }) => <p>{T[locale].rm}</p>,
  },
  vim: {
    description: "",
    hidden: true,
    run: ({ locale }) => <p>{T[locale].vim}</p>,
  },
  clear: {
    description: { en: "Clear the screen", id: "Bersihkan layar" },
    run: ({ clear }) => (clear(), null),
  },
  exit: {
    description: {
      en: "Back to the theme select",
      id: "Kembali ke layar pilih tema",
    },
    run: ({ goSelect }) => {
      goSelect();
      return <p>logout</p>;
    },
  },
};

/* ---------- Bantuan: saran & tab completion ---------- */

function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[a.length][b.length];
}

export function suggest(name: string) {
  const visible = Object.entries(COMMANDS)
    .filter(([, command]) => !command.hidden)
    .map(([key]) => key);
  const ranked = visible
    .map((key) => ({
      key,
      score: key.startsWith(name) ? 0 : distance(name, key),
    }))
    .sort((a, b) => a.score - b.score);
  return ranked[0] && ranked[0].score <= 2 ? ranked[0].key : null;
}

export const NotFound = ({
  name,
  locale,
}: {
  name: string;
  locale: Locale;
}) => {
  const guess = suggest(name);
  return (
    <p>
      <Err>
        {T[locale].notFound}: {name}
      </Err>
      {guess ? (
        <>
          {" "}
          · {T[locale].didYouMean} <Cmd run={guess} />?
        </>
      ) : (
        <>
          {" "}
          · {T[locale].tryHelp} <Cmd run="help" />
        </>
      )}
    </p>
  );
};

/** Lengkapi input. Mengembalikan teks baru dan daftar kandidat bila ambigu. */
export function complete(
  input: string,
  data: Portfolio,
): { value: string; options: string[] } {
  const parts = input.split(/\s+/);
  if (parts.length <= 1) {
    const options = Object.keys(COMMANDS).filter(
      (key) => key.startsWith(parts[0] ?? "") && !COMMANDS[key].hidden,
    );
    if (options.length === 1) return { value: `${options[0]} `, options: [] };
    return { value: input, options };
  }
  const [name, ...rest] = parts;
  const command = COMMANDS[name];
  const partial = rest.at(-1) ?? "";
  const candidates = command?.complete?.(data) ?? [];
  const options = candidates.filter((candidate) =>
    candidate.startsWith(partial),
  );
  if (options.length === 1)
    return { value: `${name} ${options[0]}`, options: [] };
  return { value: input, options };
}
