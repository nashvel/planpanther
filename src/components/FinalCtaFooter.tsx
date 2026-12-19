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
                <span className="eyebrow text-primary-bright block mb-2">START A PROJECT</span>
                <h2
                  id="start-heading"
                  className="display text-4xl sm:text-5xl md:text-[52px] text-ink-foreground mb-4"
                >
                  TELL US WHAT YOU BID.
                </h2>
                <p className="text-lg text-ink-muted leading-relaxed text-pretty">
                  Upload a set of architectural plans for a fast Division 09 takeoff, or
                  tell us your territory and let us source qualified commercial bids for
                  your bench.
                </p>
              </div>

              {/* Cutout Estimator Model (Pose 3 on dark ink) */}
              <div className="flex justify-center lg:justify-start">
                <img
                  src="/assets/spokesperson/spokesperson_contact.png"
                  alt="PlanPanther estimator holding a phone and gesturing toward the project intake form"
                  width={797}
                  height={969}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[290px] h-auto block select-none"
                />
              </div>

              {/* Bordered "Prefer to talk?" Phone Card */}
              <div className="bg-ink-surface border border-ink-border border-t-2 border-t-primary-bright rounded-lg p-8 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-ink-muted">PREFER TO TALK?</span>
                  <span className="eyebrow text-primary-bright">DIRECT DESK</span>
                </div>
                <a
                  href="tel:+19162497668"
                  className="display text-4xl sm:text-5xl md:text-[60px] text-primary-bright hover:text-ink-foreground transition-colors tabular-nums"
                >
                  (916) 249-7668
                </a>
                <p className="text-sm text-ink-muted">
                  Direct estimator desk · Mon–Fri 7:00 AM – 5:30 PM PT
                </p>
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
            <a href="#hero" aria-label="PlanPanther Top" className="shrink-0">
              <BrandLogo variant="dark" size="footer" />
            </a>
            <span className="eyebrow text-ink-muted">
              COMMERCIAL FLOORING ESTIMATING
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-ink-muted"
          >
            {FOOTER_LINKS.map((link) => (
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
            href="tel:+19162497668"
            className="font-mono text-[13px] text-primary-bright hover:text-ink-foreground transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            (916) 249-7668
          </a>
        </div>
      </footer>
    </>
  );
}
