import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.codewars.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'img.shields.io',
        pathname: '/**'
      }
    ],
    // Enable SVG support
    dangerouslyAllowSVG: true,
  }
};

export default nextConfig;
