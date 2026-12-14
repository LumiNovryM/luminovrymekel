"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import type { Portfolio } from "@/content/types";
import Icon, { type IconName } from "./icons";
import styles from "./xp.module.css";

export type AppId =
  | "about"
  | "services"
  | "experience"
  | "skills"
  | "projects"
  | "project"
  | "contact"
  | "cv"
  | "readme"
  | "recycle";

export type AppContext = {
  data: Portfolio;
  payload?: string;
  open: (app: AppId, payload?: string) => void;
};

type AppDefinition = {
  title: (ctx: AppContext) => string;
  icon: IconName;
  size: { w: number; h: number };
  menubar?: string[];
  render: (ctx: AppContext) => ReactNode;
};

/* ---------- Bagian bersama ---------- */

const OtherPlaces = ({ open, except }: { open: AppContext["open"]; except: AppId }) => {
  const places: { app: AppId; label: string; icon: IconName }[] = [
    { app: "about", label: "About Me", icon: "about" },
    { app: "services", label: "Services", icon: "services" },
    { app: "experience", label: "Experience", icon: "experience" },
    { app: "skills", label: "Skills", icon: "skills" },
    { app: "projects", label: "Projects", icon: "projects" },
    { app: "contact", label: "Contact", icon: "contact" },
  ];
  return (
    <section className={styles.taskGroup}>
      <h4>Other Places</h4>
      <ul>
        {places
          .filter((place) => place.app !== except)
          .map((place) => (
            <li key={place.app}>
              <button type="button" onClick={() => open(place.app)}>
                <span style={{ width: 16, height: 16, display: "inline-block" }}>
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
      <OtherPlaces open={ctx.open} except={self} />
      <section className={styles.taskGroup}>
        <h4>Details</h4>
        <p>{details}</p>
      </section>
    </aside>
    <div className={styles.content}>{children}</div>
  </div>
);

/* ---------- Isi tiap aplikasi ---------- */

const About = ({ data, open }: AppContext) => {
  const { profile } = data;
  return (
    <div style={{ padding: 12, display: "grid", gap: 12 }}>
      <fieldset className={styles.fieldset}>
        <legend>System</legend>
        <div style={{ display: "grid", gridTemplateColumns: "64px minmax(0,1fr)", gap: 14, alignItems: "start" }}>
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
        <legend>Registered to</legend>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "110px minmax(0,1fr)", gap: "4px 8px" }}>
          <dt>Location:</dt>
          <dd style={{ margin: 0 }}>{profile.location}</dd>
          <dt>Email:</dt>
          <dd style={{ margin: 0, overflowWrap: "anywhere" }}>{profile.email}</dd>
          <dt>Status:</dt>
          <dd style={{ margin: 0, color: "#1b7d1b", fontWeight: 700 }}>{profile.availability}</dd>
        </dl>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Summary</legend>
        <p style={{ margin: 0, lineHeight: 1.55 }}>{profile.summary}</p>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Education & certifications</legend>
        {data.education.map((item) => (
          <p key={item.school} style={{ margin: "0 0 8px" }}>
            <strong>{item.school}</strong>, {item.major}
            <br />
            <span style={{ color: "#6f6f6f" }}>
              {[item.period, item.note].filter(Boolean).join(" · ")}
            </span>
          </p>
        ))}
        <p style={{ margin: 0, lineHeight: 1.5, color: "#333" }}>{data.certifications.join(" · ")}</p>
      </fieldset>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 6 }}>
        <button type="button" className={styles.button} onClick={() => open("experience")}>
          Experience…
        </button>
        <button type="button" className={styles.button} onClick={() => open("cv")}>
          Open CV
        </button>
        <button type="button" className={styles.button} onClick={() => open("contact")}>
          Contact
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
        <h4>Hire Tasks</h4>
        <ul>
          <li>
            <button type="button" onClick={() => ctx.open("contact")}>
              Start a project
            </button>
          </li>
          <li>
            <button type="button" onClick={() => ctx.open("projects")}>
              See past work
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
        <p style={{ margin: "0 0 6px", lineHeight: 1.55 }}>{service.description}</p>
        <p style={{ margin: 0, color: "#215dc6" }}>{service.tools.join(", ")}</p>
      </section>
    ))}

    <section style={{ marginBottom: 18 }}>
      <h3 className={styles.groupTitle}>How it works</h3>
      <p style={{ margin: "0 0 8px", lineHeight: 1.55 }}>{ctx.data.freelance.intro}</p>
      <ol style={{ margin: 0, paddingLeft: 18, lineHeight: 1.55 }}>
        {ctx.data.freelance.process.map((step) => (
          <li key={step.title}>
            <b>{step.title}.</b> {step.detail}
          </li>
        ))}
      </ol>
      <p style={{ margin: "6px 0 0", color: "#6f6f6f" }}>{ctx.data.freelance.languages}</p>
    </section>

    <section style={{ marginBottom: 18 }}>
      <h3 className={styles.groupTitle}>Recent jobs (client names kept private)</h3>
      {ctx.data.freelance.jobs.map((job) => (
        <div key={job.code} style={{ marginBottom: 10 }}>
          <p style={{ margin: 0, fontWeight: 700 }}>
            {job.code} {job.title}
          </p>
          <p style={{ margin: "1px 0", color: "#6f6f6f" }}>{job.field}</p>
          <p style={{ margin: 0, lineHeight: 1.5 }}>
            {job.summary} <span style={{ color: "#215dc6" }}>{job.tools.join(", ")}</span>
          </p>
        </div>
      ))}
    </section>

    <button type="button" className={styles.button} onClick={() => ctx.open("contact")}>
      Start a project…
    </button>
  </Explorer>
);

