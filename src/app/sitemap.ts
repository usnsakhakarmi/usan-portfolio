import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Required by `output: "export"` so the file is generated at build time.
export const dynamic = "force-static";

/** Written to out/sitemap.xml at build time. The site is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
  ];
}
