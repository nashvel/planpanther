import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ChevronDownIcon,
  CloseIcon,
  GlobeIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
} from './Icons';
import { BrandLogo } from './BrandLogo';
import { ProjectSearchModal } from './ProjectSearchModal';
import { useLanguage } from '../context/LanguageContext';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';
import { BRAND } from '../config/brand';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const HEADER_WIDTH = 'mx-auto w-full min-[1680px]:max-w-[1480px]';

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 8 : false,
  );
  const languageRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const { lang, setLang, data } = useLanguage();
  const { site } = data;
  const headerElevated = scrolled || Boolean(openMenuId) || mobileOpen || searchOpen;

  useBodyScrollLock(mobileOpen || searchOpen);

  useEffect(() => {
    const updateScrolled = () => {
      setScrolled(window.scrollY > 8);
    };
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  useEffect(() => {
    const handleSearchHotkey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', handleSearchHotkey);
    return () => window.removeEventListener('keydown', handleSearchHotkey);
  }, []);

  useEffect(() => {
    if (!languageOpen && !openMenuId) return;
    const handleOutsideClick = (event: globalThis.MouseEvent) => {
      const target = event.target as Node;
      if (languageRef.current && !languageRef.current.contains(target)) {
        setLanguageOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLanguageOpen(false);
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [languageOpen, openMenuId]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setOpenMenuId(null), 140);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setMobileSection(null);
    setLanguageOpen(false);
    setOpenMenuId(null);
    setSearchOpen(false);
  };

  const openSearch = () => {
    setMobileOpen(false);
    setMobileSection(null);
    setLanguageOpen(false);
    setOpenMenuId(null);
    setSearchOpen(true);
  };

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('tel:') || href.startsWith('mailto:')) {
      closeMenus();
      return;
    }
    e.preventDefault();
    closeMenus();
    onNavigate(href);
  };

  const isItemActive = (href: string) =>
    href === currentPath || (href === '/projects' && currentPath.startsWith('/projects/'));

  const languageName = lang === 'es' ? site.footer.languageSpanish : site.footer.languageEnglish;
  const openItem = site.navItems.find((item) => item.id === openMenuId && item.columns);

  return (
    <header
      className="site-header-ui sticky top-0 z-40 px-2 pt-2 pb-2 relative"
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleCloseMenu}
    >
      <div
        className={`site-header-bar ${HEADER_WIDTH} flex h-14 items-center justify-between gap-3 rounded-full px-3 sm:px-5 ${
          headerElevated ? 'is-scrolled' : ''
        }`}
      >
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label={`${BRAND.name} Home`}
          className="shrink-0 pl-1"
        >
          <BrandLogo variant="light" size="nav" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden min-[1400px]:flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.04em] text-foreground/80"
        >
          {site.navItems.map((item) => {
            const hasMenu = Boolean(item.columns?.length);
            const isOpen = openMenuId === item.id;
            const isActive = isItemActive(item.href);

            if (!hasMenu) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  onMouseEnter={() => setOpenMenuId(null)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1.5 uppercase transition-colors ${
                    isActive ? 'text-foreground' : 'hover:text-foreground'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onMouseEnter={() => {
                  clearCloseTimer();
                  setOpenMenuId(item.id);
                  setLanguageOpen(false);
                }}
                onClick={() => {
                  setLanguageOpen(false);
                  setOpenMenuId(item.id);
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 uppercase transition-colors cursor-pointer ${
                  isOpen || isActive
                    ? 'bg-accent text-foreground'
                    : 'hover:text-foreground'
                }`}
              >
                {item.label}
                <ChevronDownIcon
                  className={`size-3.5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        <div className="hidden min-[1400px]:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label={site.searchLabel}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
          </button>

          <div ref={languageRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={languageOpen}
              aria-label={site.languageLabel}
              onClick={() => {
                setOpenMenuId(null);
                setLanguageOpen((open) => !open);
              }}
              className="inline-flex h-10 items-center gap-1 rounded-full border border-border px-2.5 text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <GlobeIcon className="size-4" aria-hidden="true" />
              <ChevronDownIcon
                className={`size-3.5 text-muted-foreground transition-transform ${languageOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {languageOpen && (
              <ul
                role="listbox"
                aria-label={site.languageLabel}
                className="absolute right-0 top-[calc(100%+8px)] z-50 min-w-[140px] rounded-2xl border border-border bg-card p-1 shadow-sheet"
              >
                {(
                  [
                    { id: 'en', label: site.footer.languageEnglish },
                    { id: 'es', label: site.footer.languageSpanish },
                  ] as const
                ).map((option) => (
                  <li key={option.id} role="option" aria-selected={lang === option.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setLang(option.id);
                        setLanguageOpen(false);
                      }}
                      className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer ${
                        lang === option.id
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <a
            href="/signin"
            onClick={(e) => handleNavClick(e, '/signin')}
            aria-haspopup="dialog"
            className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-[12px] font-medium uppercase tracking-[0.04em] text-foreground hover:bg-muted transition-colors whitespace-nowrap"
          >
            {site.signInLabel}
          </a>
          <a
            href="/projects"
            onClick={(e) => handleNavClick(e, '/projects')}
            className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-4 text-[12px] font-medium uppercase tracking-[0.04em] text-background hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            {site.headerCta}
          </a>
        </div>

        <div className="flex items-center gap-1.5 min-[1400px]:hidden">
          <button
            type="button"
            onClick={openSearch}
            aria-label={site.searchLabel}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? site.closeMenuLabel : site.openMenuLabel}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="size-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {openItem?.columns && (
        <div
          className={`site-header-mega absolute left-1/2 top-[4.5rem] z-50 hidden -translate-x-1/2 rounded-[28px] px-5 py-5 min-[1400px]:block ${
            openItem.columns.length > 2
              ? 'w-[min(52rem,calc(100%-2rem))]'
              : 'w-[min(40rem,calc(100%-2rem))]'
          }`}
          onMouseEnter={clearCloseTimer}
        >
          <div
            className={`grid gap-8 ${
              openItem.columns.length > 2 ? 'grid-cols-3' : 'grid-cols-2'
            }`}
          >
            {openItem.columns.map((column) => (
              <div key={column.heading}>
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {column.heading}
                </p>
                <ul className="flex flex-col gap-1">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="flex min-h-10 items-center rounded-xl px-2 text-[14px] font-normal normal-case tracking-normal text-foreground hover:bg-muted transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div
          className={`site-header-panel ${HEADER_WIDTH} mt-2 rounded-[28px] px-5 py-4 min-[1400px]:hidden ${
            scrolled ? 'is-scrolled' : ''
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {site.navItems.map((item) => {
              const hasMenu = Boolean(item.columns?.length);
              const sectionOpen = mobileSection === item.id;

              if (!hasMenu) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="min-h-[44px] flex items-center text-sm font-medium uppercase tracking-[0.04em] text-foreground hover:text-primary border-b border-border"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div key={item.id} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={sectionOpen}
                    onClick={() =>
                      setMobileSection((current) => (current === item.id ? null : item.id))
                    }
                    className="min-h-[44px] w-full flex items-center justify-between text-sm font-medium uppercase tracking-[0.04em] text-foreground cursor-pointer"
                  >
                    {item.label}
                    <ChevronDownIcon
                      className={`size-4 text-muted-foreground transition-transform ${sectionOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {sectionOpen && item.columns && (
                    <div className="pb-3 flex flex-col gap-3">
                      {item.columns.map((column) => (
                        <div key={column.heading}>
                          <p className="px-1 pb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                            {column.heading}
                          </p>
                          {column.links.map((link) => (
                            <a
                              key={`${column.heading}-${link.label}`}
                              href={link.href}
                              onClick={(e) => handleNavClick(e, link.href)}
                              className="min-h-[40px] flex items-center px-1 text-[14px] font-normal normal-case tracking-normal text-foreground hover:text-primary"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="pt-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 pb-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <GlobeIcon className="size-3.5" aria-hidden="true" />
                <span>{languageName}</span>
              </span>
              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-2.5 py-1 rounded-full cursor-pointer ${
                    lang === 'en' ? 'bg-foreground text-background' : 'text-muted-foreground'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('es')}
                  aria-pressed={lang === 'es'}
                  className={`px-2.5 py-1 rounded-full cursor-pointer ${
                    lang === 'es' ? 'bg-foreground text-background' : 'text-muted-foreground'
                  }`}
                >
                  ES
                </button>
              </div>
            </div>
            <a
              href={BRAND.phoneHref}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-full tabular-nums text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              {BRAND.phoneDisplay}
            </a>
            <a
              href="/signin"
              onClick={(e) => handleNavClick(e, '/signin')}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 border border-border rounded-full text-xs font-medium uppercase tracking-[0.04em] text-foreground hover:bg-muted transition-colors"
            >
              {site.signInLabel}
            </a>
            <a
              href="/projects"
              onClick={(e) => handleNavClick(e, '/projects')}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 bg-foreground text-background text-xs font-medium uppercase tracking-[0.04em] rounded-full"
            >
              {site.headerCta}
            </a>
          </div>
        </div>
      )}

      <ProjectSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={onNavigate}
      />
    </header>
  );
}
