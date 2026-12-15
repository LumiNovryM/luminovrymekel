"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Portfolio } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import art from "@/public/assets/multiverse/portal.webp";
import { COPY } from "./copy";
import { Label } from "./parts";

const EASE = [0.16, 1, 0.3, 1] as const;

const Hero = ({ data }: { data: Portfolio }) => {
  const t = useCopy(COPY);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [first, ...rest] = data.profile.name.split(" ");

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#07040f]"
    >
      {/* Art: masuk dari gelap, lalu bergerak pelan saat discroll */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: artY }}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.4, ease: EASE }}
      >
        <Image
          src={art}
          alt={t.heroArt}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[62%_45%]"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,4,15,0.55) 0%, rgba(7,4,15,0) 22%, rgba(7,4,15,0) 45%, rgba(7,4,15,0.85) 78%, #07040f 100%)",
        }}
      />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="mx-auto mt-auto flex w-full max-w-[1320px] flex-col items-center px-5 pb-[6vh] text-center sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <Label className="text-[#d9f7ff]">
            {"// "}
            {data.profile.role}
          </Label>
        </motion.div>

        <h1 className="mt-5 font-[family-name:var(--mv-display)] mv-split text-[clamp(58px,8.4vw,132px)] font-extralight leading-[0.92] tracking-[-0.045em] text-[#f4f4fb]">
          {[first, rest.join(" ")].map((line, index) => (
            <span
              key={line}
              className="block overflow-hidden pb-[0.04em] md:inline-block md:[&:first-child]:mr-[0.2em]"
            >
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1.2,
                  delay: 0.5 + index * 0.12,
                  ease: EASE,
                }}
              >
                {line}
                {/* Spasi untuk teks yang dibaca Google & screen reader ("Lumi Novri", bukan "LumiNovri") */}
                {index === 0 && <span className="sr-only"> </span>}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
          className="flex flex-col items-center"
        >
          <p className="mt-6 max-w-[34ch] font-[family-name:var(--mv-sans)] text-[17px] font-medium leading-relaxed text-[#ece6fa] sm:text-[19px]">
            {data.profile.tagline}
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <a
              href="#contact"
              className="rounded-[3px] px-6 py-3 font-[family-name:var(--mv-sans)] text-[16px] font-semibold transition-[background-color,box-shadow] bg-[#ff2bd6] text-[#07040f] shadow-[4px_4px_0_#1ee8ff] hover:bg-[#ff5ce0] hover:shadow-[6px_6px_0_#1ee8ff]"
            >
              {t.startProject}
            </a>
            <a
              href={data.cv.href}
              download={data.cv.fileName}
              className="font-[family-name:var(--mv-sans)] text-[15px] text-[#ece6fa] underline-offset-4 hover:underline"
            >
              {t.downloadCv} ↓
            </a>
          </div>
        </motion.div>
      </motion.div>

      <div className="mx-auto w-full max-w-[1320px] px-5 pb-6 sm:px-8">
        <Label>
          {t.heroFoot}{" "}
          <span className="hidden sm:inline">· {data.profile.location}</span>
        </Label>
      </div>
    </section>
  );
};

export default Hero;
