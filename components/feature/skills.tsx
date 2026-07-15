"use client";

import bg from "../../public/assets/Skills-BG.png";
import Image from "next/image";
import AutoSliderCards from "../ui/Autoslidercards";
const Skills = () => {
  return (
    <div
      id="skills"
      className="text-white py-24 px-28 w-full h-screen relative flex items-center flex-col"
      style={{
        backgroundImage: `url(${bg.src})`,
        width: "100%",
        height: "fit-content",
        backgroundSize: "cover",
      }}
    >
      {/* Heading */}
      <div className="flex flex-col items-center justify-center mb-12">
        <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-bold">
          {" "}
          <Image
            src="/assets/Sharinggan-Image.png"
            alt="Sharingan Icon"
            width={28}
            height={28}
            priority
          />
          SKILLS
        </p>
        <Image
            src="/assets/Skills-Japanese-Quote.png"
            alt="Sharingan Icon"
            width={500}
            height={500}
            priority
          />
        <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-thin">
          Skills Across Frontend, Backend, Infrastructure/DevOps, & AI
        </p>
      </div>
      {/* Auto Slider Cards */}
      <AutoSliderCards />
    </div>
  );
}

export default Skills;