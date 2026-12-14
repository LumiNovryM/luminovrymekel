"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { SkillCategory } from "@/content/types";

const CARD_WIDTH = 250;
const CARD_GAP = 24;
const VISIBLE_CARDS = 4;
const SPEED = 40;
const CONTAINER_WIDTH = VISIBLE_CARDS * CARD_WIDTH + (VISIBLE_CARDS - 1) * CARD_GAP;

const SkillRow = ({
  category,
  reverse,
  still,
}: {
  category: SkillCategory;
  reverse: boolean;
  still: boolean;
}) => {
  const looped = still ? category.skills : [...category.skills, ...category.skills];
  const singleSetWidth = category.skills.length * (CARD_WIDTH + CARD_GAP);
  const duration = singleSetWidth / SPEED;

  return (
    <div className="py-5">
      <p className="mb-3 px-1 text-[13px] font-semibold text-[#c9a8ff]">{category.label}</p>
      <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10 bg-linear-to-r from-[#060219] to-transparent" />
      <div className="rounded-md pointer-events-none absolute right-0 top-0 h-full w-16 z-10 bg-linear-to-l from-[#060219] to-transparent" />

      <motion.div
        className={still ? "flex overflow-x-auto pb-2" : "flex"}
        style={{ gap: CARD_GAP, width: still ? "100%" : "max-content" }}
        animate={
          still
            ? undefined
            : { x: reverse ? [-singleSetWidth, 0] : [0, -singleSetWidth] }
        }
        transition={{
          x: { duration, ease: "linear", repeat: Infinity, repeatType: "loop" },
        }}
      >
        {looped.map((skill, i) => (
          <div
            key={`${skill.name}-${i}`}
            aria-hidden={i >= category.skills.length ? true : undefined}
            className="flex flex-col items-start gap-2 shrink-0 rounded-2xl p-5 bg-[#060219]/40 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40"
            style={{ width: CARD_WIDTH, height: 180 }}
          >
            {skill.icon ? (
              <Image
                className="drop-shadow-[0_0_15px_rgba(94,45,172)] mb-1"
                src={skill.icon}
                alt=""
                width={30}
                height={30}
              />
            ) : (
              <span
                aria-hidden
                className="mb-1 flex h-[30px] w-[30px] items-center justify-center rounded-md bg-[#351d4f] text-sm font-bold text-[#b48fd5]"
              >
                {skill.name.charAt(0)}
              </span>
            )}
            <h5 className="mb-1 text-[14px] font-semibold text-[#a058e0]">{skill.name}</h5>
            <p className="text-[12px] text-white">{skill.description}</p>
          </div>
        ))}
      </motion.div>
      </div>
    </div>
  );
};

/**
 * Slider skill tak berujung. Kalau pengunjung pakai prefers-reduced-motion,
 * baris berhenti dan bisa digeser manual.
 */
const SkillSlider = ({ categories }: { categories: SkillCategory[] }) => {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div
      className="overflow-hidden flex flex-col"
      style={{ width: "100%", maxWidth: CONTAINER_WIDTH + 40 }}
    >
      {categories.map((category, index) => (
        <SkillRow
          key={category.id}
          category={category}
          reverse={index % 2 === 1}
          still={reduceMotion}
        />
      ))}
    </div>
  );
};

export default SkillSlider;
