import type { MetadataRoute } from "next";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PORTFOLIO_DATA.brand.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
