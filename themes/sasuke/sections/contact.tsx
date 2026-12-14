import Image from "next/image";
import Sharingan from "@/components/art/sharingan";
import type { Portfolio, Profile, SocialLink } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";
import SocialIcon from "./social-icon";

type ContactProps = {
  profile: Profile;
  socials: SocialLink[];
  cv: Portfolio["cv"];
};

const Contact = ({ profile, socials, cv }: ContactProps) => {
  const t = useCopy(COPY);
  return (
    <section
      id="contact"
      aria-labelledby="sasuke-contact-title"
      className="relative w-full overflow-hidden bg-[#05050d] px-6 py-24 text-white sm:px-16 lg:px-28"
    >
      {/* Sharingan besar sebagai latar, setengah terpotong di kanan */}
      <Sharingan
        spin="slow"
        className="pointer-events-none absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-[0.14] sm:-right-24"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <header className="max-w-2xl">
          <p className="flex items-center gap-2 text-[16px] font-bold text-[#a058e0]">
            <Image
              src="/assets/Sharinggan-Image.png"
              alt=""
              width={28}
              height={28}
            />
            {t.contactKicker}
          </p>
          <h2
            id="sasuke-contact-title"
            className="mt-4 text-[32px] font-medium leading-tight sm:text-[44px]"
          >
            {t.contactTitle}
          </h2>
          <p className="mt-4 text-[16px] text-[#908ea1]">
            {t.contactBody(profile.availability, profile.location)}
          </p>
        </header>

        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent(t.mailSubject)}`}
          className="w-fit break-all text-[22px] font-semibold text-[#c9a8ff] underline decoration-[#351d4f] decoration-2 underline-offset-8 hover:decoration-[#a058e0] sm:text-[32px]"
        >
          {profile.email}
        </a>

        <div className="flex flex-wrap items-center gap-3">
          {socials
            .filter((social) => social.id !== "email")
            .map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 items-center gap-3 rounded-lg border-2 border-[#351d4f] bg-[#05040c] px-4 text-sm text-[#b48fd5] hover:border-[#a058e0] hover:bg-[#0c0a1b]"
              >
                <SocialIcon id={social.id} fill="#875bcc" size={20} />
                {social.label}
              </a>
            ))}
          <a
            href={cv.href}
            download={cv.fileName}
            className="flex min-h-12 items-center gap-2 rounded-lg border-2 border-[#a058e0] bg-[#1a0d2e] px-4 text-sm text-white hover:bg-[#25123f]"
          >
            {t.downloadCv}
            <Image
              src="/assets/Fire-Chakra.png"
              alt=""
              width={28}
              height={28}
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
