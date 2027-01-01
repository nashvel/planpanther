import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type MouseEvent } from 'react';
import {
  ArrowRightIcon,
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
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 8 : false,
  );
  const [pill, setPill] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    visible: false,
    gliding: false,
  });
  const navRef = useRef<HTMLElement>(null);
  const navItemRefs = useRef<Record<string, HTMLElement | null>>({});
  const pillVisibleRef = useRef(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const { lang, setLang, data } = useLanguage();
  const { site } = data;
  const headerElevated = scrolled;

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
    setHoveredNavId(null);
    setSearchOpen(false);
  };

  const openSearch = () => {
    setMobileOpen(false);
    setMobileSection(null);
    setLanguageOpen(false);
    setOpenMenuId(null);
    setHoveredNavId(null);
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
    href === currentPath ||
    ((href === '/store' || href === '/projects') &&
      (currentPath === '/store' ||
        currentPath.startsWith('/store/') ||
        currentPath === '/projects' ||
        currentPath.startsWith('/projects/')));

  const activeNavId = site.navItems.find((item) => isItemActive(item.href))?.id ?? null;
  const targetNavId = hoveredNavId ?? openMenuId ?? activeNavId;

  useLayoutEffect(() => {
    let rafId = 0;

    const measure = () => {
      if (!targetNavId) {
        pillVisibleRef.current = false;
        setPill((prev) => (prev.visible ? { ...prev, visible: false, gliding: false } : prev));
        return;
      }

      const el = navItemRefs.current[targetNavId];
      if (!el) return;

      const nextX = el.offsetLeft;
      const nextY = el.offsetTop;
      const nextW = el.offsetWidth;
      const nextH = el.offsetHeight;

      if (!pillVisibleRef.current) {
        pillVisibleRef.current = true;
        setPill({
          x: nextX,
          y: nextY,
          width: nextW,
          height: nextH,
          visible: true,
          gliding: false,
        });
        rafId = window.requestAnimationFrame(() => {
          setPill((prev) => (prev.visible ? { ...prev, gliding: true } : prev));
        });
      } else {
        setPill({
          x: nextX,
          y: nextY,
          width: nextW,
          height: nextH,
          visible: true,
          gliding: true,
        });
      }
    };

    measure();
    window.addEventListener('resize', measure);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
    };
  }, [targetNavId, lang, currentPath]);

  const handleNavBlur = (event: FocusEvent<HTMLElement>) => {
    if (!navRef.current?.contains(event.relatedTarget as Node | null)) {
      setHoveredNavId(null);
    }
  };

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
          ref={navRef}
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNavId(null)}
          onBlur={handleNavBlur}
          className="relative hidden min-[1400px]:flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.04em] text-foreground/80"
        >
          <span
            aria-hidden="true"
            className={`nav-glide-pill z-0 ${pill.gliding ? 'is-gliding' : ''}`}
            style={{
              transform: `translate3d(${pill.x}px, ${pill.y}px, 0)`,
              width: `${pill.width}px`,
              height: `${pill.height}px`,
              opacity: pill.visible ? 1 : 0,
            }}
          />

          {site.navItems.map((item) => {
            const hasMenu = Boolean(item.columns?.length);
            const isOpen = openMenuId === item.id;
            const isActive = isItemActive(item.href);
            const isHighlighted = targetNavId === item.id;
            const isPrimaryNav = item.id === 'projects' || item.id === 'pricing';

            if (!hasMenu) {
              return (
                <a
                  key={item.id}
                  ref={(node) => {
                    navItemRefs.current[item.id] = node;
                  }}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  onMouseEnter={() => {
                    setHoveredNavId(item.id);
                    setOpenMenuId(null);
                  }}
                  onFocus={() => setHoveredNavId(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 uppercase transition-colors ${
                    isHighlighted || isPrimaryNav
                      ? 'font-semibold text-foreground'
                      : 'text-foreground/65 hover:text-foreground'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                ref={(node) => {
                  navItemRefs.current[item.id] = node;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                onMouseEnter={() => {
                  clearCloseTimer();
                  setHoveredNavId(item.id);
                  setOpenMenuId(item.id);
                  setLanguageOpen(false);
                }}
                onFocus={() => setHoveredNavId(item.id)}
                onClick={() => {
                  setLanguageOpen(false);
                  setHoveredNavId(item.id);
                  setOpenMenuId(item.id);
                }}
                className={`relative z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 uppercase transition-colors cursor-pointer ${
                  isHighlighted || isPrimaryNav
                    ? 'font-semibold text-foreground'
                    : 'text-foreground/65 hover:text-foreground'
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
            className="glass-button inline-flex size-10 items-center justify-center rounded-full text-foreground cursor-pointer"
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
              className="glass-button inline-flex h-10 items-center gap-1 rounded-full px-2.5 text-foreground cursor-pointer"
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
                className="glass-popover-surface absolute right-0 top-[calc(100%+8px)] z-50 min-w-[140px] rounded-2xl p-1"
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
                      className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                        lang === option.id
                          ? 'bg-foreground/12 text-foreground'
                          : 'text-muted-foreground hover:bg-foreground/8 hover:text-foreground'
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
            className="glass-button inline-flex h-10 items-center justify-center rounded-full border border-foreground/20 px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-foreground hover:border-foreground/40 whitespace-nowrap transition-colors"
          >
            {site.signInLabel}
          </a>
          <a
            href="/store"
            onClick={(e) => handleNavClick(e, '/store')}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-4.5 text-[12px] font-semibold uppercase tracking-[0.05em] text-primary-foreground shadow-xs hover:opacity-92 transition-opacity whitespace-nowrap"
          >
            <span>{site.headerCta}</span>
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-1.5 min-[1400px]:hidden">
          <button
            type="button"
            onClick={openSearch}
            aria-label={site.searchLabel}
            className="glass-button inline-flex size-10 items-center justify-center rounded-full text-foreground cursor-pointer"
          >
            <SearchIcon className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? site.closeMenuLabel : site.openMenuLabel}
            className="glass-button inline-flex size-10 items-center justify-center rounded-full text-foreground cursor-pointer"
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
                  {column.links.map((link) => {
                    const isPrimaryStoreLink = link.href === '/store';
                    const isFreeBidLink = link.href === '/store/260000';
                    return (
                      <li key={`${column.heading}-${link.label}`}>
                        <a
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={`flex min-h-10 items-center justify-between gap-2 rounded-xl px-2.5 text-[14px] normal-case tracking-normal transition-colors ${
                            isPrimaryStoreLink
                              ? 'font-semibold text-foreground bg-muted/55 hover:bg-muted'
                              : 'font-normal text-foreground hover:bg-muted'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isFreeBidLink && (
                            <span className="rounded-full bg-success-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-success">
                              {lang === 'es' ? 'GRATIS' : 'FREE'}
                            </span>
                          )}
                          {isPrimaryStoreLink && (
                            <ArrowRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                          )}
                        </a>
                      </li>
                    );
                  })}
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
              href="/store"
              onClick={(e) => handleNavClick(e, '/store')}
              className="h-11 inline-flex items-center justify-center gap-2 px-4 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-[0.04em] rounded-full hover:opacity-92 transition-opacity"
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
