import type { MetadataRoute } from "next";
import { siteUrl, mainLinks, policies } from "@/content/site";
import { categories, propertyUrl } from "@/content/properties";
import { services, serviceUrl } from "@/content/services";
import { articles, articleUrl } from "@/content/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...mainLinks.map((link) => link.href),
    "/contact/",
    ...categories.map((item) => propertyUrl(item.slug)),
    ...services.map((item) => serviceUrl(item.slug)),
    ...articles.map((item) => articleUrl(item.slug)),
    ...policies.map((link) => link.href),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
