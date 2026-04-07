"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[max(700px,90vh)] items-center overflow-hidden pt-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={`orb-${i}`}
            className="absolute rounded-full bg-primary/20 blur-3xl"
            style={{
              width: i % 2 === 0 ? 170 : 120,
              height: i % 2 === 0 ? 170 : 120,
              left: `${10 + i * 15}%`,
              top: `${18 + ((i * 13) % 52)}%`,
            }}
            animate={{
              y: [0, -14, 0],
              x: [0, i % 2 === 0 ? 8 : -8, 0],
              opacity: [0.15, 0.28, 0.15],
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-[auto_1fr]"
      >
        <motion.div variants={item} className="mx-auto md:mx-0">
          <motion.div
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative rounded-full p-[3px]"
          >
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_160deg,rgba(0,240,255,0.8),rgba(0,240,255,0.2),rgba(0,240,255,0.85))] blur-[1.5px]" />
            <div className="relative rounded-full border border-primary/50 bg-background p-1 shadow-[0_0_38px_rgba(0,240,255,0.35)]">
              <Image
                src="/profile-bw.jpg"
                alt="Vincent profile image"
                width={260}
                height={260}
                priority
                className="h-[220px] w-[220px] rounded-full object-cover sm:h-[260px] sm:w-[260px]"
              />
            </div>
          </motion.div>
        </motion.div>

        <div className="text-center md:text-left">
          <motion.h1
            variants={item}
            className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl"
          >
            Vincent
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-2 text-lg tracking-wide text-primary/90"
          >
            0xVincentee
          </motion.p>
          <motion.p
            variants={item}
            className="mt-6 text-lg text-foreground/90 sm:text-xl"
          >
            Full-Stack Blockchain Engineer - Building @swaparc_app &
            @BulkBlast_app
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-2xl text-foreground/70">
            Shipped 5 production-grade DeFi, privacy, and mobile tools across
            Solana & Arc. Ex-Solana Hackathon builder.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-primary px-6 py-3 text-sm font-semibold text-[#031019] shadow-[0_0_26px_rgba(0,240,255,0.45)] transition hover:shadow-[0_0_34px_rgba(0,240,255,0.65)]"
              >
                View Featured Projects
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="https://x.com/0xVincentee"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-primary/35 bg-primary/10 px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary/15"
              >
                Connect on X
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#projects"
          aria-label="Scroll to projects"
          className="flex flex-col items-center gap-1 text-foreground/65 transition hover:text-primary"
        >
          <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
}
