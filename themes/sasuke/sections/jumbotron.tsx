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
import SharinganButton from "./sharingan-button";
import SocialIcon from "./social-icon";

type JumbotronProps = {
  profile: Profile;
  socials: SocialLink[];
  allProjectsHref: string;
};

const Jumbotron = ({ profile, socials, allProjectsHref }: JumbotronProps) => {
  const externalLinks = socials.filter((social) => social.id !== "email");

  return (
    <div
      id="home"
      className="text-white py-50 px-52 w-full h-screen relative"
      style={{
        backgroundImage: `url(${bg.src})`,
        width: "100%",
        height: "100vh",
        backgroundSize: "cover",
      }}
    >
      <Image
        className="mt-6"
        src="/assets/Jumbotron-Name.png"
        alt={profile.name}
        width={270}
        height={45}
        priority
      />
      <p className="text-[#a058e0] tracking-widest text-xl my-2 uppercase">
        {profile.role}
      </p>
      <p className="text-[1rem] mt-4 text-[#aeacb9] max-w-md">
        {profile.tagline}
      </p>
      {/* Sharinggan Button */}
      <SharinganButton href={allProjectsHref} />
      {/* List Icon */}
      <NavigationMenu className="mt-4">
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
              <DialogTrigger aria-label="Email" className="cursor-pointer hover:bg-primary/80 rounded-lg">
                <SocialIcon id="email" />
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-[#060219]/50 backdrop-blur-[9.1px] border border-[#060219]/40 shadow-[0_0_128px_29px_rgba(94,45,172,0.30)]">
                <DialogHeader>
                  <DialogTitle className="text-[#a058e0] font-inter">Send Email</DialogTitle>
                  <DialogDescription className="text-white font-inter">
                    Copy this email address to send me an email. I will reply as soon as possible.
                  </DialogDescription>
                </DialogHeader>
                <div className="flex items-center gap-2">
                  <div className="grid flex-1 gap-2">
                    <Label htmlFor="email-address" className="sr-only">
                      Email address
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
                    Close
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Image
        className="absolute left-10 top-70"
        src="/assets/Katakana-Left.png"
        alt=""
        width={80}
        height={80}
        priority
      />
      <Image
        className="absolute right-5 top-28"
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
