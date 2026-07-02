"use client";

import bg from "../../public/assets/Skills-BG.png";
import Image from "next/image";
import AutoSliderCards from "../ui/Autoslidercards";
export function Skills() {
  return (
    <div
      id="skills"
      className="text-white py-24 px-64 w-full h-screen relative flex items-center justify-evenly flex-col -top-20"
      style={{
        backgroundImage: `url(${bg.src})`,
        width: "100%",
        height: "100vh",
        backgroundSize: "cover",
      }}
    >
      {/* Heading */}
      <div className="flex flex-col items-center justify-center">
        <p className="text-[#a058e0] text-[16px] my-4 flex items-center gap-2 font-bold">
          {" "}
          <Image
            className="transition-transform duration-500 ease-in-out hover:rotate-360"
            src="/assets/Sharinggan-Image.png"
            alt="Sharingan Icon"
            width={28}
            height={28}
            priority
          />
          SKILLS
        </p>
        <p className="text-[#a058e0] text-[16px] my-4 flex items-center gap-2 font-thin">
          I LIVE FOR REVENGE
        </p>
      </div>

      {/* Auto Slider Cards */}
      <AutoSliderCards />
    </div>
  );
}
