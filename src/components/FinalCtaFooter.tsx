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
              <span className="eyebrow text-primary block mb-2">
                {startSection.eyebrow}
              </span>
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

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseProjects}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap cursor-pointer"
              >
                <SearchIcon className="size-4" aria-hidden="true" />
                <span>{ui.browseActiveProjects}</span>
              </button>

              <button
                type="button"
                onClick={onViewPricing}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border border-border bg-card text-foreground text-[15px] font-semibold hover:border-primary hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{ui.viewPricing}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bordered "Prefer to talk?" Phone Card */}
            <div className="bg-background border border-border border-t-2 border-t-primary rounded-lg p-6 sm:p-7 max-w-md flex flex-col gap-1.5">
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
    if (href.startsWith('tel:')) return;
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

  return (
    <footer className="site-footer border-t border-border">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 pt-14 pb-8 lg:pt-16 lg:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 lg:gap-16">
          <a
            href="/"
            onClick={(e) => handleClick(e, '/')}
            aria-label={`${BRAND.name} Top`}
            className="shrink-0 self-start"
          >
            <BrandLogo variant="light" size="footer" />
          </a>

          <nav
            aria-label={footer.navLabel}
            className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 flex-1"
          >
            {footer.columns.map((column) => (
              <div key={column.heading}>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
                  {column.heading}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      <a
                        href={link.href}
                        onClick={(e) => handleClick(e, link.href)}
                        className="text-[15px] text-foreground hover:text-primary transition-colors"
                      >
                        {link.href.startsWith('tel:') ? BRAND.phoneDisplay : link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 pt-5 border-t border-border flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-sm text-muted-foreground">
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
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-foreground cursor-pointer"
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
                  className="absolute right-0 bottom-[calc(100%+8px)] z-50 min-w-full rounded-xl border border-border bg-card p-1 shadow-sheet"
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
                        className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer ${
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
          </div>
        </div>
      </div>
    </footer>
  );
}
