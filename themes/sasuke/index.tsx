"use client";

import type { ThemeProps } from "@/themes/types";
import CrowTransition from "./effects/crow-transition";
import NavigationBar from "./sections/navigation-bar";
import Jumbotron from "./sections/jumbotron";
import AboutMe from "./sections/about-me";
import Services from "./sections/services";
import FreelanceWork from "./sections/freelance-work";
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
    <div className="relative flex flex-1 flex-col bg-[#05050d] font-inter font-medium text-white">
      <CrowTransition />
      <NavigationBar />
      {/* -mt-20: navbar sticky menimpa hero */}
      <main className="-mt-20 flex w-full flex-1 flex-col">
        <Jumbotron profile={data.profile} socials={data.socials} allProjectsHref={data.allProjectsHref} />
        <AboutMe profile={data.profile} cv={data.cv} />
        <Services services={data.services} availability={data.profile.availability} freelance={data.freelance} />
        <FreelanceWork jobs={data.freelance.jobs} />
        <Experience experience={data.experience} education={data.education} certifications={data.certifications} />
        <Skills categories={data.skills} />
        <Projects projects={data.projects} allProjectsHref={data.allProjectsHref} />
        <Contact profile={data.profile} socials={data.socials} cv={data.cv} />
        <Footer name={data.profile.name} />
      </main>
    </div>
  );
};

export default SasukeTheme;
