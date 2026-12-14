import Image from "next/image";
import bg from "@/public/assets/Project-BG.png";
import type { Project } from "@/content/types";
import ProjectCard from "./project-card";

type ProjectsProps = {
  projects: Project[];
  allProjectsHref: string;
};

const Projects = ({ projects, allProjectsHref }: ProjectsProps) => {
  return (
    <div
      id="projects"
      className="relative flex w-full flex-col px-6 py-20 text-white sm:px-16 lg:px-28"
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Projects Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-4">
          <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-bold">
            <Image src="/assets/Sharinggan-Image.png" alt="" width={28} height={28} />
            Projects
          </p>
          <h2 className="text-white text-[28px] sm:text-[32px] font-medium">
            Some of my <span className="text-[#a058e0]">works.</span>
          </h2>
        </div>
        <a
          href={allProjectsHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
        >
          <span className="text-[#a058e0] font-medium text-[14px]">View All Projects</span>
          <Image src="/assets/Fire-Chakra.png" alt="" width={28} height={28} />
        </a>
      </div>

      {/* Card Items */}
      <section className="bg-none py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
