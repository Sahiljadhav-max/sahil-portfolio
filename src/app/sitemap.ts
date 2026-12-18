import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return [
    { url: siteUrl },
    ...caseStudies.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
    })),
  ];
}
