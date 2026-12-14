"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Portfolio } from "@/content/types";
import { THEMES, isThemeId, type ThemeId } from "@/themes/registry";

/* ---------- Konteks & potongan UI ---------- */

export const TerminalContext = createContext<{ execute: (input: string) => void }>({
  execute: () => {},
});

/** Kata yang bisa diklik untuk menjalankan command (penting di HP) */
export const Cmd = ({ run, children }: { run: string; children?: ReactNode }) => {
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

const Dim = ({ children }: { children: ReactNode }) => <span className="text-[#3f9a5a]">{children}</span>;
const Accent = ({ children }: { children: ReactNode }) => <span className="text-[#c6ffcf]">{children}</span>;
const Blue = ({ children }: { children: ReactNode }) => <span className="text-[#7dffa0]">{children}</span>;
const Warn = ({ children }: { children: ReactNode }) => <span className="text-[#e4ffb8]">{children}</span>;
const Err = ({ children }: { children: ReactNode }) => <span className="text-[#ffffff]">{children}</span>;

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
const Rows = ({ rows, keyWidth = "12ch" }: { rows: [ReactNode, ReactNode][]; keyWidth?: string }) => (
  <dl className="grid gap-x-4 gap-y-0.5" style={{ gridTemplateColumns: `${keyWidth} minmax(0,1fr)` }}>
    {rows.map(([key, value], index) => (
      <div key={index} className="contents">
        <dt className="text-[#3f9a5a]">{key}</dt>
        <dd className="min-w-0 break-words">{value}</dd>
      </div>
    ))}
  </dl>
);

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
};

