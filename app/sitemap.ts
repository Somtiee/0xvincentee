import type { MetadataRoute } from "next";
import { publishedProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/work",
    "/about",
    "/archive",
    ...publishedProjects.map(({ slug }) => "/work/" + slug),
  ].map((pathname) => ({ url: new URL(pathname, site.url).href }));
}
