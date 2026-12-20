"use client";

import type { ImageLoaderProps } from "next/image";
import { sizes, widths } from "./image-widths.json";

// Every srcset candidate is an ordinary file in the exported site.
export default function staticImage({ src, width }: ImageLoaderProps) {
  const original = sizes[src as keyof typeof sizes];
  if (!original) return src;
  const candidate = widths.find((size) => size >= width);
  if (candidate && candidate < original) {
    return "/small" + src.replace(".webp", `.${candidate}.webp`);
  }
  // Cap larger requests at the actual resolution. All such requests share a URL.
  return `${src}?w=${original}`;
}
