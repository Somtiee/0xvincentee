"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-2xl border border-primary/25 bg-accent/30 p-8 shadow-[0_0_28px_rgba(0,240,255,0.08)] backdrop-blur-sm"
    >
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
        Hi, I&apos;m Vincent - a full-stack engineer obsessed with building usable
        on-chain tools.
      </h2>

      <p className="mt-5 max-w-3xl text-foreground/78">
        Currently building @swaparc_app (stablecoin FX on Arc) and
        @BulkBlast_app (mobile bulk distribution on Solana). Previously shipped
        ConfPay (privacy payroll on Solana), SignalLab (DeSci research
        registry), and VinXplorer (multi-chain tax explorer).
      </p>

      <p className="mt-4 max-w-3xl text-foreground/72">
        I turn complex blockchain problems into simple, beautiful products.
        Solana hackathon veteran, mobile-first thinker, and believer in
        privacy-first DeFi.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-primary">
          Currently building
        </span>
        <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-sm text-foreground/85">
          @swaparc_app
        </span>
        <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-sm text-foreground/85">
          @BulkBlast_app
        </span>
      </div>

      <motion.div className="mt-8 inline-block" whileHover={{ y: -2 }}>
        <Link
          href="/resume-source.png"
          download="Vincent-Resume.png"
          className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-primary/12 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/18"
        >
          Download Resume
        </Link>
      </motion.div>
    </motion.section>
  );
}
