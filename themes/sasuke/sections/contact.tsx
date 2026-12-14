import Image from "next/image";
import type { Portfolio, Profile, SocialLink } from "@/content/types";
import SocialIcon from "./social-icon";

type ContactProps = {
  profile: Profile;
  socials: SocialLink[];
  cv: Portfolio["cv"];
};

/**
 * Section baru (versi dasar). Akan dipoles di tahap tema Sasuke.
 */
const Contact = ({ profile, socials, cv }: ContactProps) => {
  return (
    <section
      id="contact"
      aria-labelledby="sasuke-contact-title"
      className="text-white py-24 px-6 sm:px-28 w-full bg-[#05050d] flex flex-col items-center text-center"
    >
      <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-bold">
        <Image src="/assets/Sharinggan-Image.png" alt="" width={28} height={28} />
        CONTACT
      </p>
      <h2 id="sasuke-contact-title" className="mt-4 text-[32px] font-medium">
        Let&apos;s build <span className="text-[#a058e0]">something.</span>
      </h2>
      <p className="mt-3 max-w-lg text-[#908ea1]">{profile.availability}.</p>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-4">
        {socials.map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              target={social.id === "email" ? undefined : "_blank"}
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border-2 border-[#351d4f] bg-[#05040c] px-4 py-3 text-sm text-[#b48fd5] hover:bg-[#0c0a1b]"
            >
              <SocialIcon id={social.id} fill="#875bcc" size={20} />
              {social.handle}
            </a>
          </li>
        ))}
      </ul>

      <a
        href={cv.href}
        download={cv.fileName}
        className="mt-8 flex items-center gap-2 rounded-lg border-2 border-[#351d4f] bg-[#05040c] px-4 py-2 text-sm text-[#b48fd5] hover:bg-[#0c0a1b]"
      >
        Download CV
        <Image src="/assets/Fire-Chakra.png" alt="" width={28} height={28} />
      </a>
    </section>
  );
};

export default Contact;
