"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Globe } from "lucide-react";

// Inline Brand Icons for older Lucide versions
const GitHubSVG = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const XSVG = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" />
  </svg>
);

const LaptopFrame = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative mx-auto w-full max-w-[500px]">
    {/* Screen */}
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-[6px] border-[#1a1a1a] bg-[#05070f] shadow-2xl">
      <div className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/20 mt-1" />
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
    {/* Base */}
    <div className="relative h-4 w-full rounded-b-2xl bg-[#2a2a2a] shadow-xl">
      <div className="absolute top-0 left-1/2 h-1 w-16 -translate-x-1/2 rounded-b-lg bg-[#3a3a3a]" />
    </div>
  </div>
);

const PhoneFrame = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative mx-auto h-[450px] w-[220px] shrink-0">
    <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border-[8px] border-[#1a1a1a] bg-black shadow-2xl">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#1a1a1a]">
        <div className="absolute top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-white/10" />
      </div>
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
    {/* Side Buttons */}
    <div className="absolute -left-1 top-20 h-10 w-1 rounded-l-sm bg-[#2a2a2a]" />
    <div className="absolute -left-1 top-32 h-16 w-1 rounded-l-sm bg-[#2a2a2a]" />
    <div className="absolute -right-1 top-28 h-20 w-1 rounded-r-sm bg-[#2a2a2a]" />
  </div>
);

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  liveLink: string;
  xLink: string;
  githubLink?: string;
  techStack: string[];
  index: number;
  type: "laptop" | "phone";
}

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.15,
      ease: [0.25, 1, 0.5, 1],
      staggerChildren: 0.1,
    },
  }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const ProjectCard = ({
  title,
  description,
  image,
  liveLink,
  xLink,
  githubLink,
  techStack,
  index,
  type,
}: ProjectCardProps) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      custom={index}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-sm p-1 transition-all hover:border-primary/40 hover:shadow-[0_20px_50px_rgba(0,240,255,0.1)]"
    >
      {/* Background Glow */}
      <div className="absolute -inset-1 z-0 bg-gradient-to-r from-primary/20 to-transparent blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
      
      <div className="relative z-10 flex flex-col gap-10 p-6 lg:flex-row lg:items-center lg:p-12">
        {/* Project Visual */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-1 items-center justify-center"
        >
          {type === "laptop" ? (
            <LaptopFrame src={image} alt={title} />
          ) : (
            <PhoneFrame src={image} alt={title} />
          )}
        </motion.div>

        {/* Project Info */}
        <div className="flex flex-1 flex-col gap-6 lg:max-w-[50%]">
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h3>
            <span className="inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              Live
            </span>
          </motion.div>

          <motion.p variants={itemVariants} className="text-base leading-relaxed text-foreground/80 sm:text-lg">
            {description}
          </motion.p>

          {/* Tech Stack */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-primary/5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-primary/90 border border-primary/20 shadow-[0_0_12px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_18px_rgba(0,240,255,0.2)] transition-shadow"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="mt-2 flex flex-wrap gap-4">
            <Link
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-bold text-[#031019] shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
            >
              <Globe className="h-5 w-5" />
              Visit Live App
            </Link>
            <Link
              href={xLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/40"
            >
              <XSVG />
              View on X
            </Link>
            {githubLink && (
              <Link
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/40"
              >
                <GitHubSVG />
                GitHub
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export function FeaturedBuilds() {
  const projects: Array<Omit<ProjectCardProps, "index">> = [
    {
      title: "SwapArc",
      description: "Non-custodial stablecoin FX and privacy payments protocol built on the Arc Network. Fast, transparent swaps between stablecoins (e.g. USDC ↔ EURC) with on-chain liquidity pools, Circle-powered Gmail onboarding, slippage protection, and real-time dashboards. Recently listed on ArcLens with verified project page and reviews.",
      image: "/projects/swaparc_new.png",
      liveLink: "https://www.swaparc.app/",
      xLink: "https://x.com/swaparc_app",
      githubLink: "https://github.com/Somtiee/swaparc",
      techStack: ["Next.js", "Solidity", "Circle SDK", "Arc Network", "Tailwind CSS"],
      type: "laptop",
    },
    {
      title: "BulkBlast",
      description: "Mobile-first Android app for reliable Solana bulk distribution. Send SOL, SPL tokens, and NFTs to hundreds of wallets in one click. Features CSV import, integrated Jupiter/dFlow swaps, pre-flight simulation engine for zero failed txs, token launch & blast powered by Bags, and Seeker/Saga fee discounts.",
      image: "/projects/bulkblast_new.png",
      liveLink: "https://bulk-blast.vercel.app/",
      xLink: "https://x.com/BulkBlast_app",
      githubLink: "https://github.com/Somtiee/Bulkblast",
      techStack: ["React Native", "Solana Web3.js", "Jupiter API", "dFlow", "Bags"],
      type: "phone",
    },
  ];

  return (
    <section id="projects" className="mt-32">
      <div className="mb-12">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Flagship <span className="text-primary italic">Builds</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 max-w-2xl text-foreground/60"
        >
          Powering the next generation of DeFi and mobile experiences. Performance-first applications built for scale.
        </motion.p>
      </div>

      <div className="flex flex-col gap-10">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} {...project} index={index} />
        ))}
      </div>
    </section>
  );
}
