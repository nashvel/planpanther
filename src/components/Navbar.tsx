import { useState } from 'react';
import { ArrowRightIcon, CloseIcon, MenuIcon, PhoneIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import { SITE_DATA } from '../data/planpantherData';

interface NavbarProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

export function Navbar({ onSelectProjectMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { site } = SITE_DATA;

  return (
    <header className="sticky top-0 z-40 h-16 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto w-full max-w-7xl h-full px-5 sm:px-8 flex items-center justify-between gap-6">
        <a href="#hero" aria-label={`${site.name} Home`} className="shrink-0">
          <BrandLogo variant="light" size="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted-foreground"
        >
          {site.navLinks.map((link) => (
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
            href={site.phoneHref}
            className="inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            <PhoneIcon className="size-4 text-primary" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <a
            href="#start"
            onClick={() => onSelectProjectMode?.('project')}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap"
          >
            {site.headerCta}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.name} at ${site.phoneDisplay}`}
            className="sm:hidden inline-flex items-center justify-center size-10 text-primary hover:bg-accent rounded-md transition-colors"
          >
            <PhoneIcon className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center size-10 text-foreground hover:bg-accent rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="size-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-card border-b border-border px-5 sm:px-8 py-4 flex flex-col gap-3">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {site.navLinks.map((link) => (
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
              href={site.phoneHref}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-md font-mono tabular-nums text-sm font-medium text-foreground hover:bg-accent transition-colors"
            >
              <PhoneIcon className="size-4 text-primary" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <a
              href="#start"
              onClick={() => {
                setMobileOpen(false);
                onSelectProjectMode?.('project');
              }}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 bg-primary text-primary-foreground text-sm font-semibold rounded-md"
            >
              {site.headerCta}
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
