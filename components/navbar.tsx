"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { threshold: [0.35, 0.6], rootMargin: "-20% 0px -45% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, [isOpen]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <motion.nav
        animate={{
          borderColor: scrolled ? "rgba(0, 240, 255, 0.22)" : "rgba(255,255,255,0.08)",
          backgroundColor: scrolled ? "rgba(5, 7, 15, 0.72)" : "rgba(5, 7, 15, 0.45)",
        }}
        transition={{ duration: 0.25 }}
        className="mx-auto flex w-full max-w-5xl items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl"
      >
        <Link href="#hero" className="group flex items-end gap-2">
          <span className="text-base font-semibold tracking-wide text-foreground">
            Vincent
          </span>
          <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.22em] text-primary/90">
            0xVincentee
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                {item.label}
                <motion.span
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scaleX: isActive ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-primary shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="https://x.com/0xVincentee"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-sm font-semibold text-primary transition hover:shadow-[0_0_14px_rgba(0,240,255,0.45)] md:flex"
            aria-label="Visit X profile"
          >
            X
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary md:hidden"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-auto mt-2 w-full max-w-5xl rounded-2xl border border-primary/20 bg-background/90 p-4 backdrop-blur-xl md:hidden"
          >
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="flex flex-col gap-3"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-2 py-2 text-sm text-foreground/85 transition hover:bg-primary/10 hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="https://x.com/0xVincentee"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 rounded-lg border border-primary/25 bg-primary/10 px-2 py-2 text-sm text-primary"
                onClick={() => setIsOpen(false)}
              >
                X Profile
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
