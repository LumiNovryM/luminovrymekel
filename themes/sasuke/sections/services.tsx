import Image from "next/image";
import type { Service } from "@/content/types";

/**
 * Jasa freelance. Daftar baris (bukan kartu) supaya cepat dipindai klien:
 * judul di kiri, penjelasan + tools di kanan.
 */
const Services = ({ services, availability }: { services: Service[]; availability: string }) => {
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
              <Image src="/assets/Sharinggan-Image.png" alt="" width={28} height={28} />
              SERVICES
            </p>
            <h2 id="sasuke-services-title" className="mt-4 text-[28px] font-medium sm:text-[32px]">
              What I can build <span className="text-[#a058e0]">for you.</span>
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
              <h3 className="text-xl font-semibold sm:text-2xl">{service.title}</h3>
              <div>
                <p className="text-[16px] leading-relaxed text-[#c4c1d4]">{service.description}</p>
                <p className="mt-3 text-[13px] text-[#c9a8ff]">{service.tools.join("  ·  ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
