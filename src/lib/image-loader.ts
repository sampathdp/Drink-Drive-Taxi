"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Points next/image at the WebP variants written by scripts/postbuild.mjs.
 * Development serves the original file, and remote images are left alone.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (process.env.NODE_ENV !== "production" || !src.startsWith("/images/")) return src;
  return `/_img/${src.slice("/images/".length).replace(/\.\w+$/, "")}-${width}.webp`;
}
