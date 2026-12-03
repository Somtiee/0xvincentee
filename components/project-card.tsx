import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectStatusLabels, type PublishedProject } from "@/lib/projects";

type ProjectCardProps = {
  project: PublishedProject;
  layout?: "lead" | "pair" | "grid";
  priority?: boolean;
};

export function ProjectLinks({ project }: { project: PublishedProject }) {
  return (
    <ul className="project-links" aria-label={project.title + " links"}>
      {project.links.demo && (
        <li><a href={project.links.demo}>Live demo<ArrowUpRight size={14} aria-hidden="true" /></a></li>
      )}
      <li><a href={project.links.repository}>GitHub<ArrowUpRight size={14} aria-hidden="true" /></a></li>
    </ul>
  );
}

export function ProjectCard({ project, layout = "grid", priority = false }: ProjectCardProps) {
  const cover = project.images.find((image) => image.role === "cover");
  const sizes = {
    lead: "(max-width: 760px) 92vw, (max-width: 1380px) 86vw, 1160px",
    pair: "(max-width: 680px) 92vw, (max-width: 1380px) 44vw, 572px",
    grid: "(max-width: 680px) 92vw, (max-width: 980px) 44vw, 385px",
  };

  return (
    <article className={"project-card project-card--" + layout}>
      <div className="project-card-visual">
        {cover && (
          <div className={"project-media project-media--" + project.slug}>
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes={sizes[layout]}
              priority={priority}
            />
          </div>
        )}
        <div className="project-card-copy">
          <div>
            <p className="project-kicker">{project.category}<span aria-hidden="true"> / </span>{projectStatusLabels[project.status]}</p>
            <h3>
              <Link href={"/work/" + project.slug} className="project-card-link" prefetch={false}>
                {project.title}<span className="visually-hidden"> case study</span>
              </Link>
            </h3>
            <p className="project-summary">{project.tagline}</p>
          </div>
          <span className="case-arrow" aria-hidden="true"><ArrowUpRight size={layout === "grid" ? 17 : 21} /></span>
        </div>
      </div>
      <div className="project-card-details">
        {layout !== "grid" && <p>{project.description}</p>}
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
