"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Chidori from "../effects/chidori";

/**
 * Tombol utama hero. Hover/fokus = chidori menyala, klik = suara Sharingan.
 * Pakai <a> biasa supaya tab baru tidak diblokir browser.
 */
const SharinganButton = ({ href, label }: { href: string; label: string }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [charged, setCharged] = useState(false);

  const playSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {
      // autoplay diblokir: abaikan
    });
  };

  return (
    <>
      <Chidori active={charged} className="mt-6">
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          onClick={playSound}
          onMouseEnter={() => setCharged(true)}
          onMouseLeave={() => setCharged(false)}
          onFocus={() => setCharged(true)}
          onBlur={() => setCharged(false)}
          className="group relative flex min-h-12 items-center justify-between gap-3 rounded-lg border-2 border-[#351d4f] bg-[#05040c] px-4 text-sm font-medium text-[#b48fd5] transition-colors hover:border-[#a058e0] hover:bg-[#0c0a1b] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a058e0]"
        >
          {label}
          <Image
            className="transition-transform duration-500 ease-in-out group-hover:rotate-360"
            src="/assets/Sharinggan-Image.png"
            alt=""
            width={35}
            height={35}
            priority
          />
        </a>
      </Chidori>

      <audio
        ref={audioRef}
        src="/assets/sound/sharinggan-effect.mp3"
        preload="none"
      />
    </>
  );
};

export default SharinganButton;
