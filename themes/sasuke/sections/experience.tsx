import Image from "next/image";
import type { Experience as ExperienceItem } from "@/content/types";

/**
 * Section baru (versi dasar). Akan dipoles di tahap tema Sasuke.
 */
const Experience = ({ experience }: { experience: ExperienceItem[] }) => {
  return (
    <section
      id="experience"
      aria-labelledby="sasuke-experience-title"
      className="text-white py-24 px-6 sm:px-28 w-full bg-[#05050d] flex flex-col items-center"
    >
      <p className="text-[#a058e0] text-[16px] flex items-center gap-2 font-bold">
        <Image src="/assets/Sharinggan-Image.png" alt="" width={28} height={28} />
        EXPERIENCE
      </p>
      <h2 id="sasuke-experience-title" className="mt-4 text-[32px] font-medium">
        The path <span className="text-[#a058e0]">so far.</span>
      </h2>

      <ol className="mt-12 w-full max-w-3xl border-l-2 border-[#351d4f]">
        {experience.map((item) => (
          <li key={`${item.company}-${item.period}`} className="relative pl-8 pb-10 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-[#a058e0] bg-[#05050d]"
            />
            <p className="text-[12px] uppercase tracking-widest text-[#908ea1]">{item.period}</p>
            <h3 className="mt-1 text-lg font-semibold">
              {item.role} <span className="text-[#a058e0]">· {item.company}</span>
            </h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#aeacb9]">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            {item.stack && (
              <div className="mt-3 flex flex-wrap gap-2">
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
        ))}
      </ol>
    </section>
  );
};

export default Experience;
