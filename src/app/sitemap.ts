import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/courses", "/about"].map((p) => ({ url: `${siteUrl}${p}` }));
}
