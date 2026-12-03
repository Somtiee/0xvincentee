import type { PublishedProject } from "@/lib/projects";
import { site } from "@/lib/site";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const personData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": site.url + "/#person",
  name: site.name,
  url: site.url,
  sameAs: [site.github, site.x],
};

export function creativeWorkData(project: PublishedProject) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": site.url + "/work/" + project.slug + "#project",
    name: project.title,
    description: project.description,
    url: site.url + "/work/" + project.slug,
    image: site.url + project.images.find((image) => image.role === "cover")?.src,
    creator: { "@id": site.url + "/#person" },
    sameAs: [project.links.repository, project.links.demo].filter(Boolean),
    keywords: project.technologies.join(", "),
  };
}
