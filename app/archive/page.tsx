import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { archivedProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Archive",
  description: "Earlier software projects by Vincent, including SwapArc and BulkBlast.",
  pathname: "/archive",
});

export default function ArchivePage() {
  return (
    <main id="main" tabIndex={-1} className="container archive-page">
      <header className="page-intro">
        <Link className="text-link back-link" href="/work"><ArrowLeft size={16} aria-hidden="true" />Selected work</Link>
        <h1>Project archive<span className="accent">.</span></h1>
        <p>Earlier builds from experiments in stablecoin swaps and mobile distribution.</p>
      </header>
      <ul className="archive-list">
        {archivedProjects.map((project) => (
          <li key={project.slug}>
            <div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
            <a className="text-link" href={project.links.repository}>Source code<ArrowUpRight size={16} aria-hidden="true" /></a>
          </li>
        ))}
      </ul>
    </main>
  );
}
