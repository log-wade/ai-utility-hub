"use client";

import * as React from "react";
import { cn } from "./lib/utils";

interface NavLink {
  href: string;
  label: string;
}

interface NavigationProps {
  links?: NavLink[];
  className?: string;
}

const defaultLinks: NavLink[] = [
  { href: "/services", label: "Services" },
  { href: "/services/ai-tools", label: "AI Tools" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

export function Navigation({ links = defaultLinks, className }: NavigationProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [mobileOpen]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b border-border backdrop-blur-xl transition-colors",
        scrolled ? "bg-background-primary/95" : "bg-background-primary/85",
        className
      )}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <a
          href="/"
          className="flex items-center gap-2 text-base font-bold tracking-tight text-foreground-primary"
        >
          <img
            src="/logo-icon.png"
            alt="NextGen Mission Critical"
            className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
          />
          NextGen <span className="text-brand-primary">Mission Critical</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground-primary hover:bg-background-hover"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="rounded-md p-2 text-foreground-primary hover:bg-background-hover md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-14 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-background-primary/90 backdrop-blur-sm"
            aria-hidden
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex flex-col gap-1 border-t border-border bg-background-elevated p-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-base font-medium text-foreground-primary hover:bg-background-hover"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
              className="mt-2 rounded-lg border border-foreground-primary bg-foreground-primary px-4 py-3 text-center font-semibold text-background-primary"
              onClick={() => setMobileOpen(false)}
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
