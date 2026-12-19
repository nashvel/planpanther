import { Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BidRequestModal } from './BidRequestModal';

interface FinalCtaFooterProps {
  requestMode: 'sourcing' | 'project';
}

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'What you get', href: '#deliverables' },
  { label: 'FAQ', href: '#faq' },
];

export function FinalCtaFooter({ requestMode }: FinalCtaFooterProps) {
  return (
    <>
      {/* 9. Start a project (ink): phone block + quote form sheet */}
      <section
        id="start"
        aria-labelledby="start-heading"
        className="bg-ink bg-grid-ink text-ink-foreground border-b border-ink-border py-16 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-12 items-start">
          <div className="flex flex-col gap-8">
            <div>
              <p className="eyebrow text-primary-bright">Start a project</p>
              <h2 id="start-heading" className="mt-4 display text-5xl sm:text-6xl text-ink-foreground">
                Tell us what you bid.
              </h2>
              <p className="mt-4 text-lg text-ink-muted leading-relaxed">
                Send over an active drawing set for a single takeoff, or set your
                territory and Division 09 finishes for ongoing project sourcing.
              </p>
            </div>

            {/* Bordered Phone Block on Ink */}
            <a
              href="tel:+19162497668"
              className="group block rounded-lg border border-ink-border hover:border-primary-bright bg-ink p-6 transition-colors"
            >
              <p className="eyebrow text-primary-bright">Prefer to talk?</p>
              <div className="mt-3 flex items-center gap-3.5">
                <Phone
                  className="size-8 text-primary-bright shrink-0"
                  aria-hidden="true"
                />
                <span className="display text-4xl sm:text-5xl text-ink-foreground tabular-nums">
                  (916) 249-7668
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-muted">
                Direct estimating desk · Mon–Fri, Pacific Time
              </p>
            </a>
          </div>

          {/* White Quote Form Sheet */}
          <BidRequestModal initialMode={requestMode} />
        </div>
      </section>

      {/* 10. Footer (ink) */}
      <footer className="bg-ink text-ink-foreground py-12">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <a href="#hero" aria-label="PlanPanther Top" className="shrink-0">
              <BrandLogo variant="dark" size="footer" />
            </a>
            <span className="font-mono text-xs text-ink-muted">
              planpanther.pro · Division 09 Commercial Flooring Estimating
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-ink-muted"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary-bright transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="tel:+19162497668"
            className="inline-flex items-center gap-2 font-mono tabular-nums text-sm font-medium text-ink-foreground hover:text-primary-bright transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="size-4 text-primary-bright" aria-hidden="true" />
            (916) 249-7668
          </a>
        </div>
      </footer>
    </>
  );
}
