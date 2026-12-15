"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";
import { summonCrows } from "../effects/crow-transition";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const NAV_IDS = [
  "home",
  "about",
  "services",
  "portfolio",
  "experience",
  "skills",
  "projects",
  "contact",
] as const;

export default function NavigationBar() {
  const t = useCopy(COPY);
  const NAV_LINKS = NAV_IDS.map((id) => ({ href: `#${id}`, label: t.nav[id] }));
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleHover = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  };

  const SharinganIcon = (
    <>
      <button
        type="button"
        onClick={handleHover}
        aria-label={t.sharingan}
        className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a058e0]"
      >
        <Image
          className="transition-transform duration-500 ease-in-out hover:rotate-360"
          src="/assets/Sharinggan-Image.png"
          alt=""
          width={35}
          height={35}
          priority
        />
      </button>
      <audio
        ref={audioRef}
        src="/assets/sound/sharinggan-effect.mp3"
        preload="none"
      />
    </>
  );

  return (
    <NavigationMenu className="rounded-none top-0 right-0 left-0 z-50 text-white py-4 px-5 sm:px-8 lg:px-11 pb-5 bg-transparent border-b-2 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[2.2px] font-inter font-medium sticky max-w-none w-full">
      {/* Menu List */}
      <NavigationMenuList className="flex items-center justify-between gap-4 w-full">
        {/* Uchiha Clan & Katakana Name Icon */}
        <NavigationMenuItem className="flex items-center justify-center shrink-0">
          <Image
            src="/assets/Uchiha-Clan.png"
            alt="Uchiha Clan Logo"
            width={45}
            height={45}
            priority
            className="w-9 h-9 lg:w-11.25 lg:h-11.5"
          />
          <Image
            src="/assets/Katakana-Name.png"
            alt="Katakana Name"
            width={100}
            height={45}
            priority
            className="hidden sm:block w-20 h-9 lg:w-25 lg:h-11.5"
          />
        </NavigationMenuItem>

        {/* Desktop nav (lg and up) */}
        <NavigationMenuItem className="hidden lg:flex items-center justify-center gap-7 xl:gap-11">
          {NAV_LINKS.map((link) => (
            <NavigationMenuLink
              key={link.href}
              className="text-[13px] hover:text-[#c9a8ff]"
              render={
                <Link href={link.href} onClick={summonCrows}>
                  {link.label}
                </Link>
              }
            />
          ))}
          {SharinganIcon}
        </NavigationMenuItem>

        {/* Mobile / tablet toggle (below lg) */}
        <div className="flex lg:hidden items-center gap-4">
          {SharinganIcon}
          <button
            type="button"
            aria-label={isOpen ? t.closeMenu : t.openMenu}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-1 text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </NavigationMenuList>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden"
          >
            <div className="flex flex-col items-start gap-6 pt-6 px-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setIsOpen(false);
                    summonCrows();
                  }}
                  className="text-[15px]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </NavigationMenu>
  );
}
