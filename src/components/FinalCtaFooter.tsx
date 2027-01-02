import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ChevronDownIcon,
  FileTextIcon,
  GlobeIcon,
  MonitorIcon,
  MoonIcon,
  RadarIcon,
  SearchIcon,
  SunIcon,
} from './Icons';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { useTheme, type ThemePreference } from '../context/ThemeContext';
import { openCookieSettings } from '../lib/consent';
import { BRAND } from '../config/brand';

interface FinalCtaFooterProps {
  onBrowseProjects: () => void;
  onOpenFreeBid: () => void;
  onSaveSearch: () => void;
  onViewPricing: () => void;
}

export function FinalCtaFooter({
  onBrowseProjects,
  onOpenFreeBid,
  onSaveSearch,
  onViewPricing,
}: FinalCtaFooterProps) {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      stage.style.setProperty('--start-expand', '1');
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * 0.92;
      const endY = vh * 0.2;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const clamped = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - clamped, 2.2);
      stage.style.setProperty('--start-expand', eased.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="start"
      aria-labelledby="start-heading"
      className="bg-background pt-14 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12 px-4 sm:px-6 lg:px-10 scroll-mt-16"
    >
      <div
        ref={stageRef}
        className="start-reveal-stage mx-auto w-full max-w-[1440px] min-h-[460px] sm:min-h-[530px] lg:min-h-[580px] flex flex-col items-center justify-between text-center px-6 sm:px-12 pt-14 sm:pt-20 lg:pt-24 pb-0 text-white overflow-hidden"
      >
        <div className="start-reveal-copy mx-auto flex w-full max-w-3xl flex-col items-center">
          <h2
            id="start-heading"
            className="text-[2.1rem] sm:text-[3.1rem] lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.06] text-white text-balance"
          >
            {isEs ? (
              <>
                Cotiza más obras de
                <br />
                recubrimientos en CA
              </>
            ) : (
              <>
                Bid more California
                <br />
                coatings jobs faster
              </>
            )}
          </h2>

          <p className="mt-4 sm:mt-5 max-w-xl text-[15.5px] sm:text-[18px] font-medium leading-relaxed text-white/90 text-pretty">
            {isEs
              ? 'Explora leads gratis en California. Desbloquea paquetes medidos solo cuando cotices.'
              : 'Start with free California floor-coatings leads. Unlock measured packages only when you bid.'}
          </p>

          <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onBrowseProjects}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#0B121A] shadow-[0_2px_10px_rgba(7,16,26,0.14)] transition-all duration-150 hover:bg-[#F1F6FA] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
            >
              <SearchIcon className="size-4 text-[#0068AA]" aria-hidden="true" />
              <span>{isEs ? 'Explorar Tienda CA' : 'Browse CA Store'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenFreeBid}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#0B121A] shadow-[0_2px_10px_rgba(7,16,26,0.14)] transition-all duration-150 hover:bg-[#F1F6FA] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
            >
              <FileTextIcon className="size-4 text-[#0068AA]" aria-hidden="true" />
              <span>{isEs ? 'Ver Licitación Gratis #260000' : 'Open Free Bid #260000'}</span>
            </button>

            <button
              type="button"
              onClick={onSaveSearch}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#0B121A] shadow-[0_2px_10px_rgba(7,16,26,0.14)] transition-all duration-150 hover:bg-[#F1F6FA] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
            >
              <RadarIcon className="size-4 text-[#0068AA]" aria-hidden="true" />
              <span>{isEs ? 'Alertas 75+ Millas' : 'Save 75+ mi Alerts'}</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13.5px] font-medium text-white/85">
            <button
              type="button"
              onClick={onViewPricing}
              className="underline decoration-white/45 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              {isEs ? 'Comparar planes de créditos' : 'Compare credit plans'}
            </button>
            <span aria-hidden="true" className="text-white/45">
              /
            </span>
            <a
              href={BRAND.phoneHref}
              className="tabular-nums underline decoration-white/45 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isEs ? 'Mesa de soporte:' : 'Support desk:'} {BRAND.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Minimal Official PlanPanther Silhouette Peeking From Bottom Edge */}
        <div
          aria-hidden="true"
          className="start-reveal-mark mt-10 sm:mt-12 flex items-end justify-center pointer-events-none select-none"
        >
          <img
            src="/apple-touch-icon.png"
            alt=""
            width={180}
            height={180}
            loading="lazy"
            decoding="async"
            className="h-[88px] sm:h-[112px] lg:h-[126px] w-auto object-contain object-bottom brightness-0 invert opacity-95 -mb-2 sm:-mb-3"
          />
        </div>
      </div>
    </section>
  );
}

interface SiteFooterProps {
  onNavigate: (path: string) => void;
  revealBehind?: boolean;
}

