import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRightIcon, CloseIcon, GlobeIcon, MenuIcon, PhoneIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const tickingRef = useRef(false);
  const { lang, setLang, data } = useLanguage();
  const { site } = data;

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollYRef.current;

        if (currentY < 48) {
          setIsHidden(false);
        } else if (delta > 8 && currentY > 80) {
          setIsHidden(true);
        } else if (delta < -6) {
          setIsHidden(false);
        }

        lastScrollYRef.current = currentY;
        tickingRef.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setIsHidden(false);
    onNavigate(href);
  };

  const hidden = isHidden && !mobileOpen;

  return (
    <header
      className={`sticky top-0 z-40 h-20 will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Borderless frosted-glass blur backdrop that fades softly into the page (like Google Labs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/85 via-background/60 to-transparent backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
      />

      <div className="relative z-10 w-full h-full px-5 sm:px-8 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label={`${site.name} Home`}
          className="shrink-0"
        >
          <BrandLogo variant="light" size="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 items-center gap-7 xl:gap-8 text-[14px] font-semibold uppercase tracking-[0.06em] text-foreground/80"
        >
          {site.navLinks.map((link) => {
            const isActive = link.href === currentPath;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'hover:text-foreground'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <a
            href={site.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-foreground/85 hover:text-primary transition-colors whitespace-nowrap"
          >
            <PhoneIcon className="size-4 text-primary" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <a
            href="/start?mode=project"
            onClick={(e) => handleNavClick(e, '/start?mode=project')}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.06em] hover:opacity-92 transition-opacity whitespace-nowrap"
          >
            {site.headerCta}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </a>

          {/* Language Switcher (EN / ES) pinned at far right edge */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-card/85 p-1 font-mono text-xs"
          >
            <GlobeIcon className="size-3.5 text-primary ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`px-2 py-1 rounded-sm transition-colors cursor-pointer ${
                lang === 'es'
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              ES
            </button>
          </div>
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
        <div className="relative z-20 lg:hidden bg-card/95 backdrop-blur-xl border-b border-border px-6 sm:px-10 py-4 flex flex-col gap-3 shadow-sheet">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {site.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="min-h-[44px] flex items-center text-sm font-semibold uppercase tracking-[0.06em] text-foreground hover:text-primary border-b border-border last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col sm:hidden gap-2.5">
            <div className="flex items-center justify-between gap-2 pb-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <GlobeIcon className="size-3.5 text-primary" aria-hidden="true" />
                <span>LANGUAGE</span>
              </span>
              <div className="inline-flex items-center gap-1 rounded-md border border-border bg-background p-1 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-2.5 py-1 rounded-sm cursor-pointer ${
                    lang === 'en' ? 'bg-primary text-primary-foreground font-semibold' : 'text-muted-foreground'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  aria-pressed={lang === 'es'}
                  className={`px-2.5 py-1 rounded-sm cursor-pointer ${
                    lang === 'es' ? 'bg-primary text-primary-foreground font-semibold' : 'text-muted-foreground'
                  }`}
                >
                  ES
                </button>
              </div>
            </div>
            <a
              href={site.phoneHref}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-md font-mono tabular-nums text-sm font-medium text-foreground hover:bg-accent transition-colors"
            >
              <PhoneIcon className="size-4 text-primary" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <a
              href="/start?mode=project"
              onClick={(e) => handleNavClick(e, '/start?mode=project')}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.06em] rounded-md"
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