const ExperienceApp = (ctx: AppContext) => (
  <Explorer ctx={ctx} self="experience" details={`${ctx.data.experience.length} role(s)`}>
    {ctx.data.experience.map((item) => (
      <article key={`${item.company}-${item.period}`} style={{ marginBottom: 20 }}>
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
        {item.stack && <p style={{ margin: "8px 0 0", color: "#215dc6" }}>{item.stack.join(", ")}</p>}
      </article>
    ))}
    <h3 className={styles.groupTitle}>Leadership</h3>
    {ctx.data.leadership.map((item) => (
      <p key={item.role} style={{ margin: "0 0 10px", lineHeight: 1.5 }}>
        <strong>{item.role}</strong>, {item.organization} <span style={{ color: "#6f6f6f" }}>({item.period})</span>
        <br />
        {item.highlights.join(" ")}
      </p>
    ))}
  </Explorer>
);

const SkillsApp = (ctx: AppContext) => {
  const total = ctx.data.skills.reduce((sum, category) => sum + category.skills.length, 0);
  return (
    <Explorer ctx={ctx} self="skills" details={`${total} objects in ${ctx.data.skills.length} groups`}>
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
        <h4>Project Tasks</h4>
        <ul>
          <li>
            <a href={ctx.data.allProjectsHref} target="_blank" rel="noreferrer">
              View all on GitHub
            </a>
          </li>
        </ul>
      </section>
    }
    details={`${ctx.data.projects.length} projects. Double-click to open.`}
  >
    <div className={styles.thumbs}>
      {ctx.data.projects.map((project) => (
        <button
          key={project.slug}
          type="button"
          className={styles.thumb}
          onDoubleClick={() => ctx.open("project", project.slug)}
          onKeyDown={(event) => event.key === "Enter" && ctx.open("project", project.slug)}
          onPointerUp={(event) => event.pointerType === "touch" && ctx.open("project", project.slug)}
        >
          <span className={styles.thumbFrame}>
            {project.image ? (
              <Image src={project.image} alt="" fill sizes="200px" style={{ objectFit: "cover" }} />
            ) : (
              <span style={{ position: "absolute", inset: "22%", display: "block" }}>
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

const ProjectApp = ({ data, payload }: AppContext) => {
  const project = data.projects.find((item) => item.slug === payload);
  if (!project) return <p style={{ padding: 16 }}>File not found.</p>;
  return (
    <div style={{ background: "#fff", minHeight: "100%", padding: 16, display: "grid", gap: 12 }}>
      {project.image && (
        <div style={{ position: "relative", aspectRatio: "16 / 9", border: "1px solid #c7c7c7" }}>
          <Image src={project.image} alt={project.title} fill sizes="600px" style={{ objectFit: "cover" }} />
        </div>
      )}
      <h3 style={{ margin: 0, fontSize: 17 }}>{project.title}</h3>
      <p style={{ margin: 0, color: "#6f6f6f" }}>
        {[project.category, project.context, project.period].filter(Boolean).join(" · ")}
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
            <a className={styles.button} href={project.href} target="_blank" rel="noreferrer">
              Open live
            </a>
          )}
          {project.repo && (
            <a className={styles.button} href={project.repo} target="_blank" rel="noreferrer">
              Source
            </a>
          )}
        </div>
      )}
    </div>
  );
};

const ContactApp = ({ data }: AppContext) => {
  const [subject, setSubject] = useState("Project inquiry");
  const [message, setMessage] = useState("");
  const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  const socials = data.socials.filter((social) => social.id !== "email");

  return (
    <form
      style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 320 }}
      onSubmit={(event) => {
        event.preventDefault();
        window.location.href = mailto;
      }}
    >
      <div style={{ display: "flex", gap: 6, padding: 6, borderBottom: "1px solid #d6d2c2", flexWrap: "wrap" }}>
        <button type="submit" className={styles.button}>
          <span style={{ width: 18, height: 18, display: "inline-block" }}>
            <Icon name="contact" />
          </span>
          Send
        </button>
        {socials.map((social) => (
          <a key={social.id} className={styles.button} href={social.href} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "64px minmax(0,1fr)", gap: 6, padding: 8, alignItems: "center" }}>
        <label htmlFor="xp-to">To:</label>
        <input id="xp-to" className={styles.field} value={data.profile.email} readOnly />
        <label htmlFor="xp-subject">Subject:</label>
        <input
          id="xp-subject"
          className={styles.field}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="Project inquiry"
        />
      </div>
      <label htmlFor="xp-message" className="sr-only">
        Message
      </label>
      <textarea
        id="xp-message"
        className={styles.field}
        style={{ flex: 1, resize: "none", border: 0, borderTop: "1px solid #7f9db9", minHeight: 180 }}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder={`Hi ${data.profile.name.split(" ")[0]}, I'd like to build… Timeline: … Budget: …`}
      />
    </form>
  );
};

const CvApp = ({ data }: AppContext) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <div style={{ display: "flex", gap: 6, padding: 6, borderBottom: "1px solid #d6d2c2", alignItems: "center" }}>
      <a className={styles.button} href={data.cv.href} download={data.cv.fileName}>
        Save a Copy…
      </a>
      <a className={styles.button} href={data.cv.href} target="_blank" rel="noreferrer">
        Open in new tab
      </a>
    </div>
    <iframe
      title={data.cv.fileName}
      src={`${data.cv.href}#view=FitH`}
      style={{ flex: 1, width: "100%", border: 0, background: "#808080", minHeight: 300 }}
    />
  </div>
);

