"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Transisi gagak: kawanan gagak terbang menyapu layar.
 * - Diputar sekali saat tema dibuka (bersama tirai CSS .sasuke-veil)
 * - Diputar lagi tiap ada event "sasuke:crows" (mis. saat klik menu)
 */

export const CROW_EVENT = "sasuke:crows";

export function summonCrows() {
  window.dispatchEvent(new Event(CROW_EVENT));
}

type Crow = {
  id: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  size: number;
  duration: number;
  delay: number;
};

type Flock = { id: number; crows: Crow[] };

const WING = "M0 6 C8 -2 16 -3 24 4 C26 2 28 2 30 4 C38 -3 46 -2 54 6 C45 4 38 6 32 10 C29 13 25 13 22 10 C16 6 9 4 0 6 Z";

function makeFlock(id: number, count: number): Flock {
  return {
    id,
    crows: Array.from({ length: count }, (_, index) => {
      const lane = Math.random();
      return {
        id: `${id}-${index}`,
        fromX: -15 - Math.random() * 25,
        fromY: 55 + lane * 60,
        toX: 110 + Math.random() * 20,
        toY: -25 + lane * 50,
        size: 22 + Math.random() * 46,
        duration: 0.9 + Math.random() * 0.7,
        delay: Math.random() * 0.35,
      };
    }),
  };
}

const CrowTransition = () => {
  const reduceMotion = useReducedMotion();
  const [flocks, setFlocks] = useState<Flock[]>([]);

  const spawn = useCallback(
    (count: number) => {
      if (reduceMotion) return;
      const flock = makeFlock(Date.now(), count);
      setFlocks((prev) => [...prev, flock]);
      window.setTimeout(() => {
        setFlocks((prev) => prev.filter((item) => item.id !== flock.id));
      }, 2200);
    },
    [reduceMotion],
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => spawn(26));
    const onSummon = () => spawn(12);
    window.addEventListener(CROW_EVENT, onSummon);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(CROW_EVENT, onSummon);
    };
  }, [spawn]);

  return (
    <>
      <div aria-hidden className="sasuke-veil pointer-events-none fixed inset-0 z-[60] bg-[#05050d]" />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[61] overflow-hidden">
        {flocks.flatMap((flock) =>
          flock.crows.map((crow) => (
            <motion.svg
              key={crow.id}
              viewBox="0 0 54 14"
              width={crow.size}
              height={crow.size * 0.26}
              className="absolute left-0 top-0"
              initial={{ x: `${crow.fromX}vw`, y: `${crow.fromY}vh`, rotate: -18 }}
              animate={{ x: `${crow.toX}vw`, y: `${crow.toY}vh`, rotate: -24 }}
              transition={{ duration: crow.duration, delay: crow.delay, ease: [0.4, 0, 0.6, 1] }}
            >
              <path d={WING} fill="#05030a" className="crow-flap" />
            </motion.svg>
          )),
        )}
      </div>
    </>
  );
};

export default CrowTransition;
