import Image from "next/image";

export type ProjectCardProps = {
  /** Path/URL ke screenshot project (taruh di /public, mis: "/projects/monster-backup.png") */
  image: string;
  /** Label kategori kecil di atas title, mis: "Fullstack", "Backend" */
  category: string;
  title: string;
  description: string;
  /** List tech stack, mis: ["Nuxt.js", "Spring Boot", "PostgreSQL"] */
  stack: string[];
  /** Optional link ke detail/demo project */
  href?: string;
};

const categoryStyles: Record<string, string> = {
  fullstack: "bg-violet-500/15 text-violet-300 ring-1 ring-inset ring-violet-500/30",
  backend: "bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/30",
  frontend: "bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30",
};

function getCategoryStyle(category: string) {
  return (
    categoryStyles[category.toLowerCase()] ??
    "bg-slate-500/15 text-slate-300 ring-1 ring-inset ring-slate-500/30"
  );
}

const ProjectCard = ({
  image,
  category,
  title,
  description,
  stack,
  href,
}: ProjectCardProps) => {
  const CardWrapper = href ? "a" : "div";

  return (
    <CardWrapper
      {...(href ? { href } : {})}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#060219]/40 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40 p-3 transition-colors hover:border-white/20"
    >
      {/* Preview image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white/5">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 380px, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-4">
        <span
          className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide ${getCategoryStyle(
            category
          )}`}
        >
          {category}
        </span>

        <h3 className="text-lg font-semibold text-white">{title}</h3>

        <p className="text-sm leading-relaxed text-slate-400">{description}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </CardWrapper>
  );
}

export default ProjectCard;