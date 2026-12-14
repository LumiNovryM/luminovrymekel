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
      className="text-white py-16 px-28 w-full relative flex flex-col"
      style={{
        backgroundImage: `url(${bg.src})`,
        width: "100%",
        height: "fit-content",
        backgroundSize: "cover",
      }}
    >
      {/* Projects Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-4">
          <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-bold">
            <Image src="/assets/Sharinggan-Image.png" alt="" width={28} height={28} />
            Projects
          </p>
          <p className="text-white text-[32px] flex items-center gap-2 font-medium">
            Some of my <span className="text-[#a058e0]">works.</span>
          </p>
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
