import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "pub-25492979635a4a798583b56c05d4f4c5.r2.dev",
      },
      {
        protocol: "https",
        hostname: "cf.shopee.co.th",
      },
      {
        protocol: "https",
        hostname: "down-th.img.susercontent.com",
      },
      {
        protocol: "https",
        hostname: "lzd-img-global.slatic.net",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);

