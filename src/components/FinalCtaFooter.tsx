import { ArrowUpRight, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FinalCtaFooterProps {
  onOpenBidModal: (defaultMode?: 'project' | 'sourcing') => void;
}

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Sample Takeoff', href: '#takeoff' },
  { label: 'Deliverables', href: '#deliverables' },
  { label: 'Process', href: '#process' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'FAQ', href: '#faq' },
];

export function FinalCtaFooter({ onOpenBidModal }: FinalCtaFooterProps) {
  return (
    <div id="contact">
      {/* Solid Deep Navy Final CTA Banner (#092D45) with Architectural Floorplan Linework */}
      <section className="relative bg-[#092D45] text-white overflow-hidden">
        {/* Subtle Architectural CAD Floorplan Linework on Right */}
        <svg
          className="pointer-events-none select-none absolute right-0 top-0 h-full w-auto max-w-[58%] opacity-100 hidden md:block"
          viewBox="0 0 640 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <g stroke="rgba(255,255,255,0.11)" strokeWidth="1">
            {/* Outer architectural perimeter */}
            <rect x="70" y="28" width="530" height="284" />
            <rect x="86" y="44" width="498" height="252" />
            {/* Structural Grid Lines */}
            <line x1="210" y1="12" x2="210" y2="328" strokeDasharray="4 4" />
            <line x1="360" y1="12" x2="360" y2="328" strokeDasharray="4 4" />
            <line x1="490" y1="12" x2="490" y2="328" strokeDasharray="4 4" />
            <line x1="50" y1="150" x2="620" y2="150" strokeDasharray="4 4" />
            <line x1="50" y1="204" x2="620" y2="204" strokeDasharray="4 4" />
            {/* Interior partitions */}
            <line x1="86" y1="150" x2="584" y2="150" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <line x1="86" y1="204" x2="584" y2="204" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <line x1="264" y1="44" x2="264" y2="150" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <line x1="428" y1="44" x2="428" y2="150" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <line x1="312" y1="204" x2="312" y2="296" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            {/* Door swing arcs */}
            <path d="M 180 150 A 26 26 0 0 1 206 124" />
            <line x1="180" y1="150" x2="180" y2="124" />
            <path d="M 380 204 A 24 24 0 0 0 404 228" />
            <line x1="380" y1="204" x2="380" y2="228" />
            {/* Cobalt subtle highlight rectangle */}
            <rect
              x="428"
              y="44"
              width="156"
              height="106"
              fill="rgba(56,163,255,0.06)"
              stroke="rgba(56,163,255,0.28)"
            />
          </g>
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <div className="max-w-[640px]">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#38A3FF] mb-3.5 sm:mb-4">
              LET&apos;S GET TO WORK
            </p>
            <h2 className="font-display text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.15] text-white">
              Your next opportunity starts here.
            </h2>
            <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-[1.6] font-normal text-slate-200">
              Tell us about the projects you want to bid on.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onOpenBidModal('project')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#FFFFFF] hover:bg-[#F7F5F0] text-[#092D45] text-[15px] font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Submit a Project
                <ArrowUpRight className="w-4 h-4 text-[#0074C8]" aria-hidden="true" />
              </button>

              <a
                href="tel:+19162497668"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/30 hover:border-white/60 text-white tabular-nums text-[15px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#38A3FF]" aria-hidden="true" />
                (916) 249-7668
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="bg-[#FFFFFF] border-t border-[#E4E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <a href="#hero" aria-label="PlanPanther Top">
              <BrandLogo variant="light" size="footer" />
            </a>
            <span className="text-[14px] sm:text-[15px] text-[#52525B]">
              PlanPanther · planpanther.pro
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-medium text-[#52525B]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#18181B] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="tel:+19162497668"
            className="inline-flex items-center gap-2 tabular-nums text-[15px] font-medium text-[#18181B] hover:text-[#0074C8] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[#0074C8] md:hidden" aria-hidden="true" />
            (916) 249-7668
          </a>
        </div>
      </footer>
    </div>
  );
}
