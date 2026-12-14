import Image from "next/image";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "../copy";

const Footer = ({ name }: { name: string }) => {
  const t = useCopy(COPY);
  return (
    <div className="w-full h-20 bg-[#05050d] text-white flex items-center justify-between px-6">
      <p className="font-inter text-[#8c8cad] text-[12px]">
        &copy; {new Date().getFullYear()} {name}. {t.rights}
      </p>
      <Image src="/assets/footer-logo.png" alt="" width={40} height={40} />
    </div>
  );
};

export default Footer;
