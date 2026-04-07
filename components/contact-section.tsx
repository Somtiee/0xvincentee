"use client";

import { motion, type Variants } from "framer-motion";
import { Send, MessageSquare } from "lucide-react";

// Inline Brand Icons (Older Lucide support)
const GitHubSVG = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const XSVG = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.494h2.039L6.486 3.24H4.298l13.311 17.407z" />
  </svg>
);

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function ContactSection() {
  const socials = [
    {
      name: "X",
      href: "https://x.com/0xVincentee",
      icon: <XSVG className="h-5 w-5" />,
    },
    {
      name: "GitHub",
      href: "https://github.com/Somtiee",
      icon: <GitHubSVG className="h-5 w-5" />,
    },
    {
      name: "Discord",
      href: "https://discord.com/users/985240579233415198",
      icon: <MessageSquare className="h-5 w-5" />,
    },
    {
      name: "Telegram",
      href: "https://t.me/SomtoOgodinma",
      icon: <Send className="h-5 w-5" />,
    },
  ];

  return (
    <section id="contact" className="mt-32">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-12 lg:p-16"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Info Side */}
          <div className="flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <motion.h2 
                variants={itemVariants} 
                className="text-3xl font-bold tracking-tight text-white lg:text-5xl"
              >
                Let&apos;s build something <span className="text-primary italic">great together</span>
              </motion.h2>
              <motion.p 
                variants={itemVariants} 
                className="max-w-md text-lg text-foreground/60"
              >
                Currently open to full-time roles, consulting, or co-founder opportunities in blockchain infrastructure.
              </motion.p>
            </div>

            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground/40">
                Connect with me
              </h3>
              <div className="flex flex-wrap gap-4">
                {socials.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-foreground/70 transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                    aria-label={`Visit my ${social.name}`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Form Side */}
          <motion.div variants={itemVariants}>
            <form 
              action="https://formspree.io/f/xzdkoyya" 
              method="POST"
              className="space-y-4 rounded-2xl border border-white/5 bg-white/[0.01] p-6 backdrop-blur-sm md:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Wagmi Nakamoto"
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-foreground outline-none transition focus:border-primary/50 focus:bg-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="wagmi@builder.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-foreground outline-none transition focus:border-primary/50 focus:bg-white/10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-foreground/50">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your amazing project..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-foreground outline-none transition focus:border-primary/50 focus:bg-white/10"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-[#031019] shadow-[0_0_20px_rgba(0,240,255,0.25)] transition hover:shadow-[0_0_30px_rgba(0,240,255,0.45)]"
              >
                <Send className="h-4 w-4" />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
