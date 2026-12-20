import type { Metadata } from "next";
import { brandName } from "./site";

export function pageMeta(title: string, path: string, description: string, article = false): Metadata {
  const slug = path.slice(1, -1).replaceAll("/", "-") || "home";
  const preview = {
    url: `/share/${slug}.jpg`,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: `${brandName} · ${title} · Illustration`,
  };
  return {
    title: path === "/" ? { absolute: `${brandName} | ${title}` } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      title: `${title} | ${brandName}`,
      description,
      siteName: brandName,
      locale: "en_IN",
      url: path,
      images: [preview],
    },
  };
}

export type SlugPage = { params: Promise<{ slug: string }> };
