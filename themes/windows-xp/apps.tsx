"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import type { Portfolio } from "@/content/types";
import {
  flattenShots,
  jobsWithShots,
  shotOffset,
} from "@/components/work/shot-viewer";
import type { XpCopy } from "./copy";
import Icon, { type IconName } from "./icons";
import styles from "./xp.module.css";

export type AppId =
  | "about"
  | "services"
  | "experience"
  | "skills"
  | "projects"
  | "project"
  | "pictures"
  | "picture"
  | "contact"
  | "cv"
  | "readme"
  | "recycle";

export type AppContext = {
  data: Portfolio;
  payload?: string;
  open: (app: AppId, payload?: string) => void;
  /** Teks UI sesuai bahasa halaman */
  t: XpCopy;
};

type AppDefinition = {
  title: (ctx: AppContext) => string;
  icon: IconName;
  size: { w: number; h: number };
  menubar?: string[];
  /** Satu jendela saja; buka lagi dengan payload lain = ganti isinya */
  single?: boolean;
  render: (ctx: AppContext) => ReactNode;
};

/* ---------- Bagian bersama ---------- */

const OtherPlaces = ({
  open,
  except,
  t,
}: {
  open: AppContext["open"];
  except: AppId;
  t: XpCopy;
}) => {
  const places: { app: AppId; label: string; icon: IconName }[] = [
    { app: "about", label: t.places.about, icon: "about" },
    { app: "services", label: t.places.services, icon: "services" },
    { app: "experience", label: t.places.experience, icon: "experience" },
    { app: "skills", label: t.places.skills, icon: "skills" },
    { app: "projects", label: t.places.projects, icon: "projects" },
    { app: "pictures", label: t.places.pictures, icon: "pictures" },
    { app: "contact", label: t.places.contact, icon: "contact" },
  ];
  return (
    <section className={styles.taskGroup}>
      <h4>{t.otherPlaces}</h4>
      <ul>
        {places
          .filter((place) => place.app !== except)
          .map((place) => (
            <li key={place.app}>
              <button type="button" onClick={() => open(place.app)}>
                <span
                  style={{ width: 16, height: 16, display: "inline-block" }}
                >
                  <Icon name={place.icon} />
                </span>
                {place.label}
              </button>
            </li>
          ))}
      </ul>
    </section>
  );
};

const Explorer = ({
  ctx,
  self,
  tasks,
  details,
  children,
}: {
  ctx: AppContext;
  self: AppId;
  tasks?: ReactNode;
  details: ReactNode;
  children: ReactNode;
}) => (
  <div className={styles.explorer}>
    <aside className={styles.taskPane}>
      {tasks}
      <OtherPlaces open={ctx.open} except={self} t={ctx.t} />
      <section className={styles.taskGroup}>
        <h4>{ctx.t.details}</h4>
        <p>{details}</p>
      </section>
    </aside>
    <div className={styles.content}>{children}</div>
  </div>
);

/* ---------- Isi tiap aplikasi ---------- */

