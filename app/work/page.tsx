import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects, selectedProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/project-card";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Work",
  description: "Case studies in AI creative tools, developer infrastructure, full-stack applications, and Web3 engineering.",
  pathname: "/work",
});

export default function WorkPage() {
  return (
    <main id="main" tabIndex={-1} className="container">
      <header className="page-intro">
        <h1>Selected work<span className="accent">.</span></h1>
        <p>Explore the interfaces, engineering decisions, and working demos behind six projects.</p>
      </header>
      <section aria-label="Featured case studies" className="index-featured">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} layout="lead" priority={index === 0} />
        ))}
      </section>
      <section className="more-work" aria-labelledby="more-title">
        <div className="section-heading">
          <h2 id="more-title">More selected work</h2>
        </div>
        <div className="project-grid">
          {selectedProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>
      <div className="work-archive-link">
        <Link className="text-link" href="/archive">Browse the project archive<ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </main>
  );
}
