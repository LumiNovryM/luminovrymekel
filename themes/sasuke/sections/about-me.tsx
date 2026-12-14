import Image from "next/image";
import bg from "@/public/assets/Aboutme-BG.png";
import type { Portfolio, Profile } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";

type AboutMeProps = {
  profile: Profile;
  cv: Portfolio["cv"];
};

const DETAIL_ICONS = {
  name: {
    viewBox: "0 0 24 24",
    d: "M8 7a4 4 0 1 1 8 0a4 4 0 0 1-8 0m0 6a5 5 0 0 0-5 5a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3a5 5 0 0 0-5-5z",
  },
  email: {
    viewBox: "0 0 26 26",
    d: "M13.14 11.949a.25.25 0 0 1-.302 0L6.183 6.83c-.358-.275-.155-.83.303-.83h13.028c.459 0 .661.555.303.83zM22 9.491v9.527c0 .54-.473.982-1.05.982H5.05C4.473 20 4 19.558 4 19.018V9.49c0-.413.515-.638.85-.383l7.982 5.971a.3.3 0 0 0 .336 0l7.981-5.971c.336-.255.851-.03.851.383",
  },
  location: {
    viewBox: "0 0 512 512",
    d: "M256 32C167.67 32 96 96.51 96 176c0 128 160 304 160 304s160-176 160-304c0-79.49-71.67-144-160-144m0 224a64 64 0 1 1 64-64a64.07 64.07 0 0 1-64 64",
  },
  availability: {
    viewBox: "0 0 24 24",
    d: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m4 11h-4a1 1 0 0 1-1-1V8a1 1 0 0 1 2 0v3h3a1 1 0 0 1 0 2",
  },
} as const;

const Detail = ({
  icon,
  label,
  value,
  bordered,
}: {
  icon: keyof typeof DETAIL_ICONS;
  label: string;
  value: string;
  bordered?: boolean;
}) => (
  <div
    className={`flex items-center gap-[0.8rem] ${
      bordered ? "border-b-2 border-b-[#0d0d17] pb-2" : "pt-2"
    }`}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={DETAIL_ICONS[icon].viewBox}
      width="24"
      height="24"
      fill="#875bcc"
      aria-hidden
    >
      <path d={DETAIL_ICONS[icon].d} />
    </svg>
    <div className="name min-w-0 font-medium break-words">
      <span className="text-[#a058e0]">{label}</span>
      <br />
      <span>{value}</span>
    </div>
  </div>
);

const AboutMe = ({ profile, cv }: AboutMeProps) => {
  const t = useCopy(COPY);
  return (
    <div
      id="about"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center gap-10 px-6 py-24 text-white sm:px-16 lg:flex-row lg:gap-20 lg:px-32 xl:px-64"
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-[280px] shrink-0 sm:max-w-[360px] lg:max-w-[480px]">
        <Image
          className="h-auto w-full"
          src="/assets/Sasuke-Image.png"
          alt={profile.name}
          width={1000}
          height={1000}
          quality={90}
          sizes="(min-width: 1024px) 480px, 360px"
        />
      </div>
      <div className="w-full max-w-xl">
        <p className="text-[#a058e0] text-[16px] my-4 flex items-center gap-2 font-bold">
          <Image
            className="transition-transform duration-500 ease-in-out hover:rotate-360"
            src="/assets/Sharinggan-Image.png"
            alt=""
            width={28}
            height={28}
            priority
          />
          {t.aboutKicker}
        </p>
        <h2 className="text-2xl font-bold sm:text-3xl">
          {t.aboutTitle[0]}
          <span className="text-[#a058e0]">{t.aboutTitle[1]}</span>
        </h2>
        <p className="my-4 text-[#908ea1]">{profile.summary}</p>
        <div className="grid grid-cols-1 gap-4 text-[13px] sm:grid-cols-2 sm:gap-8">
          <div className="details-item-1">
            <Detail icon="name" label={t.name} value={profile.name} bordered />
            <Detail icon="email" label="Email" value={profile.email} />
          </div>
          <div className="details-item-2">
            <Detail
              icon="location"
              label={t.location}
              value={profile.location}
              bordered
            />
            <Detail
              icon="availability"
              label={t.status}
              value={profile.availability}
            />
          </div>
        </div>
        <a
          href={cv.href}
          download={cv.fileName}
          className="group mt-8 inline-flex min-h-12 w-fit px-4 py-1 rounded-lg border-2 hover:bg-[#0c0a1b] bg-[#05040c] border-[#351d4f] text-[#b48fd5] text-sm flex items-center justify-between gap-2 cursor-pointer"
        >
          {t.downloadCv}
          <Image
            src="/assets/Fire-Chakra.png"
            alt=""
            width={35}
            height={35}
            priority
          />
        </a>
      </div>
    </div>
  );
};

export default AboutMe;