export function SiteFooter({ onNavigate, revealBehind = false }: SiteFooterProps) {
  const { lang, setLang, data } = useLanguage();
  const { preference, setPreference } = useTheme();
  const { site } = data;
  const footer = site.footer;
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) return;
    e.preventDefault();
    onNavigate(href);
  };

  useEffect(() => {
    if (!languageOpen) return;
    const handleOutsideClick = (event: globalThis.MouseEvent) => {
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLanguageOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [languageOpen]);

  const themeOptions: { id: ThemePreference; label: string; icon: typeof MonitorIcon }[] = [
    { id: 'system', label: footer.themeSystem, icon: MonitorIcon },
    { id: 'dark', label: footer.themeDark, icon: MoonIcon },
    { id: 'light', label: footer.themeLight, icon: SunIcon },
  ];

  const socialLinks = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
    {
      label: 'X',
      href: 'https://x.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[17px]">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px]">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[19px]">
          <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81ZM10 15.05V8.95L15.25 12 10 15.05Z" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
          <path d="M13.5 21v-7.8h2.62l.4-3.05H13.5V8.2c0-.88.25-1.48 1.52-1.48h1.63V4c-.28-.04-1.25-.12-2.38-.12-2.35 0-3.96 1.43-3.96 4.07v2.2H7.65v3.05h2.66V21h3.19Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      className={`site-footer ${
        revealBehind ? 'site-footer-reveal' : 'border-t border-border'
      }`}
    >
      <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-14 pt-14 pb-9 lg:pt-20 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(200px,0.9fr)_minmax(0,2.4fr)] gap-14 lg:gap-16 items-start">
          <a
            href="/"
            onClick={(e) => handleClick(e, '/')}
            aria-label={`${BRAND.name} Top`}
            className="shrink-0 self-start"
          >
            <BrandLogo variant="light" size="nav" />
          </a>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-x-10 gap-y-12">
            {footer.columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-5">
                  {column.heading}
                </p>
                <ul className="flex flex-col gap-3.5">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      <a
                        href={link.href}
                        onClick={(e) => handleClick(e, link.href)}
                        className="text-[14.5px] text-foreground/90 hover:text-primary transition-colors"
                      >
                        {link.href.startsWith('tel:') ? BRAND.phoneDisplay : link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Dedicated Vertical SOCIAL Column matching reference layout */}
            <div className="col-span-2 sm:col-span-1 lg:pl-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-5 lg:text-center">
                {lang === 'es' ? 'REDES' : 'SOCIAL'}
              </p>
              <ul className="flex flex-row lg:flex-col items-center gap-5">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${BRAND.name} on ${social.label}`}
                      className="inline-flex size-8 items-center justify-center rounded-lg text-foreground/80 hover:text-primary hover:bg-muted/60 transition-colors"
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-20 pt-6 border-t border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[13.5px] text-muted-foreground">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              aria-label={`${BRAND.name} Top`}
              className="shrink-0"
            >
              <BrandLogo variant="light" size="nav" />
            </a>
            <span>
              © {new Date().getFullYear()} {BRAND.name}. {footer.rightsReserved}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footer.legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              {footer.cookieSettings}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <div
              role="group"
              aria-label={footer.themeLabel}
              className="inline-flex items-center gap-0.5 rounded-full border border-border bg-card p-1"
            >
              {themeOptions.map((option) => {
                const Icon = option.icon;
                const selected = preference === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-label={option.label}
                    aria-pressed={selected}
                    onClick={() => setPreference(option.id)}
                    className={`inline-flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      selected
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div ref={languageRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={languageOpen}
                aria-label={footer.languageLabel}
                onClick={() => setLanguageOpen((open) => !open)}
                className="glass-button inline-flex h-11 items-center gap-2 rounded-full px-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-foreground"
              >
                <GlobeIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                <span>{lang === 'es' ? footer.languageSpanish : footer.languageEnglish}</span>
                <ChevronDownIcon
                  className={`size-3.5 text-muted-foreground transition-transform ${languageOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {languageOpen && (
                <ul
                  role="listbox"
                  aria-label={footer.languageLabel}
                  className="glass-popover-surface absolute right-0 bottom-[calc(100%+8px)] z-50 min-w-full rounded-2xl p-1"
                >
                  {(
                    [
                      { id: 'en', label: footer.languageEnglish },
                      { id: 'es', label: footer.languageSpanish },
                    ] as const
                  ).map((option) => (
                    <li key={option.id} role="option" aria-selected={lang === option.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setLang(option.id);
                          setLanguageOpen(false);
                        }}
                        className={`w-full rounded-xl px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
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
          </div>
        </div>
      </div>
    </footer>
  );
}
