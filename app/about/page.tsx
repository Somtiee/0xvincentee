import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Capabilities } from "@/components/capabilities";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: "About Vincent, a full-stack developer and AI product builder with a background in computer engineering.",
  pathname: "/about",
});

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className="container about-page">
      <header className="page-intro">
        <p className="eyebrow">{site.role}</p>
        <h1>I&apos;m Vincent<span className="accent">.</span></h1>
        <p>I build software that helps people work through complex tasks with more confidence.</p>
      </header>
      <section className="about-story" aria-labelledby="story-title">
        <h2 id="story-title">How I approach a build</h2>
        <div>
          <p>My background is in computer engineering and software development. I like starting with a concrete task and working out what information, decisions, and feedback the interface needs to give the person doing it.</p>
          <p>In <Link href="/work/cineink">CineInk</Link>, that means keeping a writer&apos;s work editable through each production step. In <Link href="/work/chainready">ChainReady</Link>, it means making a deployment report easy to trace and verify. In <Link href="/work/reeklaim">ReeKlaim</Link>, it means giving the finder a clear next step while protecting the owner&apos;s private details.</p>
          <div className="actions">
            <Link className="text-link" href="/work">Explore my work<ArrowRight size={16} aria-hidden="true" /></Link>
            <a className="text-link" href={site.emailHref}>Email me<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <Capabilities />
    </main>
  );
}
