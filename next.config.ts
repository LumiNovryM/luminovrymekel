import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 85 dipakai untuk preview tema (screenshot) supaya teks kecil di dalamnya tetap tajam
    qualities: [75, 85],
  },
};

export default nextConfig;
