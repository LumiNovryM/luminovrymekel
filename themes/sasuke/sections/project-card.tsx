import Image from "next/image";
import Sharingan from "@/components/art/sharingan";
import type { Project } from "@/content/types";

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

const ProjectCard = ({ project }: { project: Project }) => {
  const { image, category, title, description, stack, href, context, period } = project;
  const CardWrapper = href ? "a" : "div";

  return (
    <CardWrapper
      {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
      className="group flex flex-col overflow-hidden rounded-2xl bg-[#060219]/40 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40 p-3 transition-colors hover:border-white/20"
    >
      {/* Preview image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white/5">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          // Sampul untuk project tanpa screenshot
          <div className="absolute inset-0 flex items-end overflow-hidden bg-gradient-to-br from-[#1a0d2e] to-[#07051a] p-5">
            <Sharingan spin="none" className="absolute -right-10 -top-10 h-44 w-44 opacity-25" />
            <span className="relative text-[40px] font-semibold leading-none tracking-[-0.03em] text-[#c9a8ff]">
              {title}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-4">
        <span
          className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide ${getCategoryStyle(
            category,
          )}`}
        >
          {category}
        </span>

        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          {(context || period) && (
            <p className="mt-1 text-[13px] text-[#908ea1]">
              {[context, period].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>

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
};

export default ProjectCard;
