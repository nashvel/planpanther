import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRightIcon, CloseIcon, GlobeIcon, MenuIcon, PhoneIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

function FlagBackground({ code }: { code: 'en' | 'es' }) {
  if (code === 'en') {
    return (
      <svg
        viewBox="0 0 60 36"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <rect width="60" height="36" fill="#FFFFFF" />
        <rect y="0" width="60" height="3" fill="#C81E2B" />
        <rect y="6" width="60" height="3" fill="#C81E2B" />
        <rect y="12" width="60" height="3" fill="#C81E2B" />
        <rect y="18" width="60" height="3" fill="#C81E2B" />
        <rect y="24" width="60" height="3" fill="#C81E2B" />
        <rect y="30" width="60" height="3" fill="#C81E2B" />
        <rect width="26" height="21" fill="#1B3B7B" />
        <g fill="#FFFFFF">
          <circle cx="5" cy="4.5" r="1.2" /><circle cx="11" cy="4.5" r="1.2" /><circle cx="17" cy="4.5" r="1.2" /><circle cx="22.5" cy="4.5" r="1.2" />
          <circle cx="8" cy="8.5" r="1.2" /><circle cx="14" cy="8.5" r="1.2" /><circle cx="20" cy="8.5" r="1.2" />
          <circle cx="5" cy="12.5" r="1.2" /><circle cx="11" cy="12.5" r="1.2" /><circle cx="17" cy="12.5" r="1.2" /><circle cx="22.5" cy="12.5" r="1.2" />
          <circle cx="8" cy="16.5" r="1.2" /><circle cx="14" cy="16.5" r="1.2" /><circle cx="20" cy="16.5" r="1.2" />
        </g>
        <rect width="60" height="36" fill="#07101A" fillOpacity="0.34" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 60 36"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    >
      <rect width="60" height="36" fill="#C81E2B" />
      <rect y="9" width="60" height="18" fill="#F4C430" />
      <rect x="13" y="13.5" width="7" height="9" rx="1.5" fill="#B51B27" fillOpacity="0.85" />
      <rect width="60" height="36" fill="#07101A" fillOpacity="0.28" />
    </svg>
  );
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
          aria-label={`${BRAND.name} Home`}
          className="shrink-0"
        >
          <BrandLogo variant="light" size="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 items-center gap-7 xl:gap-8 text-[14px] font-semibold uppercase tracking-[0.06em] text-foreground/80"
        >
          {site.navLinks.map((link) => {
            const isActive =
              link.href === currentPath ||
              (link.href === '/projects' && currentPath.startsWith('/projects/'));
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

        <div className="hidden sm:flex items-center gap-3.5 shrink-0">
          <a
            href={BRAND.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 tabular-nums text-xs font-semibold text-foreground/80 hover:text-primary transition-colors whitespace-nowrap"
          >
            <PhoneIcon className="size-3.5 text-primary" aria-hidden="true" />
            {BRAND.phoneDisplay}
          </a>
          <a
            href="/signin"
            onClick={(e) => handleNavClick(e, '/signin')}
            aria-current={currentPath === '/signin' ? 'page' : undefined}
            className={`text-xs font-semibold uppercase tracking-[0.06em] transition-colors whitespace-nowrap px-2 py-1.5 ${
              currentPath === '/signin'
                ? 'text-primary'
                : 'text-foreground/85 hover:text-primary'
            }`}
          >
            {site.signInLabel}
          </a>
          <a
            href="/projects"
            onClick={(e) => handleNavClick(e, '/projects')}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.06em] hover:opacity-92 transition-opacity whitespace-nowrap"
          >
            {site.headerCta}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </a>

          {/* Language Switcher (EN / ES) pinned at far right edge */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 text-xs font-semibold shadow-xs"
          >
            <GlobeIcon className="size-3.5 text-primary ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`relative overflow-hidden px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                lang === 'en'
                  ? 'text-white font-bold ring-1 ring-black/15 shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {lang === 'en' && <FlagBackground code="en" />}
              <span className={`relative z-10 ${lang === 'en' ? '[text-shadow:0_1px_2px_rgba(0,0,0,0.85)]' : ''}`}>
                EN
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`relative overflow-hidden px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                lang === 'es'
                  ? 'text-white font-bold ring-1 ring-black/15 shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {lang === 'es' && <FlagBackground code="es" />}
              <span className={`relative z-10 ${lang === 'es' ? '[text-shadow:0_1px_2px_rgba(0,0,0,0.85)]' : ''}`}>
                ES
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={BRAND.phoneHref}
            aria-label={`Call ${BRAND.name} at ${BRAND.phoneDisplay}`}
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
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <GlobeIcon className="size-3.5 text-primary" aria-hidden="true" />
                <span>LANGUAGE</span>
              </span>
              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`relative overflow-hidden px-2.5 py-1 rounded-full cursor-pointer ${
                    lang === 'en' ? 'text-white font-bold ring-1 ring-black/15' : 'text-muted-foreground'
                  }`}
                >
                  {lang === 'en' && <FlagBackground code="en" />}
                  <span className={`relative z-10 ${lang === 'en' ? '[text-shadow:0_1px_2px_rgba(0,0,0,0.85)]' : ''}`}>
                    EN
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  aria-pressed={lang === 'es'}
                  className={`relative overflow-hidden px-2.5 py-1 rounded-full cursor-pointer ${
                    lang === 'es' ? 'text-white font-bold ring-1 ring-black/15' : 'text-muted-foreground'
                  }`}
                >
                  {lang === 'es' && <FlagBackground code="es" />}
                  <span className={`relative z-10 ${lang === 'es' ? '[text-shadow:0_1px_2px_rgba(0,0,0,0.85)]' : ''}`}>
                    ES
                  </span>
                </button>
              </div>
            </div>
            <a
              href={BRAND.phoneHref}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-md tabular-nums text-sm font-semibold text-foreground hover:bg-accent transition-colors"
            >
              <PhoneIcon className="size-4 text-primary" aria-hidden="true" />
              {BRAND.phoneDisplay}
            </a>
            <a
              href="/signin"
              onClick={(e) => handleNavClick(e, '/signin')}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-md text-xs font-semibold uppercase tracking-[0.06em] text-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {site.signInLabel}
            </a>
            <a
              href="/projects"
              onClick={(e) => handleNavClick(e, '/projects')}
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
