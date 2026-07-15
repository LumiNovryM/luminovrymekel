"use client";

import bg from "../../public/assets/Project-BG.png";
import Image from "next/image";
import ProjectCard from "@/components/ui/ProjectCard";

// Project Data Card
const projects = [
  {
    image: "/assets/Monster-Backup.png",
    category: "Fullstack",
    title: "Monster Backup Platform - Monster Data Asia Product",
    description:
      "Backup automation platform with scheduling, monitoring, and cloud storage integration.",
    stack: [
      "HTML5",
      "CSS3",
      "Nuxt.js",
      "Vue.js",
      "Pinia",
      "Axios",
      "Java SpringBoot",
      "JPA/Hibernate",
      "PostgreSQL",
      "Redis",
      "Amazon S3",
      "Docker",
      "Nginx",
    ],
  },
  {
    image: "/assets/Lacima.png",
    category: "Backend",
    title: "LACIMA Modernization Telkomsel Project at PT Klik Digital Sinergi",
    description:
      "Geolocation data processing service for Telkomsel migration from stored procedure to API.",
    stack: [
      "Java SpringBoot",
      "JPA/Hibernate",
      "Oracle Database",
      "Stored Procedure",
      "Docker",
      "Nginx",
    ],
  },
  {
    image: "/assets/E-Commerce.png",
    category: "Fullstack",
    title: "E-Commerce Dashboard",
    description:
      "Admin dashboard for managing products, orders, and customers.",
    stack: [
      "Nuxt.js",
      "Tailwind CSS",
      "Spring Boot",
      "PostgreSQL",
      "Github Actions",
      "Docker",
      "Nginx",
      "Vercel",
    ],
  },
];

const Projects = () => {
  return (
    <div
      id="projects"
      className="text-white py-16 px-28 w-full h-screen relative flex  flex-col"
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
            {" "}
            <Image
              src="/assets/Sharinggan-Image.png"
              alt="Sharingan Icon"
              width={28}
              height={28}
              priority
            />
            Projects
          </p>
          <p className="text-white text-[32px] flex items-center gap-2 font-medium">
            Some of my <span className="text-[#a058e0]">works.</span>
          </p>
        </div>
        <div
          onClick={() => window.open("https://github.com/LumiNovryM?tab=repositories", "_blank")}
          className="flex items-center gap-2.5 cursor-pointer hover:scale-105 transition-transform duration-300 ease-in-out"
        >
          <p className="text-[#a058e0] font-medium text-[14px]">
            View All Projects
          </p>
          <Image
            src="/assets/Fire-Chakra.png"
            alt="Sharingan Icon"
            width={28}
            height={28}
            priority
          />
        </div>
      </div>

      {/* Card Items */}
      <section className="bg-none py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;