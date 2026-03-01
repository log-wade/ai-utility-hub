import Link from "next/link";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/partners", label: "Partners" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-background-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-bold tracking-tight text-foreground-primary">
              NextGen <span className="text-brand-primary">Mission Critical</span>
            </p>
            <p className="mt-1 text-sm text-foreground-muted">
              Owner&apos;s Representative for Sub-5MW Data Centers
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground-secondary transition-colors hover:text-brand-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-[rgba(255,255,255,0.08)] pt-10 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="mailto:hello@nextgenmissioncritical.com"
            className="text-sm text-foreground-secondary hover:text-brand-primary"
          >
            hello@nextgenmissioncritical.com
          </a>
          <p className="text-sm text-foreground-muted">
            © {year} NextGen Mission Critical. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
