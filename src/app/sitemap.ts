import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://verloua.com";
  return [
    { url: base, lastModified: new Date(), priority: 1 },
    { url: `${base}/experience`, lastModified: new Date(), priority: 0.8 },
  ];
}
