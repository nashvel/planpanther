import { useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'What you get', href: '#deliverables' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onSelectProjectMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto w-full max-w-6xl h-full px-5 sm:px-8 flex items-center justify-between gap-6">
        <a href="#hero" aria-label="PlanPanther Home" className="shrink-0">
          <BrandLogo variant="light" size="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted-foreground"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-5 shrink-0">
          <a
            href="tel:+19162497668"
            className="inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            (916) 249-7668
          </a>
          <a
            href="#start"
            onClick={() => onSelectProjectMode?.('project')}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap"
          >
            Start a project
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href="tel:+19162497668"
            aria-label="Call PlanPanther at (916) 249-7668"
            className="sm:hidden inline-flex items-center justify-center size-10 text-primary hover:bg-accent rounded-md transition-colors"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center size-10 text-foreground hover:bg-accent rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-card border-b border-border px-5 sm:px-8 py-4 flex flex-col gap-3">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-foreground hover:text-primary border-b border-border last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col sm:hidden gap-2.5">
            <a
              href="tel:+19162497668"
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-md font-mono tabular-nums text-sm font-medium text-foreground hover:bg-accent transition-colors"
            >
              <Phone className="size-4 text-primary" aria-hidden="true" />
              (916) 249-7668
            </a>
            <a
              href="#start"
              onClick={() => {
                setMobileOpen(false);
                onSelectProjectMode?.('project');
              }}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 bg-primary text-primary-foreground text-sm font-semibold rounded-md"
            >
              Start a project
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
