import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { Capabilities } from "@/components/capabilities";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects, selectedProjects } from "@/lib/projects";
import { pageMetadata, site } from "@/lib/site";

const homeMetadata = pageMetadata({
  title: site.name,
  description: site.description,
  pathname: "/",
});

export const metadata = {
  ...homeMetadata,
  title: { absolute: "Vincent — " + site.role },
};

export default function Home() {
  const [leadProject, ...featured] = featuredProjects;

  return (
    <main id="main" tabIndex={-1}>
      <section className="container hero" aria-labelledby="hero-title">
        <p className="eyebrow hero-role">{site.role}</p>
        <h1 id="hero-title">I build software <em>for real-world problems.</em></h1>
        <div className="hero-bottom">
          <p>I&apos;m Vincent. My work includes an AI story studio, tools for software releases, and a lost-property app.</p>
          <div className="actions hero-actions">
            <Link className="button button-primary" href="#work">Explore my work<ArrowDownRight size={17} aria-hidden="true" /></Link>
            <a className="button button-outline" href={site.emailHref}>Get in touch<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <div className="container">
        <section id="work" className="home-work" aria-labelledby="work-title">
          <div className="section-heading with-action">
            <h2 id="work-title">Selected work</h2>
            <Link className="text-link" href="/work">View all work<ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          {leadProject && <ProjectCard project={leadProject} layout="lead" priority />}
          <div className="project-pair">
            {featured.map((project) => <ProjectCard key={project.slug} project={project} layout="pair" />)}
          </div>
        </section>

        <section className="more-work" aria-labelledby="more-title">
          <div className="section-heading">
            <h2 id="more-title">More selected work</h2>
          </div>
          <div className="project-grid">
            {selectedProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>

        <section id="about" className="home-about" aria-labelledby="about-title">
          <p className="eyebrow">About</p>
          <div>
            <h2 id="about-title">I like building tools people can understand.</h2>
            <p>My background is in computer engineering and software development. I&apos;m drawn to products where the interface has a real job to do, whether it gives a writer control over a story or helps an engineer trace a release decision.</p>
            <Link className="text-link" href="/about">More about me<ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </section>

        <Capabilities />
      </div>
    </main>
  );
}