const ReadmeApp = ({ data }: AppContext) => (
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
    {`Welcome to ${data.profile.name.split(" ")[0]}'s PC.
${data.profile.availability}.

Everything in my portfolio lives on this desktop:

  About Me ........ who I am
  Services ........ what I can build for you
  Experience ...... where I've worked
  Skills .......... what I work with
  Projects ........ what I've built
  Contact ......... say hi
  CV.pdf .......... the printable version

Double-click an icon to open it (one tap on a phone).
Drag windows by their blue title bar.
The Start button has everything too, including other themes.

In a hurry? Start > Simple view.`}
  </pre>
);

const RecycleApp = () => (
  <div style={{ background: "#fff", minHeight: "100%", padding: 24, display: "grid", placeItems: "center", textAlign: "center" }}>
    <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
      <span style={{ width: 48, height: 48 }}>
        <Icon name="recycle" />
      </span>
      <p style={{ margin: 0 }}>The Recycle Bin is empty.</p>
      <p style={{ margin: 0, color: "#6f6f6f" }}>Old bugs were fixed, not deleted.</p>
    </div>
  </div>
);

export const APPS: Record<AppId, AppDefinition> = {
  about: { title: () => "System Properties: About Me", icon: "about", size: { w: 480, h: 600 }, render: (ctx) => <About {...ctx} /> },
  services: {
    title: () => "Services",
    icon: "services",
    size: { w: 680, h: 500 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <ServicesApp {...ctx} />,
  },
  experience: {
    title: () => "Experience",
    icon: "experience",
    size: { w: 680, h: 480 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <ExperienceApp {...ctx} />,
  },
  skills: {
    title: () => "Skills",
    icon: "skills",
    size: { w: 760, h: 520 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <SkillsApp {...ctx} />,
  },
  projects: {
    title: () => "Projects",
    icon: "projects",
    size: { w: 720, h: 480 },
    menubar: ["File", "Edit", "View", "Favorites", "Tools", "Help"],
    render: (ctx) => <ProjectsApp {...ctx} />,
  },
  project: {
    title: (ctx) => ctx.data.projects.find((item) => item.slug === ctx.payload)?.title ?? "Project",
    icon: "project",
    size: { w: 560, h: 560 },
    render: (ctx) => <ProjectApp {...ctx} />,
  },
  contact: {
    title: () => "New Message",
    icon: "contact",
    size: { w: 560, h: 440 },
    menubar: ["File", "Edit", "View", "Insert", "Format", "Tools", "Message", "Help"],
    render: (ctx) => <ContactApp {...ctx} />,
  },
  cv: { title: (ctx) => `${ctx.data.cv.fileName} - Reader`, icon: "cv", size: { w: 640, h: 560 }, render: (ctx) => <CvApp {...ctx} /> },
  readme: {
    title: () => "Readme.txt - Notepad",
    icon: "readme",
    size: { w: 480, h: 420 },
    menubar: ["File", "Edit", "Format", "View", "Help"],
    render: (ctx) => <ReadmeApp {...ctx} />,
  },
  recycle: { title: () => "Recycle Bin", icon: "recycle", size: { w: 420, h: 300 }, render: () => <RecycleApp /> },
};
