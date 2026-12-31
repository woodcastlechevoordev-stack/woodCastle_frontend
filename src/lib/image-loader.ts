"use client";

import { cloudinaryTransform } from "./images";

/**
 * Global `next/image` loader (see `images.loaderFile` in next.config.ts).
 *
 * Images are resized by the CDN that already hosts them instead of by Vercel's
 * optimizer, which answers 402 for every uncached image once the plan's
 * quota is used up.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  const cloudinary = cloudinaryTransform(src, `f_auto,q_auto,c_limit,w_${width}`);
  if (cloudinary) return cloudinary;

  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    return url.toString();
  }

  return src;
}
