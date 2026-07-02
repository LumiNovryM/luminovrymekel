"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";

// FrontendCards
const FrontendCards = [
  {
    id: 1,
    title: "React.js",
    desc: "Build interactive and reusable user interfaces.",
    imagePath: "react",
  },
  {
    id: 2,
    title: "Next.js",
    desc: "Primary framework for building production web apps.",
    imagePath: "next",
  },
  {
    id: 3,
    title: "Vue.js",
    desc: "Create modern and reactive web applications.",
    imagePath: "vue",
  },
  {
    id: 4,
    title: "TypeScript",
    desc: "Write scalable and type-safe JavaScript.",
    imagePath: "typescript",
  },
  {
    id: 5,
    title: "JavaScript",
    desc: "Power dynamic and interactive web experiences.",
    imagePath: "js",
  },
  {
    id: 6,
    title: "Tailwind CSS",
    desc: "Rapidly build responsive user interfaces.",
    imagePath: "tailwindcss",
  },
  {
    id: 7,
    title: "HTML5",
    desc: "Structure semantic and accessible web content.",
    imagePath: "html",
  },
  {
    id: 8,
    title: "CSS3",
    desc: "Style responsive and modern web layouts.",
    imagePath: "css",
  },
  {
    id: 9,
    title: "Framer Motion",
    desc: "Creating smooth, immersive UI animations.",
    imagePath: "motion",
  },
  {
    id: 10,
    title: "Blazor Web UI",
    desc: "Build interactive apps using C# and .NET.",
    imagePath: "blazor",
  },
];

// BackendCards
const BackendCards = [
  {
    id: 1,
    title: "Node.js",
    desc: "Develop scalable server-side applications.",
    imagePath: "",
  },
  {
    id: 2,
    title: "Express.js",
    desc: "Build lightweight and fast REST APIs.",
    imagePath: "",
  },
  {
    id: 3,
    title: "Python",
    desc: "Building AI, automation, and intelligent systems.",
    imagePath: "",
  },
  {
    id: 4,
    title: "FastAPI",
    desc: "Serving AI models through high-performance APIs.",
    imagePath: "",
  },
  {
    id: 5,
    title: "ASP.NET Core",
    desc: "Develop enterprise-grade backend applications.",
    imagePath: "",
  },
  {
    id: 6,
    title: "REST API",
    desc: "Connect applications through standardized endpoints.",
    imagePath: "",
  },
  {
    id: 7,
    title: "MySQL",
    desc: "Manage structured relational databases efficiently.",
    imagePath: "",
  },
  {
    id: 8,
    title: "PostgreSQL",
    desc: "Handle advanced relational database workloads.",
    imagePath: "",
  },
  {
    id: 9,
    title: "MongoDB",
    desc: "Store flexible NoSQL document-based data.",
    imagePath: "",
  },
  {
    id: 10,
    title: "Firebase",
    desc: "Integrate authentication, database, and hosting.",
    imagePath: "",
  },
  {
    id: 12,
    title: "Laravel",
    desc: "Develop robust backend systems with PHP.",
    imagePath: "",
  },
];

// InfraCards
const InfraCards = [
  {
    id: 1,
    title: "Docker",
    desc: "Containerizing applications for reliable deployments.",
    imagePath: "",
  },
  {
    id: 2,
    title: "Git",
    desc: "Track source code changes efficiently.",
    imagePath: "",
  },
  {
    id: 3,
    title: "GitHub",
    desc: "Collaborate and manage software projects.",
    imagePath: "",
  },
  {
    id: 4,
    title: "GitHub Actions",
    desc: "Automate build, testing, and deployment workflows.",
    imagePath: "",
  },
  {
    id: 5,
    title: "Linux",
    desc: "Manage servers and development environments.",
    imagePath: "",
  },
  {
    id: 6,
    title: "Nginx",
    desc: "Serve applications with high-performance routing.",
    imagePath: "",
  },
  {
    id: 7,
    title: "Vercel",
    desc: "Deploy frontend applications with ease.",
    imagePath: "",
  },
  {
    id: 8,
    title: "Cloudflare",
    desc: "Improve security, DNS, and application performance.",
    imagePath: "",
  },
  {
    id: 9,
    title: "Azure",
    desc: "Deploy and manage cloud-based infrastructure.",
    imagePath: "",
  },
  {
    id: 10,
    title: "Postman",
    desc: "Test and document API endpoints efficiently.",
    imagePath: "",
  },
];

// AICards
const AICards = [
  {
    id: 1,
    title: "OpenAI API",
    desc: "Integrate powerful GPT models into applications.",
    imagePath: "",
  },
  {
    id: 2,
    title: "Gemini API",
    desc: "Build AI features with Google's multimodal models.",
    imagePath: "",
  },
  {
    id: 3,
    title: "LangChain",
    desc: "Orchestrate LLM workflows and AI agents.",
    imagePath: "",
  },
  {
    id: 4,
    title: "RAG",
    desc: "Enhance AI responses with external knowledge.",
    imagePath: "",
  },
  {
    id: 5,
    title: "Prompt Engineering",
    desc: "Design prompts for reliable AI outputs.",
    imagePath: "",
  },
  {
    id: 6,
    title: "Vector Database",
    desc: "Store and retrieve semantic embeddings efficiently.",
    imagePath: "",
  },
  {
    id: 7,
    title: "Embeddings",
    desc: "Convert text into semantic vector representations.",
    imagePath: "",
  },
  {
    id: 8,
    title: "MCP",
    desc: "Connect AI models with external tools securely.",
    imagePath: "",
  },
];