type Command = {
  description: string;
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
    description: "List the available commands",
    run: () => (
      <div className="grid gap-3">
        <p>Click a command or type it. Tab completes, ↑ ↓ walks through history.</p>
        <Rows
          keyWidth="14ch"
          rows={Object.entries(COMMANDS)
            .filter(([, command]) => !command.hidden)
            .map(([name, command]) => [
              <Cmd key={name} run={command.usage ? name : name}>
                {name}
              </Cmd>,
              <span key={`${name}-d`}>
                {command.description}
                {command.usage && <Dim> · {command.usage}</Dim>}
              </span>,
            ])}
        />
      </div>
    ),
  },

  about: {
    description: "Who I am",
    run: ({ data }) => (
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
          <Dim>Next:</Dim> <Cmd run="services" /> · <Cmd run="projects" /> · <Cmd run="hire" />
        </p>
      </div>
    ),
  },

  services: {
    description: "What I can build for you",
    run: ({ data }) => (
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
          <Dim>Past freelance work: </Dim>
          <Cmd run="jobs" />
          <Dim>. Ready? Run </Dim>
          <Cmd run="hire" />
          <Dim>.</Dim>
        </p>
      </div>
    ),
  },

  jobs: {
    description: "Freelance jobs I have finished",
    run: ({ data }) => (
      <div className="grid max-w-[80ch] gap-3">
        <p>{data.freelance.intro}</p>
        <p>
          <Dim>how it works: </Dim>
          {data.freelance.process.map((step, index) => `${index + 1}. ${step.title}`).join("  ")}
        </p>
        <p>
          <Dim>{"-".repeat(24)} client names kept private</Dim>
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
              <Blue>{job.tools.join("  ")}</Blue> <Dim>→ {job.deliverables}</Dim>
            </p>
          </div>
        ))}
        <p>
          <Dim>Got something similar? Run </Dim>
          <Cmd run="hire" />
          <Dim>.</Dim>
        </p>
      </div>
    ),
  },

  hire: {
    description: "Start a project with me",
    run: ({ data }) => (
      <div className="grid gap-2">
        <p>
          Send a short brief: what you want to build, timeline and budget.
        </p>
        <p>
          <ExtLink href={`mailto:${data.profile.email}?subject=${encodeURIComponent("Project inquiry")}`}>
            {data.profile.email}
          </ExtLink>
        </p>
        <p>
          <Dim>Or see </Dim>
          <Cmd run="projects" />
          <Dim> first.</Dim>
        </p>
      </div>
    ),
  },

  experience: {
    description: "Where I've worked",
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
    description: "What I work with",
    usage: "skills [frontend|backend|infra|ai|design]",
    complete: (data) => data.skills.map((category) => category.id),
    run: ({ data, args }) => {
      const filter = args[0]?.toLowerCase();
      const categories = filter ? data.skills.filter((category) => category.id === filter) : data.skills;
      if (categories.length === 0) {
        return (
          <p>
            <Err>skills: unknown group &apos;{args[0]}&apos;.</Err> Try{" "}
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
                <Accent>{category.label}</Accent> <Dim>({category.skills.length})</Dim>
              </p>
              {filter ? (
                <Rows keyWidth="20ch" rows={category.skills.map((skill) => [skill.name, skill.description])} />
              ) : (
                <p className="max-w-[90ch]">{category.skills.map((skill) => skill.name).join("  ·  ")}</p>
              )}
            </div>
          ))}
          {!filter && (
            <p>
              <Dim>Details per group: </Dim>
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
    description: "What I've built",
    run: ({ data }) => (
      <div className="grid gap-2">
        {data.projects.map((project, index) => (
          <div key={project.slug} className="grid grid-cols-[3ch_minmax(0,1fr)] gap-2">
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
          <Dim>More on </Dim>
          <ExtLink href={data.allProjectsHref}>GitHub</ExtLink>
        </p>
      </div>
    ),
  },

  project: {
    description: "Show one project",
    usage: "project <number>",
    complete: (data) => data.projects.map((_, index) => String(index + 1)),
    run: ({ data, args }) => {
      const project = findProject(data, args[0]);
      if (!project) {
        return (
          <p>
            <Err>project: not found.</Err> Run <Cmd run="projects" /> to see the list.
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
              ["type", project.category],
              ...(project.context ? [["for", project.context] as [ReactNode, ReactNode]] : []),
              ...(project.period ? [["when", project.period] as [ReactNode, ReactNode]] : []),
              ["about", project.description],
              ["stack", <Blue key="stack">{project.stack.join(", ")}</Blue>],
              ...(project.href ? [["live", <ExtLink key="live" href={project.href}>{project.href}</ExtLink>] as [ReactNode, ReactNode]] : []),
              ...(project.repo ? [["repo", <ExtLink key="repo" href={project.repo}>{project.repo}</ExtLink>] as [ReactNode, ReactNode]] : []),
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
    description: "School, leadership and certifications",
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
            <Accent>{item.role}</Accent> · {item.organization} <Dim>({item.period})</Dim>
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
    description: "How to reach me",
    run: ({ data }) => (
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
          <Dim>{data.profile.availability}. Or grab the </Dim>
          <Cmd run="cv" />
          <Dim>.</Dim>
        </p>
      </div>
    ),
  },

  cv: {
    description: "Download my CV (PDF)",
    run: ({ data }) => {
      const link = document.createElement("a");
      link.href = data.cv.href;
      link.download = data.cv.fileName;
      link.click();
      return (
        <p>
          Downloading <Accent>{data.cv.fileName}</Accent>… <Dim>Nothing happened? </Dim>
          <ExtLink href={data.cv.href}>Open it here</ExtLink>
        </p>
      );
    },
  },

  themes: {
    description: "List the other themes",
    run: () => (
      <div className="grid gap-1">
        {THEMES.map((theme) => (
          <p key={theme.id}>
            {theme.id === "terminal" ? <Accent>* {theme.id}</Accent> : <Cmd run={`theme ${theme.id}`}>{`  ${theme.id}`}</Cmd>}
            <Dim> · {theme.tagline}</Dim>
          </p>
        ))}
      </div>
    ),
  },

  theme: {
    description: "Switch theme",
    usage: "theme <name>",
    complete: () => THEMES.map((theme) => theme.id),
    run: ({ args, goTheme }) => {
      const id = args[0];
      if (!isThemeId(id)) {
        return (
          <p>
            <Err>theme: &apos;{id ?? ""}&apos; not found.</Err> Run <Cmd run="themes" />.
          </p>
        );
      }
      if (id === "terminal") return <p>Already here.</p>;
      goTheme(id);
      return <p>Switching to {id}…</p>;
    },
  },

  simple: {
    description: "Plain, printable version",
    run: ({ goSimple }) => {
      goSimple();
      return <p>Opening the simple view…</p>;
    },
  },

  neofetch: {
    description: "System summary",
    run: ({ data }) => {
      const stack = data.skills.flatMap((category) => category.skills.slice(0, 2).map((skill) => skill.name));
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
                ["role", data.profile.role],
                ["also", data.profile.secondaryRole],
                ["location", data.profile.location],
                ["status", <Accent key="s">{data.profile.availability}</Accent>],
                ["stack", stack.join(", ")],
                ["projects", String(data.projects.length)],
                ["shell", "portfolio-sh 1.0"],
              ]}
            />
          </div>
        </div>
      );
    },
  },

  ls: {
    description: "List files",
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
      if (!target) return <Err>cat: {ctx.args[0] ?? ""}: No such file</Err>;
      return COMMANDS[target].run(ctx);
    },
  },

  cd: {
    description: "Change directory",
    hidden: true,
    complete: () => ["skills", "projects"],
    run: (ctx) => {
      const dir = (ctx.args[0] ?? "").replace(/\/$/, "");
      if (dir === "skills" || dir === "projects") return COMMANDS[dir].run({ ...ctx, args: [] });
      if (!dir || dir === "~" || dir === "..") return null;
      return <Err>cd: no such directory: {dir}</Err>;
    },
  },

  whoami: { description: "Print the current user", hidden: true, run: (ctx) => COMMANDS.about.run(ctx) },
  pwd: { description: "Print working directory", hidden: true, run: () => <p>/home/lumi</p> },
  date: { description: "Print the date", hidden: true, run: () => <p>{new Date().toString()}</p> },
  echo: { description: "Print text", hidden: true, run: ({ args }) => <p>{args.join(" ")}</p> },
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
    run: () => (
      <p>
        <Warn>lumi is not in the sudoers file.</Warn> This incident will be reported.
      </p>
    ),
  },
  rm: {
    description: "",
    hidden: true,
    run: () => <p>Nice try. These files are load-bearing.</p>,
  },
  vim: { description: "", hidden: true, run: () => <p>You can check out any time you like, but you can never leave. (Type exit.)</p> },
  clear: { description: "Clear the screen", run: ({ clear }) => (clear(), null) },
  exit: {
    description: "Back to the theme select",
    run: ({ goSelect }) => {
      goSelect();
      return <p>logout</p>;
    },
  },
};

/* ---------- Bantuan: saran & tab completion ---------- */

function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[a.length][b.length];
}

export function suggest(name: string) {
  const visible = Object.entries(COMMANDS)
    .filter(([, command]) => !command.hidden)
    .map(([key]) => key);
  const ranked = visible
    .map((key) => ({ key, score: key.startsWith(name) ? 0 : distance(name, key) }))
    .sort((a, b) => a.score - b.score);
  return ranked[0] && ranked[0].score <= 2 ? ranked[0].key : null;
}

export const NotFound = ({ name }: { name: string }) => {
  const guess = suggest(name);
  return (
    <p>
      <Err>command not found: {name}</Err>
      {guess ? (
        <>
          {" "}
          · did you mean <Cmd run={guess} />?
        </>
      ) : (
        <>
          {" "}
          · try <Cmd run="help" />
        </>
      )}
    </p>
  );
};

/** Lengkapi input. Mengembalikan teks baru dan daftar kandidat bila ambigu. */
export function complete(input: string, data: Portfolio): { value: string; options: string[] } {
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
  const options = candidates.filter((candidate) => candidate.startsWith(partial));
  if (options.length === 1) return { value: `${name} ${options[0]}`, options: [] };
  return { value: input, options };
}