const About = ({ data, open, t }: AppContext) => {
  const { profile } = data;
  return (
    <div style={{ padding: 12, display: "grid", gap: 12 }}>
      <fieldset className={styles.fieldset}>
        <legend>{t.system}</legend>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "64px minmax(0,1fr)",
            gap: 14,
            alignItems: "start",
          }}
        >
          <div style={{ width: 64, height: 64 }}>
            <Icon name="about" />
          </div>
          <div style={{ display: "grid", gap: 4, lineHeight: 1.45 }}>
            <strong style={{ fontSize: 15 }}>{profile.name}</strong>
            <span>{profile.role}</span>
            <span>{profile.secondaryRole}</span>
          </div>
        </div>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>{t.registeredTo}</legend>
        <dl
          style={{
            margin: 0,
            display: "grid",
            gridTemplateColumns: "110px minmax(0,1fr)",
            gap: "4px 8px",
          }}
        >
          <dt>{t.location}</dt>
          <dd style={{ margin: 0 }}>{profile.location}</dd>
          <dt>{t.email}</dt>
          <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
            {profile.email}
          </dd>
          <dt>{t.status}</dt>
          <dd style={{ margin: 0, color: "#1b7d1b", fontWeight: 700 }}>
            {profile.availability}
          </dd>
        </dl>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>{t.summary}</legend>
        <p style={{ margin: 0, lineHeight: 1.55 }}>{profile.summary}</p>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>{t.eduCerts}</legend>
        {data.education.map((item) => (
          <p key={item.school} style={{ margin: "0 0 8px" }}>
            <strong>{item.school}</strong>, {item.major}
            <br />
            <span style={{ color: "#6f6f6f" }}>
              {[item.period, item.note].filter(Boolean).join(" · ")}
            </span>
          </p>
        ))}
        <p style={{ margin: 0, lineHeight: 1.5, color: "#333" }}>
          {data.certifications.join(" · ")}
        </p>
      </fieldset>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "flex-end",
          gap: 6,
        }}
      >
        <button
          type="button"
          className={styles.button}
          onClick={() => open("experience")}
        >
          {t.experienceBtn}
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => open("cv")}
        >
          {t.openCv}
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => open("contact")}
        >
          {t.contactBtn}
        </button>
      </div>
    </div>
  );
};

const ServicesApp = (ctx: AppContext) => (
  <Explorer
    ctx={ctx}
    self="services"
    tasks={
      <section className={styles.taskGroup}>
        <h4>{ctx.t.hireTasks}</h4>
        <ul>
          <li>
            <button type="button" onClick={() => ctx.open("contact")}>
              {ctx.t.startProject}
            </button>
          </li>
          <li>
            <button type="button" onClick={() => ctx.open("projects")}>
              {ctx.t.seePastWork}
            </button>
          </li>
        </ul>
      </section>
    }
    details={ctx.data.profile.availability}
  >
    {ctx.data.services.map((service) => (
      <section key={service.id} style={{ marginBottom: 18 }}>
        <h3 className={styles.groupTitle}>{service.title}</h3>
        <p style={{ margin: "0 0 6px", lineHeight: 1.55 }}>
          {service.description}
        </p>
        <p style={{ margin: 0, color: "#215dc6" }}>
          {service.tools.join(", ")}
        </p>
      </section>
    ))}

    <section style={{ marginBottom: 18 }}>
      <h3 className={styles.groupTitle}>{ctx.t.howItWorks}</h3>
      <p style={{ margin: "0 0 8px", lineHeight: 1.55 }}>
        {ctx.data.freelance.intro}
      </p>
      <ol style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55 }}>
        {ctx.data.freelance.process.map((step) => (
          <li key={step.title}>
            <b>{step.title}.</b> {step.detail}
          </li>
        ))}
      </ol>
      <p style={{ margin: "6px 0 0", color: "#6f6f6f" }}>
        {ctx.data.freelance.languages}
      </p>
      <p style={{ margin: "8px 0 0", lineHeight: 1.6 }}>
        {ctx.data.freelance.stats.map((stat, index) => (
          <span key={stat.label}>
            {index > 0 && " · "}
            <b>{stat.value}</b> {stat.label}
          </span>
        ))}
      </p>
    </section>

    <section style={{ marginBottom: 18 }}>
      <h3 className={styles.groupTitle}>{ctx.t.recentJobs}</h3>
      {ctx.data.freelance.jobs.map((job) => (
        <div key={job.code} style={{ marginBottom: 10 }}>
          <p style={{ margin: 0, fontWeight: 700 }}>
            {job.code} {job.title}
          </p>
          <p style={{ margin: "1px 0", color: "#6f6f6f" }}>{job.field}</p>
          <p style={{ margin: 0, lineHeight: 1.5 }}>
            {job.summary}{" "}
            <span style={{ color: "#215dc6" }}>{job.tools.join(", ")}</span>
          </p>
        </div>
      ))}
    </section>

    <button
      type="button"
      className={styles.button}
      onClick={() => ctx.open("contact")}
    >
      {ctx.t.startProjectDots}
    </button>
  </Explorer>
);

