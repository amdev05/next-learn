import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [new URL("https://www.apple.com/assets-www/en_WW/**")],
    localPatterns: [
      {
        pathname: "/public/images/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
