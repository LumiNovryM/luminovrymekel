import type { Metadata } from "next";
import Link from "next/link";
import { portfolio } from "@/content/portfolio";

export const metadata: Metadata = {
  title: `${portfolio.profile.name} · Resume`,
  description: `${portfolio.profile.role} · ${portfolio.profile.secondaryRole}. ${portfolio.profile.tagline}`,
};

/**
 * Versi simpel untuk recruiter yang buru-buru.
 * Server Component murni: tanpa animasi, tanpa JS tema, ramah print.
 */
const SimplePage = () => {
  const { profile, socials, services, freelance, experience, skills, projects, education, leadership, certifications, cv } = portfolio;

  return (
    <div className="min-h-screen bg-white text-neutral-900 print:bg-white">
      <nav className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-3 text-sm">
          <Link href="/?select" className="font-medium text-neutral-600 hover:text-neutral-900">
            ← Lihat versi bertema
          </Link>
          <a
            href={cv.href}
            download={cv.fileName}
            className="rounded-md bg-neutral-900 px-3 py-1.5 font-medium text-white hover:bg-neutral-700"
          >
            Download CV
          </a>
        </div>
      </nav>

      <main className="mx-auto flex max-w-3xl flex-col gap-12 px-6 py-12">
        {/* About */}
        <header id="about" className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold sm:text-4xl">{profile.name}</h1>
          <p className="text-lg font-medium text-neutral-700">
            {profile.role} · {profile.secondaryRole}
          </p>
          <p className="leading-relaxed text-neutral-700">{profile.summary}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-600">
            <li>{profile.location}</li>
            <li>{profile.availability}</li>
          </ul>
        </header>

        {/* Services */}
        <section id="services" aria-labelledby="services-title" className="flex flex-col gap-4">
          <h2 id="services-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Services
          </h2>
          {services.map((service) => (
            <div key={service.id}>
              <h3 className="font-semibold">{service.title}</h3>
              <p className="text-neutral-700">{service.description}</p>
              <p className="text-sm text-neutral-500">{service.tools.join(" · ")}</p>
            </div>
          ))}
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Project inquiry")}`}
            className="w-fit rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
          >
            Start a project
          </a>
        </section>

        {/* Freelance */}
        <section id="freelance" aria-labelledby="freelance-title" className="flex flex-col gap-4">
          <h2 id="freelance-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Freelance
          </h2>
          <p className="leading-relaxed text-neutral-700">{freelance.intro}</p>
          <ol className="grid gap-1 text-sm text-neutral-700 sm:grid-cols-2">
            {freelance.process.map((step, index) => (
              <li key={step.title}>
                <span className="font-semibold">
                  {index + 1}. {step.title}.
                </span>{" "}
                {step.detail}
              </li>
            ))}
          </ol>
          <p className="text-sm text-neutral-500">{freelance.languages}</p>
          <h3 className="mt-2 font-semibold">Recent jobs (client names kept private)</h3>
          <ul className="flex flex-col gap-3">
            {freelance.jobs.map((job) => (
              <li key={job.code}>
                <p>
                  <span className="text-neutral-500">{job.code}</span>{" "}
                  <span className="font-semibold">{job.title}</span>{" "}
                  <span className="text-sm text-neutral-500">· {job.field}</span>
                </p>
                <p className="text-neutral-700">{job.summary}</p>
                <p className="text-sm text-neutral-500">
                  {job.deliverables} · {job.tools.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience */}
        <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-6">
          <h2 id="experience-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Experience
          </h2>
          {experience.map((item) => (
            <article key={`${item.company}-${item.period}`} className="flex flex-col gap-2">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-semibold">
                  {item.role} · {item.company}
                </h3>
                <p className="text-sm text-neutral-500">{item.period}</p>
              </div>
              <ul className="list-disc space-y-1 pl-5 text-neutral-700">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {item.stack && (
                <p className="text-sm text-neutral-500">{item.stack.join(" · ")}</p>
              )}
            </article>
          ))}
        </section>

        {/* Skills */}
        <section id="skills" aria-labelledby="skills-title" className="flex flex-col gap-4">
          <h2 id="skills-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Skills
          </h2>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-[180px_1fr]">
            {skills.map((category) => (
              <div key={category.id} className="contents">
                <dt className="font-semibold">{category.label}</dt>
                <dd className="text-neutral-700">
                  {category.skills.map((skill) => skill.name).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Projects */}
        <section id="projects" aria-labelledby="projects-title" className="flex flex-col gap-6">
          <h2 id="projects-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Projects
          </h2>
          {projects.map((project) => (
            <article key={project.slug} className="flex flex-col gap-1">
              <h3 className="font-semibold">
                {project.href ? (
                  <a href={project.href} className="underline underline-offset-4">
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}{" "}
                <span className="text-sm font-normal text-neutral-500">· {project.category}</span>
              </h3>
              {(project.context || project.period) && (
                <p className="text-sm text-neutral-500">
                  {[project.context, project.period].filter(Boolean).join(" · ")}
                </p>
              )}
              <p className="text-neutral-700">{project.description}</p>
              {project.highlights && (
                <ul className="list-disc space-y-1 pl-5 text-neutral-700">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
              <p className="text-sm text-neutral-500">{project.stack.join(" · ")}</p>
            </article>
          ))}
          <a
            href={portfolio.allProjectsHref}
            className="text-sm font-medium underline underline-offset-4"
          >
            View all projects on GitHub
          </a>
        </section>

        {/* Education, leadership, certifications */}
        <section id="education" aria-labelledby="education-title" className="flex flex-col gap-4">
          <h2 id="education-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Education & leadership
          </h2>
          {education.map((item) => (
            <div key={item.school}>
              <h3 className="font-semibold">
                {item.school} · {item.major}
              </h3>
              <p className="text-sm text-neutral-500">
                {[item.period, item.location, item.note].filter(Boolean).join(" · ")}
              </p>
            </div>
          ))}
          {leadership.map((item) => (
            <div key={item.role}>
              <h3 className="font-semibold">
                {item.role} · {item.organization}
              </h3>
              <p className="text-sm text-neutral-500">{item.period}</p>
              <p className="text-neutral-700">{item.highlights.join(" ")}</p>
            </div>
          ))}
          <div>
            <h3 className="font-semibold">Certifications</h3>
            <p className="text-neutral-700">{certifications.join(", ")}</p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="flex flex-col gap-4">
          <h2 id="contact-title" className="border-b border-neutral-200 pb-2 text-xl font-bold">
            Contact
          </h2>
          <ul className="flex flex-col gap-2">
            {socials.map((social) => (
              <li key={social.id}>
                <span className="inline-block w-24 font-semibold">{social.label}</span>
                <a href={social.href} className="underline underline-offset-4">
                  {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mx-auto max-w-3xl px-6 pb-12 text-sm text-neutral-500">
        &copy; {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
};

export default SimplePage;
