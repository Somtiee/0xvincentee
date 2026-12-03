import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";

export function ContactSection() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <h2 id="contact-title">Have something <em>in mind?</em></h2>
          <p>Let&apos;s build something meaningful.</p>
        </div>
        <a className="email-link" href={site.emailHref}>
          <span>
            <span className="eyebrow">Email Vincent</span>
            <span className="email-address">{site.email}</span>
          </span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="wordmark" href="/" aria-label="Vincent home">Vincent<span>.</span></Link>
        <nav aria-label="Social links">
          <a href={site.github}>GitHub</a>
          <a href={site.x}>X</a>
          <a href={site.emailHref}>Email</a>
        </nav>
        <small>© {new Date().getUTCFullYear()} Vincent</small>
      </div>
    </footer>
  );
}
