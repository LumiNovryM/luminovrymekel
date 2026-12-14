import Image from "next/image";
import Sharingan from "@/components/art/sharingan";
import type { Experience as ExperienceItem, Portfolio } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";

/**
 * Experience: garis waktu vertikal. Tiap titik adalah Sharingan
 * dengan jumlah tomoe bertambah seiring waktu (paling baru = 3 tomoe).
 */
type ExperienceProps = {
  experience: ExperienceItem[];
  education: Portfolio["education"];
  certifications: string[];
};

const Experience = ({
  experience,
  education,
  certifications,
}: ExperienceProps) => {
  const t = useCopy(COPY);
  const total = experience.length;

  return (
    <section
      id="experience"
      aria-labelledby="sasuke-experience-title"
      className="relative w-full overflow-hidden bg-[#07051a] px-6 py-24 text-white sm:px-16 lg:px-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-2 text-[16px] font-bold text-[#a058e0]">
            <Image
              src="/assets/Sharinggan-Image.png"
              alt=""
              width={28}
              height={28}
            />
            {t.experienceKicker}
          </p>
          <h2
            id="sasuke-experience-title"
            className="mt-4 text-[28px] font-medium sm:text-[32px]"
          >
            {t.experienceTitle[0]}
            <span className="text-[#a058e0]">{t.experienceTitle[1]}</span>
          </h2>
          <p className="mt-4 max-w-sm text-[15px] text-[#908ea1]">
            {t.experienceBody}
          </p>
        </header>

        <ol className="relative border-l border-[#351d4f]">
          {experience.map((item, index) => {
            const tomoe = Math.max(1, Math.min(3, 3 - index)) as 1 | 2 | 3;
            return (
              <li
                key={`${item.company}-${item.period}`}
                className="relative pb-14 pl-10 last:pb-0"
              >
                <Sharingan
                  spin={index === 0 ? "slow" : "none"}
                  tomoe={total > 1 ? tomoe : 3}
                  className="absolute -left-[15px] top-0 h-[30px] w-[30px]"
                />
                <p className="text-[13px] text-[#908ea1]">
                  {item.period}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <h3 className="mt-1 text-xl font-semibold">{item.role}</h3>
                <p className="text-[15px] text-[#c9a8ff]">{item.company}</p>
                <ul className="mt-4 space-y-2 text-[15px] text-[#c4c1d4]">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="relative pl-5">
                      <span
                        aria-hidden
                        className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rotate-45 bg-[#a058e0]"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
                {item.stack && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Pendidikan & sertifikasi */}
      <div className="mx-auto mt-20 grid max-w-6xl gap-8 border-t border-[#351d4f] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12">
        <div>
          <h3 className="text-[13px] font-semibold text-[#c9a8ff]">
            {t.education}
          </h3>
          {education.map((item) => (
            <p key={item.school} className="mt-2 text-[15px]">
              {item.school}, {item.major}
              <span className="block text-[13px] text-[#908ea1]">
                {[item.period, item.note].filter(Boolean).join(" · ")}
              </span>
            </p>
          ))}
        </div>
        <div>
          <h3 className="text-[13px] font-semibold text-[#c9a8ff]">
            {t.certifications}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {certifications.map((cert) => (
              <li
                key={cert}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
              >
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
