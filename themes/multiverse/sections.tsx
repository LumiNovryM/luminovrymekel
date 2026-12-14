"use client";

import Image from "next/image";
import Link from "next/link";
import type { Portfolio, Project } from "@/content/types";
import art from "@/public/assets/multiverse/portal.webp";
import { useCopy, useLocale } from "@/lib/i18n/locale-context";
import { otherLocale } from "@/lib/i18n/locale";
import { selectHref, simpleHref, themeHref } from "@/themes/registry";
import { COPY } from "./copy";
import { Printed, Label, Rays, Reveal, SectionTitle } from "./parts";

const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const body =
  "font-[family-name:var(--mv-sans)] text-[16px] leading-[1.6] text-[#d2c9ea]";
const h3 =
  "font-[family-name:var(--mv-display)] text-[clamp(28px,3vw,36px)] font-light leading-[1.1] tracking-[-0.035em] text-[#f0f0f8]";

/* ───────────────────────── Dossier ───────────────────────── */

export const Dossier = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  const { profile } = data;
  const facts = [
    [t.facts.name, profile.name],
    [t.facts.role, profile.role],
    [t.facts.also, profile.secondaryRole],
    [t.facts.based, profile.location],
    [t.facts.status, profile.availability],
  ];

  return (
    <section
      id="dossier"
      className="scroll-mt-20 bg-[#07040f] py-[clamp(80px,12vw,160px)]"
    >
      <div
        className={`${shell} grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24`}
      >
        <div>
          <Label>
            {"// "}
            {t.nav.dossier}
          </Label>
          <Reveal>
            <p className="mt-6 font-[family-name:var(--mv-display)] text-[clamp(30px,3.6vw,48px)] font-extralight leading-[1.15] tracking-[-0.03em] text-[#ececf6]">
              {profile.summary}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <dl className="border-t border-white/12">
            {facts.map(([term, value]) => (
              <div
                key={term}
                className="grid grid-cols-[110px_1fr] gap-4 border-b border-white/12 py-4"
              >
                <dt>
                  <Label className="pt-1">{term}</Label>
                </dt>
                <dd className="font-[family-name:var(--mv-sans)] text-[15px] text-[#ececf6]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};

/* ───────────────────────── Services ───────────────────────── */

export const Services = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  return (
    <section
      id="services"
      className="mv-halftone scroll-mt-20 bg-[#0e0820] py-[clamp(80px,12vw,160px)]"
    >
      <div className={shell}>
        <SectionTitle count={data.services.length}>{t.services}</SectionTitle>
        <div className="mt-16 grid gap-x-16 gap-y-16 md:grid-cols-2">
          {data.services.map((service, index) => (
            <Reveal key={service.id} delay={(index % 2) * 0.1}>
              <article className="border-t border-white/12 pt-6">
                <Label>
                  #{index + 1} {service.id}
                </Label>
                <h3 className={`mt-5 ${h3}`}>{service.title}</h3>
                <p className={`mt-4 max-w-[46ch] ${body}`}>
                  {service.description}
                </p>
                <p className="mt-6 font-[family-name:var(--mv-mono)] text-[12px] text-[#1ee8ff]">
                  {service.tools.join(" / ")}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/12 pt-8">
          <Label className="text-[#d9f7ff]">
            {"// "}
            {data.profile.availability}
          </Label>
          <a
            href="#contact"
            className="rounded-[3px] px-5 py-2.5 font-[family-name:var(--mv-sans)] text-[14px] font-medium uppercase tracking-[0.04em] [font-stretch:80%] transition-[background-color,box-shadow] bg-[#ff2bd6] text-[#07040f] shadow-[4px_4px_0_#1ee8ff] hover:bg-[#ff5ce0] hover:shadow-[6px_6px_0_#1ee8ff]"
          >
            {t.briefMe}
          </a>
        </Reveal>
      </div>
    </section>
  );
};

/* ───────────────────────── Freelance ───────────────────────── */

export const Freelance = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  const { freelance } = data;
  return (
    <section
      id="freelance"
      className="scroll-mt-20 bg-[#07040f] py-[clamp(80px,12vw,160px)]"
    >
      <div className={shell}>
        <SectionTitle count={freelance.jobs.length}>
          {t.freelanceLog}
        </SectionTitle>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <Reveal>
            <p className="font-[family-name:var(--mv-display)] text-[clamp(24px,2.6vw,34px)] font-extralight leading-[1.25] tracking-[-0.02em] text-[#ececf6]">
              {freelance.intro}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="border-t border-white/12">
              {[
                [t.facts.status, data.profile.availability],
                [t.languages, freelance.languages],
                [t.contact, data.profile.email],
              ].map(([term, value]) => (
                <div
                  key={term}
                  className="grid grid-cols-[110px_1fr] gap-4 border-b border-white/12 py-4"
                >
                  <dt>
                    <Label className="pt-1">{term}</Label>
                  </dt>
                  <dd className="break-words font-[family-name:var(--mv-sans)] text-[15px] text-[#ececf6]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Rekam jejak dalam angka */}
        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden border border-white/12 bg-white/12 lg:grid-cols-4">
          {freelance.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-3 bg-[#07040f] p-6">
              <dt className="font-[family-name:var(--mv-sans)] text-[14px] leading-snug text-[#c9c9e6]">{stat.label}</dt>
              <dd className="font-[family-name:var(--mv-display)] text-[clamp(48px,6vw,84px)] font-extralight leading-none tracking-[-0.045em] text-[#f4f4fb] mv-split">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Cara kerja */}
        <ol className="grid gap-px overflow-hidden border border-t-0 border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {freelance.process.map((step, index) => (
            <li key={step.title} className="bg-[#07040f] p-6">
              <Label>
                {t.step} {String(index + 1).padStart(2, "0")}
              </Label>
              <p className="mt-5 font-[family-name:var(--mv-display)] text-[28px] font-light tracking-[-0.03em] text-[#f0f0f8]">
                {step.title}
              </p>
              <p className="mt-2 font-[family-name:var(--mv-sans)] text-[14px] leading-relaxed text-[#d2c9ea]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        {/* Job yang sudah selesai */}
        <div className="mt-20">
          <Label>
            {"// "}
            {t.recentJobs}
          </Label>
          <ol className="mt-6 border-t border-white/12">
            {freelance.jobs.map((job) => (
              <li
                key={job.code}
                className="grid gap-3 border-b border-white/12 py-7 md:grid-cols-[90px_minmax(0,1.3fr)_minmax(0,1fr)] md:gap-10"
              >
                <Label className="pt-1.5">{job.code}</Label>
                <div>
                  <h3 className="font-[family-name:var(--mv-display)] text-[clamp(24px,2.4vw,30px)] font-light leading-tight tracking-[-0.03em] text-[#f0f0f8]">
                    {job.title}
                  </h3>
                  <p className={`mt-2 max-w-[56ch] ${body}`}>{job.summary}</p>
                </div>
                <div className="md:pt-1.5">
                  <Label>{job.field}</Label>
                  <p className="mt-3 font-[family-name:var(--mv-sans)] text-[14px] text-[#d2c9ea]">
                    {job.deliverables}
                  </p>
                  <p className="mt-2 font-[family-name:var(--mv-mono)] text-[12px] text-[#1ee8ff]">
                    {job.tools.join(" / ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── Work ───────────────────────── */

const Cover = ({ project }: { project: Project }) => (
  <div className="mv-misprint relative flex aspect-[4/3] items-end overflow-hidden bg-[radial-gradient(circle_at_50%_50%,#8a3cff_0%,#2a0f5c_45%,#07040f_100%)] p-6">
    <Rays className="absolute inset-0 h-full w-full text-[#1ee8ff] opacity-60 transition-transform duration-[1.6s] group-hover:rotate-6" />
    <span className="mv-split relative font-[family-name:var(--mv-display)] text-[clamp(44px,5vw,72px)] font-extralight leading-none tracking-[-0.04em] text-white">
      {project.title}
    </span>
  </div>
);

const WorkItem = ({ project, index }: { project: Project; index: number }) => {
  const t = useCopy(COPY);
  const Wrapper = project.href ? "a" : "div";
  return (
    <Wrapper
      {...(project.href
        ? { href: project.href, target: "_blank", rel: "noreferrer" }
        : {})}
      className="group block"
    >
      <Label>
        #{String(index + 1).padStart(2, "0")} {project.category}
        {project.period ? ` · ${project.period}` : ""}
      </Label>
      <h3 className={`mt-4 ${h3}`}>
        {project.title}
        {project.href && (
          <span className="ml-2 inline-block text-[0.6em] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
            ↗
          </span>
        )}
      </h3>
      {project.context && (
        <p className="mt-1 font-[family-name:var(--mv-sans)] text-[14px] text-[#e07ad0]">
          {project.context}
        </p>
      )}
      <p className={`mt-4 max-w-[52ch] ${body}`}>{project.description}</p>
      <div className="mt-7">
        {project.image ? (
          <Printed
            src={project.image}
            alt={`${project.title} ${t.screenshot}`}
            sizes="(min-width: 768px) 620px, 100vw"
          />
        ) : (
          <Cover project={project} />
        )}
      </div>
      <p className="mt-4 font-[family-name:var(--mv-mono)] text-[12px] text-[#1ee8ff]">
        {project.stack.join(" / ")}
      </p>
    </Wrapper>
  );
};

export const Work = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  return (
    <section
      id="work"
      className="scroll-mt-20 bg-[#0e0820] py-[clamp(80px,12vw,160px)]"
    >
      <div className={shell}>
        <SectionTitle count={data.projects.length}>
          {t.selectedWork}
        </SectionTitle>
        <div className="mt-16 grid gap-x-16 gap-y-24 md:grid-cols-2">
          {data.projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 2) * 0.1}
              className={index % 2 === 1 ? "md:mt-32" : undefined}
            >
              <WorkItem project={project} index={index} />
            </Reveal>
          ))}
        </div>
        <div className="mt-20 border-t border-white/12 pt-8">
          <a
            href={data.allProjectsHref}
            target="_blank"
            rel="noreferrer"
            className="font-[family-name:var(--mv-sans)] text-[15px] text-[#ece6fa] underline-offset-4 hover:underline"
          >
            {t.moreOnGithub}
          </a>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── Record ───────────────────────── */

export const Record = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  return (
    <section
      id="record"
      className="mv-halftone scroll-mt-20 bg-[#07040f] py-[clamp(80px,12vw,160px)]"
    >
      <div className={shell}>
        <SectionTitle count={data.experience.length}>{t.record}</SectionTitle>

        <ol className="mt-16 border-t border-white/12">
          {data.experience.map((item) => (
            <li
              key={`${item.company}-${item.role}`}
              className="border-b border-white/12"
            >
              <details className="group">
                <summary className="grid cursor-pointer list-none grid-cols-1 gap-2 py-7 marker:hidden md:grid-cols-[200px_1fr_auto] md:items-baseline md:gap-10 [&::-webkit-details-marker]:hidden">
                  <Label>{item.period}</Label>
                  <span>
                    <span className={`block ${h3}`}>{item.role}</span>
                    <span className="mt-1 block font-[family-name:var(--mv-sans)] text-[15px] text-[#ad9fd6]">
                      {item.company}
                      {item.location ? ` · ${item.location}` : ""}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="hidden font-[family-name:var(--mv-mono)] text-[18px] text-[#1ee8ff] transition-transform duration-300 group-open:rotate-45 md:block"
                  >
                    +
                  </span>
                </summary>
                <div className="grid pb-8 md:grid-cols-[200px_1fr_auto] md:gap-10">
                  <span />
                  <div>
                    <ul className="grid max-w-[70ch] gap-3">
                      {item.highlights.map((point) => (
                        <li key={point} className={`relative pl-5 ${body}`}>
                          <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-[#1ee8ff]" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    {item.stack && (
                      <p className="mt-5 font-[family-name:var(--mv-mono)] text-[12px] text-[#1ee8ff]">
                        {item.stack.join(" / ")}
                      </p>
                    )}
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ol>

        {/* Pendidikan & sertifikasi */}
        <div className="mt-24 grid gap-14 md:grid-cols-3">
          <Reveal>
            <Label>
              {"// "}
              {t.education}
            </Label>
            {data.education.map((item) => (
              <div key={item.school} className="mt-5">
                <p className="font-[family-name:var(--mv-sans)] text-[16px] text-[#ececf6]">
                  {item.school}
                </p>
                <p className="font-[family-name:var(--mv-sans)] text-[14px] text-[#ad9fd6]">
                  {item.major} · {item.period}
                </p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <Label>
              {"// "}
              {t.leadership}
            </Label>
            {data.leadership.map((item) => (
              <div key={item.organization + item.role} className="mt-5">
                <p className="font-[family-name:var(--mv-sans)] text-[16px] text-[#ececf6]">
                  {item.role}
                </p>
                <p className="font-[family-name:var(--mv-sans)] text-[14px] text-[#ad9fd6]">
                  {item.organization} · {item.period}
                </p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <Label>
              {"// "}
              {t.certifications}
            </Label>
            <ul className="mt-5 grid gap-1.5">
              {data.certifications.map((item) => (
                <li
                  key={item}
                  className="font-[family-name:var(--mv-sans)] text-[14px] text-[#d2c9ea]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── Arsenal (skills) ───────────────────────── */

export const Arsenal = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  return (
    <section
      id="arsenal"
      className="scroll-mt-20 bg-[#0e0820] py-[clamp(80px,12vw,160px)]"
    >
      <div className={shell}>
        <SectionTitle
          count={data.skills.reduce(
            (total, group) => total + group.skills.length,
            0,
          )}
        >
          {t.arsenal}
        </SectionTitle>
        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.skills.map((group, index) => (
            <Reveal key={group.id} delay={(index % 3) * 0.08}>
              <div className="border-t border-white/12 pt-5">
                <Label>
                  #{index + 1} {group.label}
                </Label>
                <ul className="mt-5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      title={skill.description}
                      className="border-b border-white/[0.06] py-2 font-[family-name:var(--mv-sans)] text-[15px] text-[#dedef0]"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── Contact ───────────────────────── */

export const Contact = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(t.mailSubject)}`;
  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#07040f] py-[clamp(100px,14vw,200px)]"
    >
      <Image
        src={art}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[62%_45%] opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0e0820] via-[#07040f]/70 to-[#07040f]"
      />

      <div className={`${shell} flex flex-col items-center text-center`}>
        <Label className="text-[#d9f7ff]">
          {"// "}
          {data.profile.availability}
        </Label>
        <Reveal>
          <h2 className="mv-split mt-6 font-[family-name:var(--mv-display)] text-[clamp(52px,9vw,128px)] font-extralight leading-[0.95] tracking-[-0.045em] text-[#f4f4fb]">
            {t.contactTitle[0]}
            <br />
            {t.contactTitle[1]}
          </h2>
        </Reveal>
        <p className={`mt-8 max-w-[44ch] ${body} text-[17px] text-[#e6e0f5]`}>
          {t.contactBody}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={mailto}
            className="rounded-[3px] px-6 py-3 font-[family-name:var(--mv-sans)] text-[16px] font-semibold transition-[background-color,box-shadow] bg-[#ff2bd6] text-[#07040f] shadow-[4px_4px_0_#1ee8ff] hover:bg-[#ff5ce0] hover:shadow-[6px_6px_0_#1ee8ff]"
          >
            {data.profile.email}
          </a>
          <a
            href={data.cv.href}
            download={data.cv.fileName}
            className="rounded-[3px] border border-white/30 px-6 py-3 font-[family-name:var(--mv-sans)] text-[16px] font-medium text-[#ececf6] transition-colors hover:border-white"
          >
            {t.downloadCv}
          </a>
        </div>
        <ul className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3">
          {data.socials
            .filter((social) => social.id !== "email")
            .map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-[family-name:var(--mv-mono)] text-[12px] uppercase tracking-[0.08em] text-[#d2c9ea] transition-colors hover:text-white"
                >
                  {social.label} ↗
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

/* ───────────────────────── Footer ───────────────────────── */

export const Footer = ({
  data,
  themeId,
}: {
  data: Portfolio;
  themeId: "dune" | "multiverse";
}) => {
  const t = useCopy(COPY);
  const locale = useLocale();
  const other = otherLocale(locale);
  return (
    <footer className="border-t border-white/10 bg-[#07040f] py-10">
      <div
        className={`${shell} flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between`}
      >
        <div>
          <p className="font-[family-name:var(--mv-display)] text-[40px] font-light uppercase leading-[0.86] tracking-[-0.06em] text-[#f2f2fa]">
            <span className="mv-split">Lumi</span>
            <br />
            <span className="mv-split">Meckel</span>
          </p>
          <Label className="mt-4">
            © {new Date().getFullYear()} {data.profile.name}
          </Label>
        </div>
        <div className="flex gap-8">
          <Link
            href={selectHref(locale)}
            className="font-[family-name:var(--mv-mono)] text-[12px] uppercase tracking-[0.08em] text-[#86d9ec] hover:text-white"
          >
            {t.switchTheme}
          </Link>
          <Link
            href={simpleHref(locale)}
            className="font-[family-name:var(--mv-mono)] text-[12px] uppercase tracking-[0.08em] text-[#86d9ec] hover:text-white"
          >
            {t.simpleView}
          </Link>
          <Link
            href={themeHref(themeId, other)}
            hrefLang={other}
            className="font-[family-name:var(--mv-mono)] text-[12px] uppercase tracking-[0.08em] text-[#86d9ec] hover:text-white"
          >
            {t.otherLanguage}
          </Link>
        </div>
      </div>
    </footer>
  );
};
