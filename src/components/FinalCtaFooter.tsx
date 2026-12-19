import { BrandLogo } from './BrandLogo';
import { BidRequestModal } from './BidRequestModal';
import { SITE_DATA } from '../data/planpantherData';

interface FinalCtaFooterProps {
  requestMode: 'sourcing' | 'project';
}

export function FinalCtaFooter({ requestMode }: FinalCtaFooterProps) {
  const { startSection, site } = SITE_DATA;

  return (
    <>
      {/* 9. Start a project (Dark Ink with Spokesperson Pose 3 on Left) */}
      <section
        id="start"
        aria-labelledby="start-heading"
        className="bg-ink text-ink-foreground py-16 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Copy + Cutout Model (Pose 3) + Phone Card */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="eyebrow text-primary-bright block mb-2">
                  {startSection.eyebrow}
                </span>
                <h2
                  id="start-heading"
                  className="display text-4xl sm:text-5xl md:text-[52px] text-ink-foreground mb-4"
                >
                  {startSection.headline}
                </h2>
                <p className="text-lg text-ink-muted leading-relaxed text-pretty">
                  {startSection.description}
                </p>
              </div>

              {/* Cutout Estimator Model (Pose 3 on dark ink) */}
              <div className="flex justify-center lg:justify-start">
                <img
                  src={startSection.spokesperson.src}
                  alt={startSection.spokesperson.alt}
                  width={startSection.spokesperson.width}
                  height={startSection.spokesperson.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[290px] h-auto block select-none"
                />
              </div>

              {/* Bordered "Prefer to talk?" Phone Card */}
              <div className="bg-ink-surface border border-ink-border border-t-2 border-t-primary-bright rounded-lg p-8 flex flex-col gap-2">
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
                  className="display text-4xl sm:text-5xl md:text-[60px] text-primary-bright hover:text-ink-foreground transition-colors tabular-nums"
                >
                  {site.phoneDisplay}
                </a>
                <p className="text-sm text-ink-muted">{site.deskHours}</p>
              </div>
            </div>

            {/* Right Column: Lifted White Quote Form Sheet */}
            <div className="col-span-12 lg:col-span-7">
              <BidRequestModal initialMode={requestMode} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Dark Ink Footer */}
      <footer className="bg-ink border-t border-ink-border py-8">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <a href="#hero" aria-label={`${site.name} Top`} className="shrink-0">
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
    </>
  );
}
