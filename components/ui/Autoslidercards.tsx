"use client";

import { motion } from "motion/react";
import { useState } from "react";

const cards = [
  { id: 1, title: "Card Satu", desc: "Deskripsi singkat untuk card pertama.", color: "#6366F1" },
  { id: 2, title: "Card Dua", desc: "Deskripsi singkat untuk card kedua.", color: "#EC4899" },
  { id: 3, title: "Card Tiga", desc: "Deskripsi singkat untuk card ketiga.", color: "#F59E0B" },
  { id: 4, title: "Card Empat", desc: "Deskripsi singkat untuk card keempat.", color: "#10B981" },
  { id: 5, title: "Card Lima", desc: "Deskripsi singkat untuk card kelima.", color: "#3B82F6" },
  { id: 6, title: "Card Enam", desc: "Deskripsi singkat untuk card keenam.", color: "#EF4444" },
  { id: 7, title: "Card Tujuh", desc: "Deskripsi singkat untuk card ketujuh.", color: "#8B5CF6" },
];

const CARD_WIDTH = 260; 
const CARD_GAP = 24; 
const VISIBLE_CARDS = 4; 
const SPEED = 40; 

export default function AutoSliderCards() {
  const [containerWidth] = useState(
    VISIBLE_CARDS * CARD_WIDTH + (VISIBLE_CARDS - 1) * CARD_GAP
  );

  // Duplikat card supaya loop-nya mulus (seamless)
  const loopedCards = [...cards, ...cards];
  const singleSetWidth = cards.length * (CARD_WIDTH + CARD_GAP);
  const duration = singleSetWidth / SPEED;

  return (
    <div
      className="mx-auto overflow-hidden"
      style={{ width: "100%", maxWidth: containerWidth + 40 }}
    >
      <div className="relative overflow-hidden py-6">
        {/* Fade gradient kiri-kanan biar transisinya halus */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10 bg-linear-to-r from-white to-transparent dark:from-neutral-950" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 z-10 bg-linear-to-l from-white to-transparent dark:from-neutral-950" />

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
              className="shrink-0 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
              style={{ width: CARD_WIDTH }}
            >
              <div
                className="mb-4 h-10 w-10 rounded-xl"
                style={{ backgroundColor: card.color }}
              />
              <h3 className="mb-1 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                {card.title}
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {card.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}