const CARD_WIDTH = 250;
const CARD_GAP = 24;
const VISIBLE_CARDS = 4;
const SPEED = 40;

export default function AutoSliderCards() {
  const [containerWidth] = useState(
    VISIBLE_CARDS * CARD_WIDTH + (VISIBLE_CARDS - 1) * CARD_GAP,
  );

  // Duplikat card supaya loop-nya mulus (seamless)
  const loopedCards = [...FrontendCards, ...FrontendCards];
  const singleSetWidth = FrontendCards.length * (CARD_WIDTH + CARD_GAP);
  const duration = singleSetWidth / SPEED;

  return (
    <div
      className="overflow-hidden flex flex-col"
      style={{ width: "100%", maxWidth: containerWidth + 40 }}
    >
      {/* Frontend Cards */}
      <div className="relative overflow-hidden py-6">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10 bg-linear-to-r from-[#060219] to-transparent dark:from-neutral-950" />
        <div className="rounded-md pointer-events-none absolute right-0 top-0 h-full w-16 z-10 bg-linear-to-l from-[#060219] to-transparent dark:from-neutral-950" />

        <motion.div
          className="flex"
          style={{ gap: CARD_GAP, width: "max-content" }}
          animate={{ x: [0, -singleSetWidth] }}
          transition={{
            x: {
              duration: duration,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            },
          }}
        >
          {loopedCards.map((card, i) => (
            <div
              key={`${card.id}-${i}`}
              className="flex flex-col items-start gap-2 shrink-0 rounded-2xl p-5 bg-[#060219]/40 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40"
              style={{ width: CARD_WIDTH, height: 150 }}
            >
              <Image
                className="drop-shadow-[0_0_20px_rgba(94,45,172)] mb-1"
                src={`/assets/skills-logo/frontend/${card.imagePath}.png`}
                alt={`${card.title} Logo`}
                width={30}
                height={30}
                priority
              />
              <h5 className="mb-1 text-[14px] font-semibold text-[#a058e0]">
                {card.title}
              </h5>
              <p className="text-[12px] text-white">{card.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Backend Cards */}
      <div className="relative overflow-hidden py-6">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10 bg-linear-to-r from-[#060219] to-transparent dark:from-neutral-950" />
        <div className="rounded-md pointer-events-none absolute right-0 top-0 h-full w-16 z-10 bg-linear-to-l from-[#060219] to-transparent dark:from-neutral-950" />

        <motion.div
          className="flex"
          style={{ gap: CARD_GAP, width: "max-content" }}
          animate={{ x: [-singleSetWidth, 0] }}
          transition={{
            x: {
              duration: duration,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            },
          }}
        >
          {loopedCards.map((card, i) => (
            <div
              key={`${card.id}-${i}`}
              className="flex flex-col items-start gap-2 shrink-0 rounded-2xl p-5 bg-[#060219]/40 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40"
              style={{ width: CARD_WIDTH, height: 150 }}
            >
              <Image
                className="drop-shadow-[0_0_20px_rgba(94,45,172)] mb-1"
                src={`/assets/skills-logo/frontend/${card.imagePath}.png`}
                alt={`${card.title} Logo`}
                width={30}
                height={30}
                priority
              />
              <h5 className="mb-1 text-[14px] font-semibold text-[#a058e0]">
                {card.title}
              </h5>
              <p className="text-[12px] text-white">{card.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Infra Cards */}
      <div className="relative overflow-hidden py-6">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10 bg-linear-to-r from-[#060219] to-transparent dark:from-neutral-950" />
        <div className="rounded-md pointer-events-none absolute right-0 top-0 h-full w-16 z-10 bg-linear-to-l from-[#060219] to-transparent dark:from-neutral-950" />

        <motion.div
          className="flex"
          style={{ gap: CARD_GAP, width: "max-content" }}
          animate={{ x: [0, -singleSetWidth] }}
          transition={{
            x: {
              duration: duration,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            },
          }}
        >
          {loopedCards.map((card, i) => (
            <div
              key={`${card.id}-${i}`}
              className="flex flex-col items-start gap-2 shrink-0 rounded-2xl p-5 bg-[#060219]/40 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40"
              style={{ width: CARD_WIDTH, height: 150 }}
            >
              <Image
                className="drop-shadow-[0_0_20px_rgba(94,45,172)] mb-1"
                src={`/assets/skills-logo/frontend/${card.imagePath}.png`}
                alt={`${card.title} Logo`}
                width={30}
                height={30}
                priority
              />
              <h5 className="mb-1 text-[14px] font-semibold text-[#a058e0]">
                {card.title}
              </h5>
              <p className="text-[12px] text-white">{card.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* AI Cards */}
    </div>
  );
}
