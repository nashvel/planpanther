import type { MouseEvent } from 'react';
import { SearchIcon } from './Icons';
import { BrandLogo } from './BrandLogo';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import { openCookieSettings } from '../lib/consent';
import { BRAND } from '../config/brand';

interface FinalCtaFooterProps {
  onBrowseProjects: () => void;
}

export function FinalCtaFooter({ onBrowseProjects }: FinalCtaFooterProps) {
  const { lang, data } = useLanguage();
  const { browseCtaSection, site } = data;

  return (
    <section
      id="browse"
      aria-labelledby="browse-heading"
      className="bg-card text-foreground border-t border-border py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
          <AnimatedContent
            distance={50}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
            className="col-span-12 lg:col-span-7 flex flex-col gap-6"
          >
            <div>
              <span className="eyebrow text-primary block mb-2">
                {browseCtaSection.eyebrow}
              </span>
              <h2
                id="browse-heading"
                className="display text-4xl sm:text-5xl md:text-[56px] text-foreground mb-4"
              >
                <RisingInk text={browseCtaSection.headline} maxLift={11} radius={135} />
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl text-pretty">
                {browseCtaSection.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseProjects}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap cursor-pointer"
              >
                <SearchIcon className="size-4" aria-hidden="true" />
                <span>{browseCtaSection.ctaLabel}</span>
              </button>
            </div>

            <div className="bg-background border border-border border-t-2 border-t-primary rounded-lg p-6 sm:p-7 max-w-md flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted-foreground">
                  {browseCtaSection.phoneCard.eyebrow}
                </span>
                <span className="eyebrow text-primary">
                  {browseCtaSection.phoneCard.badge}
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

          <AnimatedContent
            distance={60}
            duration={0.85}
            delay={0.12}
            threshold={0.12}
            className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <img
              src={browseCtaSection.spokesperson.src}
              alt={browseCtaSection.spokesperson.alt}
              width={browseCtaSection.spokesperson.width}
              height={browseCtaSection.spokesperson.height}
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
  const { lang, data } = useLanguage();
  const { site } = data;
  const isEs = lang === 'es';

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-ink border-t border-ink-border py-8">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              aria-label={`${BRAND.name} Top`}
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
            href={BRAND.phoneHref}
            className="text-sm font-semibold text-primary-bright hover:text-ink-foreground transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            {BRAND.phoneDisplay}
          </a>
        </div>

        <div className="pt-5 border-t border-ink-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} {BRAND.name}. {isEs ? 'Todos los derechos reservados.' : 'All rights reserved.'}</span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy"
              onClick={(e) => handleClick(e, '/privacy')}
              className="hover:text-ink-foreground transition-colors"
            >
              {isEs ? 'Privacidad' : 'Privacy Policy'}
            </a>
            <a
              href="/terms"
              onClick={(e) => handleClick(e, '/terms')}
              className="hover:text-ink-foreground transition-colors"
            >
              {isEs ? 'Términos' : 'Terms'}
            </a>
            <a
              href="/cookies"
              onClick={(e) => handleClick(e, '/cookies')}
              className="hover:text-ink-foreground transition-colors"
            >
              {isEs ? 'Cookies' : 'Cookie Policy'}
            </a>
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-ink-foreground transition-colors cursor-pointer"
            >
              {isEs ? 'Preferencias de cookies' : 'Cookie Settings'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
