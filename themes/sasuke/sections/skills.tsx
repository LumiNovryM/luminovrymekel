import Image from "next/image";
import bg from "@/public/assets/Skills-BG.png";
import type { SkillCategory } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";
import SkillSlider from "./skill-slider";

const Skills = ({ categories }: { categories: SkillCategory[] }) => {
  const t = useCopy(COPY);
  const subtitle = t.skillsAcross(categories.map((category) => category.label));

  return (
    <div
      id="skills"
      className="relative flex w-full flex-col items-center px-4 py-24 text-white sm:px-16 lg:px-28"
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Heading */}
      <div className="flex flex-col items-center justify-center mb-12">
        <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-bold">
          <Image
            src="/assets/Sharinggan-Image.png"
            alt=""
            width={28}
            height={28}
          />
          {t.skillsKicker}
        </p>
        <Image
          className="h-auto w-full max-w-[500px]"
          src="/assets/Skills-Japanese-Quote.png"
          alt=""
          width={500}
          height={500}
        />
        <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-thin text-center">
          {subtitle}
        </p>
      </div>
      {/* Auto Slider Cards */}
      <SkillSlider categories={categories} />
    </div>
  );
};

export default Skills;
