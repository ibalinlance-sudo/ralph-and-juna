import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a test build go to a separate folder (NEXT_DIST_DIR=.next-verify) without touching a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // The dashboard's photo library lists these folders at runtime, so ship them with its server code.
  outputFileTracingIncludes: {
    "/dashboard": ["./public/images/portrait/*.webp", "./public/images/landscape/*.webp"],
    // the site also lists them, to point saved links to deleted photos at existing ones (lib/library.ts)
    "/": ["./public/images/portrait/*.webp", "./public/images/landscape/*.webp"],
    "/invites": ["./public/images/portrait/*.webp", "./public/images/landscape/*.webp"],
  },
  // next/image qualities in use (venue and love-story photos use 78)
  images: { qualities: [75, 78] },
};

export default nextConfig;