const ExperienceApp = (ctx: AppContext) => (
  <Explorer
    ctx={ctx}
    self="experience"
    details={ctx.t.roles(ctx.data.experience.length)}
  >
    {ctx.data.experience.map((item) => (
      <article
        key={`${item.company}-${item.period}`}
        style={{ marginBottom: 20 }}
      >
        <h3 className={styles.groupTitle}>{item.company}</h3>
        <p style={{ margin: "0 0 2px", fontWeight: 700 }}>{item.role}</p>
        <p style={{ margin: "0 0 8px", color: "#6f6f6f" }}>
          {item.period}
          {item.location ? ` · ${item.location}` : ""}
        </p>
        <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55 }}>
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        {item.stack && (
          <p style={{ margin: "8px 0 0", color: "#215dc6" }}>
            {item.stack.join(", ")}
          </p>
        )}
      </article>
    ))}
    <h3 className={styles.groupTitle}>{ctx.t.leadership}</h3>
    {ctx.data.leadership.map((item) => (
      <p key={item.role} style={{ margin: "0 0 10px", lineHeight: 1.5 }}>
        <strong>{item.role}</strong>, {item.organization}{" "}
        <span style={{ color: "#6f6f6f" }}>({item.period})</span>
        <br />
        {item.highlights.join(" ")}
      </p>
    ))}
  </Explorer>
);

