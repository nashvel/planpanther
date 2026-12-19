import { useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenBidModal: (defaultMode?: 'project' | 'sourcing') => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Sample Takeoff', href: '#takeoff' },
  { label: 'Process', href: '#process' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenBidModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm shrink-0"
          aria-label="PlanPanther Home"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-muted-foreground"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-foreground border-b-2 border-transparent hover:border-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 rounded-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct Phone & Primary CTA */}
        <div className="hidden sm:flex items-center gap-5 lg:gap-6 shrink-0">
          <a
            href="tel:+19162497668"
            className="inline-flex items-center gap-2 tabular-nums text-[15px] font-medium text-foreground hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
            (916) 249-7668
          </a>
          <button
            type="button"
            onClick={() => onOpenBidModal('project')}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-primary hover:bg-primary-hover text-primary-foreground text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Submit Plans
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Actions: Quick Call Icon + 44px Menu Toggle */}
        <div className="flex items-center gap-1 lg:hidden">
          <a
            href="tel:+19162497668"
            aria-label="Call PlanPanther at (916) 249-7668"
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 text-primary hover:bg-background rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center w-11 h-11 text-foreground hover:bg-background rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border px-4 sm:px-8 py-4 flex flex-col gap-3">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-[16px] font-medium text-foreground hover:text-primary border-b border-border/70 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col sm:hidden gap-3">
            <a
              href="tel:+19162497668"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 border border-border rounded-md tabular-nums text-[15px] font-medium text-foreground hover:border-border-strong transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
              (916) 249-7668
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBidModal('project');
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 bg-primary hover:bg-primary-hover text-primary-foreground text-[15px] font-medium rounded-md transition-all active:scale-[0.98] cursor-pointer"
            >
              Submit Plans
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
