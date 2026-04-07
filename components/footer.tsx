"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-40 border-t border-white/5 pb-12 pt-16">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="text-sm font-semibold tracking-wide text-foreground/80">
              © 2026 Vincent
            </span>
            <span className="h-1 w-1 rounded-full bg-primary/40" />
            <span className="text-sm font-bold tracking-[0.1em] text-primary/80">
              0xVincentee
            </span>
          </motion.div>
          <p className="max-w-xs text-center text-xs leading-relaxed text-foreground/30 md:text-left">
            Built with Next.js, Framer Motion, and absolute passion for the web3 ecosystem.
          </p>
        </div>

        <motion.button
          whileHover={{ y: -5, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="group flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-foreground/50 transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary hover:shadow-[0_0_25px_rgba(0,240,255,0.2)]"
          aria-label="Back to top"
        >
          <ArrowUp className="h-6 w-6 transition-transform group-hover:animate-bounce" />
        </motion.button>
      </div>
      
      {/* Decorative gradient beam at bottom */}
      <div className="mt-20 flex flex-col items-center gap-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-foreground/15">
          Made by a builder for builders
        </span>
      </div>
    </footer>
  );
}
