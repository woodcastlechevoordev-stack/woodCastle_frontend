import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Resize on Cloudinary/Unsplash, not on Vercel (its quota returns 402s).
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Few widths on purpose: each one is a billed Cloudinary transformation.
    imageSizes: [96, 256, 400],
    deviceSizes: [640, 1080, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

export default nextConfig;
