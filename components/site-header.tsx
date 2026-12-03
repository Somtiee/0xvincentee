"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const navigation = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "#contact" },
] as const;

const subscribe = () => () => {};
const hydrated = () => true;
const serverSnapshot = () => false;

export function SiteHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, hydrated, serverSnapshot);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }

    function closeOnBack() {
      setMenuOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", closeOnBack);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", closeOnBack);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="wordmark" aria-label="Vincent home" onClick={() => setMenuOpen(false)}>
          Vincent<span>.</span>
        </Link>
        <nav aria-label="Primary" className="desktop-nav">
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            aria-label="Dark theme"
            aria-pressed={mounted ? resolvedTheme === "dark" : undefined}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Moon className="show-in-light" size={17} aria-hidden="true" />
            <Sun className="show-in-dark" size={19} aria-hidden="true" />
          </button>
          <button
            ref={menuButton}
            className="icon-button menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav container"
        aria-label="Primary mobile"
        hidden={!menuOpen}
      >
        {navigation.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}<ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </header>
  );
}
