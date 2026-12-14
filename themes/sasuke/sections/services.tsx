import Image from "next/image";
import type { Freelance, Service } from "@/content/types";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";

/**
 * Jasa freelance. Daftar baris (bukan kartu) supaya cepat dipindai klien:
 * judul di kiri, penjelasan + tools di kanan.
 */
const Services = ({
  services,
  availability,
  freelance,
}: {
  services: Service[];
  availability: string;
  freelance: Freelance;
}) => {
  const t = useCopy(COPY);
  return (
    <section
      id="services"
      aria-labelledby="sasuke-services-title"
      className="relative w-full bg-[#05050d] px-6 py-24 text-white sm:px-16 lg:px-28"
    >
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-[16px] font-bold text-[#a058e0]">
              <Image
                src="/assets/Sharinggan-Image.png"
                alt=""
                width={28}
                height={28}
              />
              {t.servicesKicker}
            </p>
            <h2
              id="sasuke-services-title"
              className="mt-4 text-[28px] font-medium sm:text-[32px]"
            >
              {t.servicesTitle[0]}
              <span className="text-[#a058e0]">{t.servicesTitle[1]}</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="flex min-h-12 items-center gap-2 rounded-lg border-2 border-[#a058e0] bg-[#1a0d2e] px-4 text-sm text-white hover:bg-[#25123f]"
          >
            {availability}
            <span aria-hidden>→</span>
          </a>
        </header>

        <ul className="mt-12 border-t border-[#351d4f]">
          {services.map((service) => (
            <li
              key={service.id}
              className="grid gap-3 border-b border-[#351d4f] py-8 transition-colors hover:bg-white/[0.02] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12"
            >
              <h3 className="text-xl font-semibold sm:text-2xl">
                {service.title}
              </h3>
              <div>
                <p className="text-[16px] leading-relaxed text-[#c4c1d4]">
                  {service.description}
                </p>
                <p className="mt-3 text-[13px] text-[#c9a8ff]">
                  {service.tools.join("  ·  ")}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Detail freelance: cara kerja + job yang sudah selesai */}
        <div id="freelance" className="mt-24 scroll-mt-24">
          <p className="text-[16px] font-bold text-[#a058e0]">FREELANCE</p>
          <p className="mt-4 max-w-3xl text-[20px] leading-relaxed text-[#e4e0f0] sm:text-[22px]">
            {freelance.intro}
          </p>
          <p className="mt-3 text-[14px] text-[#9d97b3]">
            {freelance.languages}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {freelance.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-[14px] text-[#9d97b3]">{stat.label}</dt>
                <dd className="text-[44px] font-semibold leading-none text-[#a058e0] sm:text-[52px]">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {freelance.process.map((step, index) => (
              <li key={step.title} className="border-t-2 border-[#a058e0] pt-4">
                <p className="text-[13px] text-[#c9a8ff]">0{index + 1}</p>
                <p className="mt-1 text-lg font-semibold">{step.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#c4c1d4]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          <h3 className="mt-16 text-[20px] font-medium sm:text-[24px]">
            {t.recentJobs}{" "}
            <span className="text-[15px] text-[#9d97b3]">
              {t.clientsPrivate}
            </span>
          </h3>
          <ul className="mt-6 border-t border-[#351d4f]">
            {freelance.jobs.map((job) => (
              <li
                key={job.code}
                className="grid gap-2 border-b border-[#351d4f] py-6 md:grid-cols-[72px_minmax(0,1.4fr)_minmax(0,1fr)] md:gap-8"
              >
                <span className="text-[14px] text-[#c9a8ff]">{job.code}</span>
                <div>
                  <p className="text-lg font-semibold">{job.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#c4c1d4]">
                    {job.summary}
                  </p>
                </div>
                <div className="text-[14px]">
                  <p className="text-[#c9a8ff]">{job.field}</p>
                  <p className="mt-1 text-[#c4c1d4]">{job.deliverables}</p>
                  <p className="mt-1 text-[13px] text-[#9d97b3]">
                    {job.tools.join("  ·  ")}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
