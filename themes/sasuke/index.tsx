"use client";

import type { ThemeProps } from "@/themes/types";
import NavigationBar from "./sections/navigation-bar";
import Jumbotron from "./sections/jumbotron";
import AboutMe from "./sections/about-me";
import Experience from "./sections/experience";
import Skills from "./sections/skills";
import Projects from "./sections/projects";
import Contact from "./sections/contact";
import Footer from "./sections/footer";

/**
 * Tema Sasuke. Semua isi datang dari props `data`,
 * folder ini hanya mengatur tampilan, animasi, dan interaksi.
 */
const SasukeTheme = ({ data }: ThemeProps) => {
  return (
    // -mt-20: navbar sticky menimpa jumbotron (sebelumnya ada di <body>)
    <div className="-mt-20 flex flex-col flex-1 items-center justify-center bg-[#05050d] font-inter font-medium relative">
      <NavigationBar />
      <main className="flex flex-1 flex-col items-center justify-between w-full h-full bg-[#bfbfdf] sm:items-start">
        <Jumbotron profile={data.profile} socials={data.socials} allProjectsHref={data.allProjectsHref} />
        <AboutMe profile={data.profile} cv={data.cv} />
        <Experience experience={data.experience} />
        <Skills categories={data.skills} />
        <Projects projects={data.projects} allProjectsHref={data.allProjectsHref} />
        <Contact profile={data.profile} socials={data.socials} cv={data.cv} />
        <Footer name={data.profile.name} />
      </main>
    </div>
  );
};

export default SasukeTheme;
