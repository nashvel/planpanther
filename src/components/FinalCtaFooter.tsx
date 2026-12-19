import type { MouseEvent } from 'react';
import { ArrowRightIcon, SearchIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import AnimatedContent from './AnimatedContent';
import BlurHighlight from './BlurHighlight';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';

interface FinalCtaFooterProps {
  onBrowseProjects: () => void;
  onStartProject: (mode?: 'sourcing' | 'project') => void;
}

export function FinalCtaFooter({ onBrowseProjects, onStartProject }: FinalCtaFooterProps) {
  const { lang, data, ui } = useLanguage();
  const { startSection, site } = data;
  const startHighlights =
    lang === 'es'
      ? ['cuantificación rápida de División 09', 'licitaciones comerciales calificadas']
      : ['fast Division 09 takeoff', 'qualified commercial bids'];

  return (
    <section
      id="start"
      aria-labelledby="start-heading"
      className="bg-ink text-ink-foreground py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy + Dual Page CTAs + Phone Card */}
          <AnimatedContent
            distance={50}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
            className="col-span-12 lg:col-span-7 flex flex-col gap-6"
          >
            <div>
              <span className="eyebrow text-primary-bright block mb-2">
                {startSection.eyebrow}
              </span>
              <h2
                id="start-heading"
                className="display text-4xl sm:text-5xl md:text-[56px] text-ink-foreground mb-4"
              >
                <RisingInk text={startSection.headline} tone="dark" maxLift={11} radius={135} />
              </h2>
              <BlurHighlight
                text={startSection.description}
                highlights={startHighlights}
                tone="dark"
                className="text-lg text-ink-muted leading-relaxed max-w-2xl text-pretty"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseProjects}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-primary-bright hover:text-ink transition-colors whitespace-nowrap cursor-pointer"
              >
                <SearchIcon className="size-4" aria-hidden="true" />
                <span>{ui.browseActiveProjects}</span>
              </button>

              <button
                type="button"
                onClick={() => onStartProject('project')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border border-ink-border bg-ink-surface text-ink-foreground text-[15px] font-semibold hover:border-primary-bright hover:text-primary-bright transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{ui.openIntakeSheet}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Bordered "Prefer to talk?" Phone Card */}
            <div className="bg-ink-surface border border-ink-border border-t-2 border-t-primary-bright rounded-lg p-6 sm:p-7 max-w-md flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-ink-muted">
                  {startSection.phoneCard.eyebrow}
                </span>
                <span className="eyebrow text-primary-bright">
                  {startSection.phoneCard.badge}
                </span>
              </div>
              <a
                href={site.phoneHref}
                className="display text-4xl sm:text-5xl text-primary-bright hover:text-ink-foreground transition-colors tabular-nums"
              >
                {site.phoneDisplay}
              </a>
              <p className="text-sm text-ink-muted">{site.deskHours}</p>
            </div>
          </AnimatedContent>

          {/* Right Column: Cutout Estimator Model (Pose 3 on dark ink) */}
          <AnimatedContent
            distance={60}
            duration={0.85}
            delay={0.12}
            threshold={0.12}
            className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <img
              src={startSection.spokesperson.src}
              alt={startSection.spokesperson.alt}
              width={startSection.spokesperson.width}
              height={startSection.spokesperson.height}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[320px] h-auto block select-none"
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
  const { data } = useLanguage();
  const { site } = data;

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-ink border-t border-ink-border py-8">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <a
            href="/"
            onClick={(e) => handleClick(e, '/')}
            aria-label={`${site.name} Top`}
            className="shrink-0"
          >
            <BrandLogo variant="dark" size="footer" />
          </a>
          <span className="eyebrow text-ink-muted">{site.tagline}</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm text-ink-muted"
        >
          {site.footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="hover:text-ink-foreground transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={site.phoneHref}
          className="font-mono text-[13px] text-primary-bright hover:text-ink-foreground transition-colors tabular-nums whitespace-nowrap shrink-0"
        >
          {site.phoneDisplay}
        </a>
      </div>
    </footer>
  );
}
