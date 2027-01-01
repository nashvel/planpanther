import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  GlobeIcon,
  MonitorIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from './Icons';
import { BrandLogo } from './BrandLogo';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';
import { useTheme, type ThemePreference } from '../context/ThemeContext';
import { openCookieSettings } from '../lib/consent';
import { BRAND } from '../config/brand';

interface FinalCtaFooterProps {
  onBrowseProjects: () => void;
  onViewPricing: () => void;
}

export function FinalCtaFooter({ onBrowseProjects, onViewPricing }: FinalCtaFooterProps) {
  const { lang, data, ui } = useLanguage();
  const { startSection, site } = data;

  return (
    <section
      id="start"
      aria-labelledby="start-heading"
      className="bg-card text-foreground border-t border-border py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy + Dual Page CTAs + Phone Card */}
          <AnimatedContent
            distance={50}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div>
              <SectionTitle
                index="08"
                sectionId="start"
                label={startSection.eyebrow}
                className="mb-3.5"
              />
              <h2
                id="start-heading"
                className="display text-4xl sm:text-5xl md:text-[56px] text-foreground mb-4"
              >
                <RisingInk text={startSection.headline} maxLift={11} radius={135} />
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty">
                {startSection.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBrowseProjects}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-foreground text-background text-[15px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <SearchIcon className="size-4" aria-hidden="true" />
                <span>{ui.browseActiveProjects}</span>
              </button>

              <button
                type="button"
                onClick={onViewPricing}
                className="glass-button inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-foreground text-[15px] font-semibold hover:text-primary whitespace-nowrap"
              >
                <span>{ui.viewPricing}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-background border border-border rounded-2xl p-6 sm:p-7 max-w-md flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted-foreground">
                  {startSection.phoneCard.eyebrow}
                </span>
                <span className="eyebrow text-primary">
                  {startSection.phoneCard.badge}
                </span>
              </div>
              <a
                href={BRAND.phoneHref}
                className="display text-4xl sm:text-5xl text-primary hover:text-foreground transition-colors tabular-nums"
              >
                {BRAND.phoneDisplay}
              </a>
              <p className="text-sm text-muted-foreground">{site.deskHours}</p>
            </div>
          </AnimatedContent>

          {/* Right Column: Cutout Estimator Model (Pose 3 on white surface) */}
          <AnimatedContent
            distance={60}
            duration={0.85}
            delay={0.12}
            threshold={0.12}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <img
              src={startSection.spokesperson.src}
              alt={startSection.spokesperson.alt}
              width={startSection.spokesperson.width}
              height={startSection.spokesperson.height}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[340px] h-auto block select-none"
            />
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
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
    <footer className="site-footer border-t border-border">
      <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-14 pt-16 pb-10 lg:pt-24 lg:pb-12">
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

        <div className="mt-20 lg:mt-32 pt-6 border-t border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[13.5px] text-muted-foreground">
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
