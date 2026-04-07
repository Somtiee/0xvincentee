"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight, Code } from "lucide-react";

// Inline Brand Icons for older Lucide versions
const GitHubSVG = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

interface Project {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  liveLink: string;
  githubLink: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-primary/30 hover:bg-white/[0.04] hover:shadow-[0_15px_35px_rgba(0,240,255,0.08)]"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
              {project.name}
            </h3>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/20">
              Live
            </span>
          </div>
          <motion.div
            whileHover={{ rotate: 45 }}
            className="text-foreground/30 group-hover:text-primary transition-colors"
          >
            <ArrowUpRight className="h-5 w-5" />
          </motion.div>
        </div>

        <p className="mb-3 text-sm font-semibold text-primary/80 uppercase tracking-wide">
          {project.tagline}
        </p>

        <p className="mb-6 text-sm leading-relaxed text-foreground/60 line-clamp-3">
          {project.description}
        </p>

        <div className="mb-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-lg bg-white/5 px-2.5 py-1 text-[10px] font-medium text-foreground/50 border border-white/5"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center gap-4">
        <Link
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white/5 py-2 text-xs font-bold text-white transition hover:bg-primary hover:text-background"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live Demo
        </Link>
        <Link
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-transparent py-2 text-xs font-bold text-white transition hover:bg-white/10"
        >
          <GitHubSVG className="h-3.5 w-3.5" />
          GitHub
        </Link>
      </div>
    </motion.div>
  );
};

export function ProjectsGrid() {
  const projects: Project[] = [
    {
      name: "ConfPay",
      tagline: "Privacy-first payroll protocol",
      description: "Secure, confidential compensation and token vesting powered by Inco FHE on Solana. Won 2nd place in Feb 2026 Solana Hackathon for privacy track.",
      tech: ["Solana", "Inco FHE", "Rust", "Anchor"],
      liveLink: "https://confpay.vercel.app/",
      githubLink: "https://github.com/Somtiee/ConfPay",
    },
    {
      name: "SignalLab",
      description: "Ensuring scientific integrity through decentralized registration, provenance tracking, and real-time Tapestry streams. Featured in Graveyard Hackathon.",
      tagline: "DeSci research provenance",
      tech: ["Tapestry", "IPFS", "Next.js", "Zk-Proofs"],
      liveLink: "https://signallab.vercel.app/",
      githubLink: "https://github.com/Somtiee/SignalLab",
    },
    {
      name: "VinXplorer",
      description: "Comprehensive multi-chain wallet tracking with integrated tax reporting and AwakenTax CSV exports for seamless compliance across 10+ chains.",
      tagline: "Multi-chain compliance explorer",
      tech: ["Web3.js", "AwakenTax API", "PostgreSQL", "Next.js"],
      liveLink: "https://vinxplorer.vercel.app/",
      githubLink: "https://github.com/Somtiee/VinXplorer",
    },
  ];

  return (
    <section id="other-projects" className="mt-32">
      <div className="mb-12">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Other Notable <span className="text-primary italic">Builds</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 max-w-2xl text-foreground/60"
        >
          A selection of projects ranging from hackathon winners to utility tools exploring FHE, DeSci, and multi-chain data.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
