import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="container missing-page">
      <p className="eyebrow">404</p>
      <h1>Page not found<span className="accent">.</span></h1>
      <p>You can return to the homepage or explore the portfolio.</p>
      <div className="actions">
        <Link className="button button-primary" href="/"><ArrowLeft size={17} aria-hidden="true" />Back home</Link>
        <Link className="button button-outline" href="/work">Explore work<ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </main>
  );
}
