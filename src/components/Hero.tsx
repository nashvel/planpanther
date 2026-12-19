import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenBidModal: (defaultMode?: 'project' | 'sourcing') => void;
}

const HERO_PILLARS = [
  {
    code: '01 / PROJECT SOURCING',
    label: 'Commercial projects in your area',
    href: '#services',
  },
  {
    code: '02 / QUANTITY TAKEOFFS',
    label: 'Measured, organized, and clear',
    href: '#takeoff',
  },
  {
    code: '03 / BID CUTSHEETS & GCs',
    label: 'Specs and verified bidder lists',
    href: '#deliverables',
  },
];

export function Hero({ onOpenBidModal }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      className="relative bg-slate-hero text-white overflow-hidden border-b border-white/10"
    >
      {/* Background Editorial Photograph + Directional Scrim */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_estimator_blueprints_1797646852164.jpg"
            alt="Commercial flooring estimator measuring architectural floorplan blueprints at a drafting table"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[72%_28%] sm:object-[68%_24%] opacity-90"
          />
        ) : (
          /* Fallback crisp architectural grid on dark slate if image unavailable */
          <div className="w-full h-full bg-slate-hero">
            <svg
              className="w-full h-full opacity-15"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="#38A3FF"
                    strokeWidth="0.75"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
          </div>
        )}

        {/* Smooth left-to-right directional dark scrim for high-contrast typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0B131E 0%, #0B131E 35%, rgba(11,19,30,0.9) 52%, rgba(11,19,30,0.45) 74%, rgba(11,19,30,0.22) 100%)',
          }}
        />
        {/* Mobile vertical readability scrim */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,19,30,0.88) 0%, rgba(11,19,30,0.72) 55%, rgba(11,19,30,0.92) 100%)',
          }}
        />
        {/* Bottom blend into pinned value bar */}
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,19,30,0) 0%, rgba(11,19,30,0.92) 100%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-14 pb-14 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="max-w-[680px]">
          <p className="text-[12px] sm:text-[13px] tracking-[0.12em] font-medium text-slate-300 mb-5 sm:mb-6">
            PLANPANTHER · FOR COMMERCIAL FLOORING CONTRACTORS
          </p>

          <h1 className="font-display font-semibold text-[34px] sm:text-5xl lg:text-[64px] leading-[1.06] tracking-[-0.025em] text-white">
            <span className="block">More opportunities.</span>
            <span className="block">Less groundwork.</span>
            <span className="block text-accent-hero">Smarter bids.</span>
          </h1>

          <p className="mt-5 sm:mt-7 text-base sm:text-lg leading-relaxed font-normal text-slate-200 max-w-[560px]">
            We find it, spec it, and measure it. Get the project information you need to
            focus on preparing your next bid.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenBidModal('sourcing')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-hover text-primary-foreground text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero focus-visible:ring-offset-2 focus-visible:ring-offset-slate-hero"
            >
              Request Project Sourcing
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#takeoff"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/30 hover:border-white/60 text-white text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-hero"
            >
              Inspect Sample Takeoff
              <ArrowDown className="w-4 h-4 text-accent-hero" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-7 sm:mt-9 text-[14px] sm:text-[15px] leading-relaxed font-normal text-slate-200">
            Project sourcing <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
            All floor finishes <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
            Detailed takeoffs
          </p>
        </div>
      </div>

      {/* Pinned Bottom 3-Column Value Bar */}
      <div className="relative border-t border-white/15 bg-[#0B131E]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/12">
            {HERO_PILLARS.map((pillar) => (
              <a
                key={pillar.code}
                href={pillar.href}
                className="group relative py-4 sm:py-6 md:px-7 first:md:pl-0 last:md:pr-0 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors duration-150"
              >
                <span
                  className="hidden md:block absolute top-0 inset-x-0 h-[2px] bg-[#38A3FF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-mono tabular-nums text-xs font-medium tracking-[0.08em] text-[#38A3FF]">
                    {pillar.code}
                  </span>
                  <span className="mt-1 sm:mt-1.5 block text-[15px] sm:text-base font-medium text-white">
                    {pillar.label}
                  </span>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-400 group-hover:text-[#38A3FF] transition-colors duration-150 shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