const SkillsApp = (ctx: AppContext) => {
  const total = ctx.data.skills.reduce(
    (sum, category) => sum + category.skills.length,
    0,
  );
  return (
    <Explorer
      ctx={ctx}
      self="skills"
      details={ctx.t.objects(total, ctx.data.skills.length)}
    >
      {ctx.data.skills.map((category) => (
        <section key={category.id}>
          <h3 className={styles.groupTitle}>{category.label}</h3>
          <div className={styles.tiles}>
            {category.skills.map((skill) => (
              <div key={skill.name} className={styles.tile}>
                {skill.icon ? (
                  <Image src={skill.icon} alt="" width={32} height={32} />
                ) : (
                  <span style={{ width: 32, height: 32 }}>
                    <Icon name="skills" />
                  </span>
                )}
                <span>
                  <strong>{skill.name}</strong>
                  <small>{skill.description}</small>
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </Explorer>
  );
};

const ProjectsApp = (ctx: AppContext) => (
  <Explorer
    ctx={ctx}
    self="projects"
    tasks={
      <section className={styles.taskGroup}>
        <h4>{ctx.t.projectTasks}</h4>
        <ul>
          <li>
            <a href={ctx.data.allProjectsHref} target="_blank" rel="noreferrer">
              {ctx.t.viewAllGithub}
            </a>
          </li>
        </ul>
      </section>
    }
    details={ctx.t.projectsDetail(ctx.data.projects.length)}
  >
    <div className={styles.thumbs}>
      {ctx.data.projects.map((project) => (
        <button
          key={project.slug}
          type="button"
          className={styles.thumb}
          onDoubleClick={() => ctx.open("project", project.slug)}
          onKeyDown={(event) =>
            event.key === "Enter" && ctx.open("project", project.slug)
          }
          onPointerUp={(event) =>
            event.pointerType === "touch" && ctx.open("project", project.slug)
          }
        >
          <span className={styles.thumbFrame}>
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="200px"
                style={{ objectFit: "cover" }}
              />
            ) : (
              <span
                style={{ position: "absolute", inset: "22%", display: "block" }}
              >
                <Icon name="projects" />
              </span>
            )}
          </span>
          <span>{project.title}</span>
        </button>
      ))}
    </div>
  </Explorer>
);

const ProjectApp = ({ data, payload, t }: AppContext) => {
  const project = data.projects.find((item) => item.slug === payload);
  if (!project) return <p style={{ padding: 16 }}>{t.fileNotFound}</p>;
  return (
    <div
      style={{
        background: "#fff",
        minHeight: "100%",
        padding: 16,
        display: "grid",
        gap: 12,
      }}
    >
      {project.image && (
        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 9",
            border: "1px solid #c7c7c7",
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="600px"
            style={{ objectFit: "cover" }}
          />
        </div>
      )}
      <h3 style={{ margin: 0, fontSize: 17 }}>{project.title}</h3>
      <p style={{ margin: 0, color: "#6f6f6f" }}>
        {[project.category, project.context, project.period]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <p style={{ margin: 0, lineHeight: 1.55 }}>{project.description}</p>
      {project.highlights && (
        <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55 }}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
      <p style={{ margin: 0, color: "#215dc6" }}>{project.stack.join(" · ")}</p>
      {(project.href || project.repo) && (
        <div style={{ display: "flex", gap: 6 }}>
          {project.href && (
            <a
              className={styles.button}
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              {t.openLive}
            </a>
          )}
          {project.repo && (
            <a
              className={styles.button}
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              {t.source}
            </a>
          )}
        </div>
      )}
    </div>
  );
};

/** Nama file dari path gambar, mis. "ig-scraper-results.webp" */
const fileName = (src: string) => src.split("/").pop() ?? src;

const PicturesApp = (ctx: AppContext) => {
  const jobs = jobsWithShots(ctx.data.freelance.jobs);
  const total = flattenShots(jobs).length;
  const openAt = (index: number) => ctx.open("picture", String(index));
  return (
    <Explorer
      ctx={ctx}
      self="pictures"
      tasks={
        <section className={styles.taskGroup}>
          <h4>{ctx.t.pictureTasks}</h4>
          <ul>
            <li>
              <button type="button" onClick={() => openAt(0)}>
                <span style={{ width: 16, height: 16, display: "inline-block" }}>
                  <Icon name="project" />
                </span>
                {ctx.t.slideShow}
              </button>
            </li>
          </ul>
        </section>
      }
      details={ctx.t.picturesDetail(total, jobs.length)}
    >
      {jobs.map((job) => {
        const start = shotOffset(jobs, job.code);
        return (
          <section key={job.code} style={{ marginBottom: 18 }}>
            <h3 className={styles.groupTitle}>
              {job.code} {job.title}
            </h3>
            <p style={{ margin: "-4px 0 10px", color: "#6f6f6f" }}>
              {job.field} · {job.tools.join(", ")}
            </p>
            <div className={styles.thumbs}>
              {(job.shots ?? []).map((shot, n) => (
                <button
                  key={shot.src}
                  type="button"
                  className={styles.thumb}
                  title={shot.caption}
                  onDoubleClick={() => openAt(start + n)}
                  onKeyDown={(event) =>
                    event.key === "Enter" && openAt(start + n)
                  }
                  onPointerUp={(event) =>
                    event.pointerType === "touch" && openAt(start + n)
                  }
                >
                  <span className={styles.thumbFrame}>
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="200px"
                      style={{ objectFit: "cover", objectPosition: "top" }}
                    />
                  </span>
                  <span style={{ overflowWrap: "anywhere" }}>
                    {fileName(shot.src)}
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </Explorer>
  );
};

/** Tombol bulat ala Picture and Fax Viewer */
const ViewerArrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
    <defs>
      <linearGradient id={`xp-arrow-${dir}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fd16a" />
        <stop offset="1" stopColor="#2f8f1f" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="10.5" fill={`url(#xp-arrow-${dir})`} stroke="#1f6a14" />
    <path
      d={dir === "left" ? "M14 7 L9 12 L14 17" : "M10 7 L15 12 L10 17"}
      fill="none"
      stroke="#fff"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PictureViewer = ({ data, payload, t }: AppContext) => {
  const items = flattenShots(jobsWithShots(data.freelance.jobs));
  const [index, setIndex] = useState(() =>
    Math.min(Math.max(Number(payload) || 0, 0), Math.max(items.length - 1, 0)),
  );
  const go = (step: number) =>
    setIndex((prev) => (prev + step + items.length) % items.length);

  // Panah kiri/kanan seperti viewer asli, hanya saat fokus ada di jendela ini
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!root) return;
    const onKey = (event: KeyboardEvent) => {
      if (!root.contains(document.activeElement)) return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const shot = items[index];
  if (!shot) return <p style={{ padding: 16 }}>{t.fileNotFound}</p>;
  return (
    <div ref={setRoot} className={styles.viewer}>
      <div className={styles.viewerStage}>
        <Image
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          fill
          sizes="(max-width: 639px) 100vw, 760px"
          quality={85}
          style={{ objectFit: "contain" }}
        />
      </div>
      <p className={styles.viewerCaption}>
        <b>{shot.label}</b>
        <br />
        {shot.caption}
      </p>
      <div className={styles.viewerBar}>
        <button
          type="button"
          className={styles.viewerButton}
          onClick={() => go(-1)}
          title={t.previous}
          aria-label={t.previous}
        >
          <ViewerArrow dir="left" />
        </button>
        <button
          type="button"
          className={styles.viewerButton}
          onClick={() => go(1)}
          title={t.next}
          aria-label={t.next}
        >
          <ViewerArrow dir="right" />
        </button>
        <span className={styles.viewerStatus} aria-live="polite">
          {fileName(shot.src)} · {t.pictureOf(index + 1, items.length)}
        </span>
        <a
          className={styles.button}
          href={shot.src}
          target="_blank"
          rel="noreferrer"
        >
          {t.openOriginal}
        </a>
      </div>
    </div>
  );
};

const ContactApp = ({ data, t }: AppContext) => {
  const [subject, setSubject] = useState(t.mailSubject);
  const [message, setMessage] = useState("");
  const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  const socials = data.socials.filter((social) => social.id !== "email");

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 320,
      }}
      onSubmit={(event) => {
        event.preventDefault();
        window.location.href = mailto;
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 6,
          padding: 6,
          borderBottom: "1px solid #d6d2c2",
          flexWrap: "wrap",
        }}
      >
        <button type="submit" className={styles.button}>
          <span style={{ width: 18, height: 18, display: "inline-block" }}>
            <Icon name="contact" />
          </span>
          {t.send}
        </button>
        {socials.map((social) => (
          <a
            key={social.id}
            className={styles.button}
            href={social.href}
            target="_blank"
            rel="noreferrer"
          >
            {social.label}
          </a>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "64px minmax(0,1fr)",
          gap: 6,
          padding: 8,
          alignItems: "center",
        }}
      >
        <label htmlFor="xp-to">{t.to}</label>
        <input
          id="xp-to"
          className={styles.field}
          value={data.profile.email}
          readOnly
        />
        <label htmlFor="xp-subject">{t.subject}</label>
        <input
          id="xp-subject"
          className={styles.field}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder={t.mailSubject}
        />
      </div>
      <label htmlFor="xp-message" className="sr-only">
        {t.message}
      </label>
      <textarea
        id="xp-message"
        className={styles.field}
        style={{
          flex: 1,
          resize: "none",
          border: 0,
          borderTop: "1px solid #7f9db9",
          minHeight: 180,
        }}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={t.messagePlaceholder(data.profile.name.split(" ")[0])}
      />
    </form>
  );
};

const CvApp = ({ data, t }: AppContext) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <div
      style={{
        display: "flex",
        gap: 6,
        padding: 6,
        borderBottom: "1px solid #d6d2c2",
        alignItems: "center",
      }}
    >
      <a
        className={styles.button}
        href={data.cv.href}
        download={data.cv.fileName}
      >
        {t.saveCopy}
      </a>
      <a
        className={styles.button}
        href={data.cv.href}
        target="_blank"
        rel="noreferrer"
      >
        {t.openNewTab}
      </a>
    </div>
    <iframe
      title={data.cv.fileName}
      src={`${data.cv.href}#view=FitH`}
      style={{
        flex: 1,
        width: "100%",
        border: 0,
        background: "#808080",
        minHeight: 300,
      }}
    />
  </div>
);

const ReadmeApp = ({ data, t }: AppContext) => (
  <pre
    style={{
      margin: 0,
      padding: 10,
      minHeight: "100%",
      background: "#fff",
      fontFamily: '"Lucida Console", "Courier New", monospace',
      fontSize: 13,
      lineHeight: 1.5,
      whiteSpace: "pre-wrap",
    }}
  >
    {t.readme(data.profile.name.split(" ")[0], data.profile.availability)}
  </pre>
);

const RecycleApp = ({ t }: { t: XpCopy }) => (
  <div
    style={{
      background: "#fff",
      minHeight: "100%",
      padding: 24,
      display: "grid",
      placeItems: "center",
      textAlign: "center",
    }}
  >
    <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
      <span style={{ width: 48, height: 48 }}>
        <Icon name="recycle" />
      </span>
      <p style={{ margin: 0 }}>{t.recycleEmpty}</p>
      <p style={{ margin: 0, color: "#6f6f6f" }}>{t.recycleJoke}</p>
    </div>
  </div>
);

export const APPS: Record<AppId, AppDefinition> = {
  about: {
    title: ({ t }) => t.titles.about,
    icon: "about",
    size: { w: 480, h: 600 },
    render: (ctx) => <About {...ctx} />,
  },
  services: {
    title: ({ t }) => t.titles.services,
    icon: "services",
    size: { w: 680, h: 500 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <ServicesApp {...ctx} />,
  },
  experience: {
    title: ({ t }) => t.titles.experience,
    icon: "experience",
    size: { w: 680, h: 480 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <ExperienceApp {...ctx} />,
  },
  skills: {
    title: ({ t }) => t.titles.skills,
    icon: "skills",
    size: { w: 760, h: 520 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <SkillsApp {...ctx} />,
  },
  projects: {
    title: ({ t }) => t.titles.projects,
    icon: "projects",
    size: { w: 720, h: 480 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <ProjectsApp {...ctx} />,
  },
  project: {
    title: (ctx) =>
      ctx.data.projects.find((item) => item.slug === ctx.payload)?.title ??
      ctx.t.titles.project,
    icon: "project",
    size: { w: 560, h: 560 },
    render: (ctx) => <ProjectApp {...ctx} />,
  },
  pictures: {
    title: ({ t }) => t.titles.pictures,
    icon: "pictures",
    size: { w: 760, h: 540 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <PicturesApp {...ctx} />,
  },
  picture: {
    title: ({ t }) => t.titles.viewer,
    icon: "project",
    size: { w: 800, h: 620 },
    single: true,
    // key = payload: buka gambar lain dari folder = viewer mulai dari gambar itu
    render: (ctx) => <PictureViewer key={ctx.payload} {...ctx} />,
  },
  contact: {
    title: ({ t }) => t.titles.contact,
    icon: "contact",
    size: { w: 560, h: 440 },
    menubar: [
      "File",
      "Edit",
      "View",
      "Insert",
      "Format",
      "Tools",
      "Message",
      "Help",
    ],
    render: (ctx) => <ContactApp {...ctx} />,
  },
  cv: {
    title: (ctx) => `${ctx.data.cv.fileName} - ${ctx.t.titles.reader}`,
    icon: "cv",
    size: { w: 640, h: 560 },
    render: (ctx) => <CvApp {...ctx} />,
  },
  readme: {
    title: ({ t }) => t.titles.readme,
    icon: "readme",
    size: { w: 480, h: 420 },
    menubar: ["File", "Edit", "Format", "View", "Help"],
    render: (ctx) => <ReadmeApp {...ctx} />,
  },
  recycle: {
    title: ({ t }) => t.titles.recycle,
    icon: "recycle",
    size: { w: 420, h: 300 },
    render: ({ t }) => <RecycleApp t={t} />,
  },
};
