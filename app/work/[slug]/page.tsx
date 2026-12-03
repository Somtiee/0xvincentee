import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { publishedProjects, projectStatusLabels, type ProjectImage } from "@/lib/projects";
import { pageMetadata } from "@/lib/site";
import { StructuredData, creativeWorkData } from "@/components/structured-data";

type CasePageProps = { params: Promise<{ slug: string }> };

const evidenceLabels = {
  repository: "Source repository",
  deployment: "Live interface",
  submission: "Hackathon submission",
  "technical-documentation": "Project notes",
} as const;

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  const project = publishedProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: CasePageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  return pageMetadata({
    title: project.title,
    description: project.description,
    pathname: "/work/" + slug,
    image: project.images.find((image) => image.role === "cover")?.src,
  });
}

function CaseFigure({
  image,
  sizes,
  className,
  priority,
}: {
  image: ProjectImage;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={className}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

const fullSize = "(max-width: 760px) 92vw, (max-width: 1380px) 90vw, 1200px";

export default async function CaseStudyPage({ params }: CasePageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  const { caseStudy } = project;
  const lead = project.images.find((image) => image.role === "landing")
    ?? project.images.find((image) => image.role === "cover");
  const features = project.images.filter((image) => image.role === "feature");
  const mobile = project.images.find((image) => image.role === "mobile");
  const videoFrame = project.images.find((image) => image.role === "video-frame");
  const nextProject = publishedProjects[publishedProjects.indexOf(project) + 1];

  return (
    <main id="main" tabIndex={-1} className="container case-page">
      <StructuredData data={creativeWorkData(project)} />
      <article>
        <header className="case-intro">
          <Link className="text-link back-link" href="/work"><ArrowLeft size={16} aria-hidden="true" />All work</Link>
          <p className="eyebrow">{project.category} <span aria-hidden="true">/</span> {projectStatusLabels[project.status]}</p>
          <h1>{project.title}</h1>
          <p className="case-tagline">{project.tagline}.</p>
          <div className="actions">
            {project.links.demo && <a className="button button-primary" href={project.links.demo}>Open live demo<ArrowUpRight size={17} aria-hidden="true" /></a>}
            <a className="button button-outline" href={project.links.repository}>View on GitHub<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </header>

        {lead && (
          <CaseFigure
            image={lead}
            sizes={fullSize}
            className={"case-hero-media project-media--" + project.slug}
            priority
          />
        )}

        <section className="case-overview" aria-labelledby="overview-title">
          <div>
            <h2 id="overview-title">The problem</h2>
            <p>{caseStudy.context}</p>
            <h3>The design decision</h3>
            <p>{caseStudy.decision}</p>
          </div>
          <aside className="case-facts" aria-label="Technical details">
            <dl>
              <div><dt>Status</dt><dd>{projectStatusLabels[project.status]}</dd></div>
              <div><dt>Category</dt><dd>{project.category}</dd></div>
              <div><dt>Stack</dt><dd>{project.technologies.join(", ")}</dd></div>
            </dl>
          </aside>
        </section>

        {caseStudy.role && (
          <section className="case-contribution" aria-labelledby="role-title">
            <h2 id="role-title">My contribution</h2>
            <p>{caseStudy.role}</p>
          </section>
        )}

        {caseStudy.features && (
          <section className="case-feature-list" aria-labelledby="built-title">
            <div className="section-heading"><h2 id="built-title">What I built</h2></div>
            <dl>
              {caseStudy.features.map((feature) => (
                <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.description}</dd></div>
              ))}
            </dl>
          </section>
        )}

        {features.length > 0 && (
          <section className="case-features" aria-labelledby="features-title">
            <div className="section-heading">
              <h2 id="features-title">Inside the product</h2>
            </div>
            <div className="case-figures">
              {features.map((feature) => (
                <CaseFigure
                  key={feature.src}
                  image={feature}
                  sizes={fullSize}
                />
              ))}
            </div>
          </section>
        )}

        <section className="case-method" aria-labelledby="method-title">
          <div className="case-method-copy">
            <h2 id="method-title">How it works</h2>
            <p>{caseStudy.implementation}</p>
            {caseStudy.challenge && <><h3>The engineering challenge</h3><p>{caseStudy.challenge}</p></>}
            <h3>What the demo shows</h3>
            <p>{caseStudy.demoScope}</p>
            <ul className="evidence-list" aria-label="Project evidence">
              {project.evidence.map((evidence) => (
                <li key={evidence.url}>
                  <a href={evidence.url} className="text-link">
                    {evidenceLabels[evidence.kind]}<ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <p>{evidence.supports}</p>
                </li>
              ))}
            </ul>
          </div>
          {mobile && <CaseFigure image={mobile} sizes="(max-width: 760px) 58vw, 250px" className="case-mobile" />}
        </section>

        {caseStudy.architecture && (
          <figure className="architecture">
            <figcaption>Application architecture</figcaption>
            <ol>
              {caseStudy.architecture.map((step) => (
                <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>
              ))}
            </ol>
          </figure>
        )}

        {caseStudy.outcome && (
          <section className="case-outcome" aria-labelledby="outcome-title">
            <h2 id="outcome-title">Outcome & current scope</h2>
            <div><p>{caseStudy.outcome}</p>{caseStudy.event && <p className="event-note">{caseStudy.event}</p>}</div>
          </section>
        )}

        {videoFrame && (
          <section className="case-film" aria-labelledby="film-title">
            <div className="section-heading with-action">
              <h2 id="film-title">From the walkthrough</h2>
              {project.links.video ? (
                <a href={project.links.video} className="text-link">Watch the demo<ArrowUpRight size={16} aria-hidden="true" /></a>
              ) : <p className="project-kicker">Video unavailable</p>}
            </div>
            <CaseFigure image={videoFrame} sizes={fullSize} className="case-still" />
          </section>
        )}

        <div className="next-case">
          {nextProject ? (
            <Link href={"/work/" + nextProject.slug}>
              <span><span className="eyebrow">Next project</span><strong>{nextProject.title}</strong></span>
              <ArrowRight size={28} aria-hidden="true" />
            </Link>
          ) : (
            <Link href="/work">
              <strong>Back to all work</strong><ArrowRight size={28} aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}
