import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Saytdagi versiya qaysi commitdan build qilingan (Vercel build paytida VERCEL_GIT_COMMIT_SHA beradi, lokalda bo'sh).
    // Admin paneldagi Deploy tugmasi undan keyingi commitlarni "saytga hali chiqmagan" deb ko'rsatadi
    BUILD_COMMIT: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
  },
};

export default nextConfig;
