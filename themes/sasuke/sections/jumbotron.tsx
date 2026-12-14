"use client";

import Image from "next/image";
import bg from "@/public/assets/Jumbotron-BG.png";
import type { Profile, SocialLink } from "@/content/types";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";
import SharinganButton from "./sharingan-button";
import SocialIcon from "./social-icon";

type JumbotronProps = {
  profile: Profile;
  socials: SocialLink[];
  allProjectsHref: string;
};

const Jumbotron = ({ profile, socials, allProjectsHref }: JumbotronProps) => {
  const t = useCopy(COPY);
  const externalLinks = socials.filter((social) => social.id !== "email");

  return (
    <div
      id="home"
      className="relative flex min-h-dvh w-full flex-col justify-center overflow-hidden px-6 pb-16 pt-32 text-white sm:px-16 lg:px-52"
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "72% center",
      }}
    >
      {/* gelapkan sisi kiri di layar kecil supaya teks terbaca di atas karakter */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05050d] via-[#05050d]/70 to-transparent lg:via-transparent"
      />
      <div className="relative">
        <Image
          className="-ml-2 h-auto w-[230px] sm:w-[290px]"
          src="/assets/Jumbotron-Name.png"
          alt={profile.name}
          width={698}
          height={357}
          priority
        />
        <h1 className="my-2 max-w-xl text-lg tracking-[0.12em] text-[#a058e0] sm:text-xl">
          <span className="sr-only">{profile.name}, </span>
          {profile.role}
        </h1>
        <p className="mt-1 text-[15px] text-[#c9a8ff]/80">
          {profile.secondaryRole}
        </p>
        <p className="mt-4 max-w-md text-[1rem] text-[#aeacb9]">
          {profile.tagline}
        </p>
        {/* Sharinggan Button */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <SharinganButton href={allProjectsHref} label={t.viewWork} />
          <a
            href="#contact"
            className="mt-6 text-sm text-[#c9a8ff] underline decoration-[#351d4f] decoration-2 underline-offset-8 hover:text-white hover:decoration-[#a058e0]"
          >
            {t.hireMe}
          </a>
        </div>
        {/* List Icon */}
        <NavigationMenu className="mt-6">
          <NavigationMenuList className="flex items-center justify-between gap-4">
            <NavigationMenuItem className="flex items-center justify-center gap-8">
              {externalLinks.map((social) => (
                <Button
                  key={social.id}
                  onClick={() => window.open(social.href, "_blank")}
                  size="icon"
                  aria-label={social.label}
                  className="bg-transparent cursor-pointer"
                >
                  <SocialIcon id={social.id} />
                </Button>
              ))}

              {/* Email dialog */}
              <Dialog>
                <DialogTrigger
                  aria-label="Email"
                  className="cursor-pointer hover:bg-primary/80 rounded-lg"
                >
                  <SocialIcon id="email" />
                </DialogTrigger>
                <DialogContent className="sm:max-w-md bg-[#060219]/50 backdrop-blur-[9.1px] border border-[#060219]/40 shadow-[0_0_128px_29px_rgba(94,45,172,0.30)]">
                  <DialogHeader>
                    <DialogTitle className="text-[#a058e0] font-inter">
                      {t.sendEmail}
                    </DialogTitle>
                    <DialogDescription className="text-white font-inter">
                      {t.sendEmailBody}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex items-center gap-2">
                    <div className="grid flex-1 gap-2">
                      <Label htmlFor="email-address" className="sr-only">
                        {t.emailAddress}
                      </Label>
                      <Input
                        className="text-[#a058e0] font-inter font-medium"
                        id="email-address"
                        defaultValue={profile.email}
                        readOnly
                      />
                    </div>
                  </div>
                  <DialogFooter className="sm:justify-start bg-[#060219]/70 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[9.1px] border border-[#060219]/40">
                    <DialogClose className="font-inter font-medium cursor-pointer group max-w-48 px-4 py-2 border-2 hover:bg-[#0c0a1b] bg-[#05040c] border-[#351d4f] text-[#b48fd5] flex items-center justify-center gap-2 rounded-lg">
                      {t.close}
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <Image
        className="absolute left-4 top-70 hidden lg:block"
        src="/assets/Katakana-Left.png"
        alt=""
        width={80}
        height={80}
        priority
      />
      <Image
        className="absolute right-5 top-28 hidden lg:block"
        src="/assets/Katakana-Right.png"
        alt=""
        width={60}
        height={60}
        priority
      />
    </div>
  );
};

export default Jumbotron;
