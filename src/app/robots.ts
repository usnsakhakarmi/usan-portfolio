import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Required by `output: "export"` so the file is generated at build time.
export const dynamic = "force-static";

/** Written to out/robots.txt at build time. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
