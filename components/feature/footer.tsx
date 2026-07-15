"use client";

import Image from "next/image";

const Footer = () => {
  return (
    <div className="w-full h-20 bg-[#05050d] text-white flex items-center justify-between px-6">
      <p className="font-inter text-[#8c8cad] text-[12px]">
        &copy; 2026 Lumi Novri Meckel. All rights reserved.
      </p>
      <Image
        src="/assets/footer-logo.png"
        alt="Sharingan Icon"
        width={40}
        height={40}
        priority
      />
    </div>
  );
}

export default Footer;