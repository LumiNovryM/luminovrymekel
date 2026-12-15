import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 85 dipakai untuk preview tema (screenshot) supaya teks kecil di dalamnya tetap tajam
    qualities: [75, 85],
  },
  experimental: {
    // Situs punya dua root layout (en & id), jadi 404 butuh app/global-not-found.tsx
    globalNotFound: true,
  },
};

export default nextConfig;
