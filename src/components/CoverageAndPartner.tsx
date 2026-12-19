import { useState } from 'react';
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import {
  COVERAGE_CITIES,
  COVERAGE_RADII,
  FAQ_ITEMS,
  TESTIMONIALS,
} from '../data/planpantherData';

interface CoverageAndPartnerProps {
  onOpenBidModal: (defaultMode?: 'project' | 'sourcing') => void;
}

export function CoverageAndPartner({ onOpenBidModal }: CoverageAndPartnerProps) {
  const [selectedRadius, setSelectedRadius] = useState<number>(75);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeCoverage =
    COVERAGE_RADII.find((r) => r.miles === selectedRadius) ?? COVERAGE_RADII[1];

  return (
    <section
      id="coverage"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Two-Column Editorial Layout: Left Partner + FAQ, Right Interactive Coverage Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: Overflow Estimating Partner + FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#0074C8] mb-3">
              YOUR ESTIMATING PARTNER
            </p>
            <h2 className="font-display text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18181B]">
              Already have an estimating team?
            </h2>
            <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-[1.6] font-normal text-[#52525B]">
              Send us the projects your estimators don&apos;t have time for. We help
              prepare the information so your team can pursue more opportunities—without
              adding headcount or letting profitable bids slip past deadline.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenBidModal('project')}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-[15px] sm:text-base font-medium text-[#0074C8] hover:text-[#005FA3] cursor-pointer"
              >
                Send an overflow project for review
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Expandable FAQ Accordion */}
            <div id="faq" className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#E4E0D8]">
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#52525B] mb-4">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <div className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] divide-y divide-[#E4E0D8]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[52px] px-4 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors duration-150 cursor-pointer"
                      >
                        <span className="font-display text-[15.5px] sm:text-[17px] font-semibold text-[#18181B]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#0074C8] shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-6 pb-5 pt-1 text-[15px] sm:text-base leading-relaxed text-[#52525B]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Regional Coverage Map */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] overflow-hidden">
            {/* Map Header & Radius Selector */}
            <div className="px-4 sm:px-6 py-5 border-b border-[#E4E0D8] bg-[#FAF9F6]">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div>
                  <p className="text-[11px] sm:text-[12px] font-medium tracking-[0.1em] text-[#0074C8]">
                    REGIONAL COVERAGE · BAY AREA / TRI-VALLEY HUB
                  </p>
                  <h3 className="mt-1 font-display text-[19px] sm:text-xl font-semibold text-[#18181B]">
                    Define your exact bid territory
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-[#52525B]">
                  <MapPin className="w-4 h-4 text-[#0074C8]" aria-hidden="true" />
                  <span>Tri-Valley, CA</span>
                </div>
              </div>

              {/* 50 / 75 / 100 / 150 mi Radius Selector */}
              <div
                className="mt-4 grid grid-cols-4 gap-1.5 p-1 bg-[#F1EEE8] rounded-md"
                role="group"
                aria-label="Select coverage mile radius"
              >
                {COVERAGE_RADII.map((option) => {
                  const isActive = option.miles === selectedRadius;
                  return (
                    <button
                      key={option.miles}
                      type="button"
                      onClick={() => setSelectedRadius(option.miles)}
                      className={`min-h-[44px] py-2 px-1 sm:px-2 rounded-[4px] font-mono tabular-nums text-[13px] sm:text-[14px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0074C8] text-white'
                          : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#FFFFFF]/70'
                      }`}
                    >
                      {option.miles} mi
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Architectural Vector Regional Map */}
            <div className="p-5 bg-[#FCFBF9]">
              <svg
                viewBox="0 0 460 390"
                className="w-full h-auto block select-none"
                role="img"
                aria-label={`Regional commercial bidding coverage map centered on Bay Area Tri-Valley with a ${selectedRadius} mile radius`}
              >
                <defs>
                  <pattern
                    id="map-grid"
                    width="30"
                    height="30"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="#EAE6DD"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>

                {/* Base Drafting Grid */}
                <rect x="0" y="0" width="460" height="390" fill="#FFFFFF" />
                <rect x="0" y="0" width="460" height="390" fill="url(#map-grid)" />

                {/* Simplified Northern California Coastline & San Francisco Bay Water Mass */}
                <path
                  d="M 0,0 L 112,0 L 118,52 L 130,112 L 142,158 L 158,186 L 176,196 L 184,218 L 194,244 L 182,256 L 164,228 L 154,236 L 162,286 L 190,322 L 186,348 L 204,376 L 214,390 L 0,390 Z"
                  fill="#EAF2F8"
                  stroke="#BFD8EC"
                  strokeWidth="1.2"
                />

                {/* Sacramento-San Joaquin River Delta Water Line */}
                <path
                  d="M 176,196 C 202,184 232,182 260,186 C 272,168 278,148 282,126"
                  fill="none"
                  stroke="#BFD8EC"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Major Commercial Highway Corridors (I-5, I-80, I-580, I-680, US-101) */}
                <g stroke="#D6D1C7" strokeWidth="1.1" fill="none" strokeDasharray="3 3">
                  {/* I-80 SF -> Sacramento */}
                  <path d="M 166,218 Q 222,174 282,126 L 348,96" />
                  {/* US-101 Santa Rosa -> SF -> San Jose -> Monterey */}
                  <path d="M 144,128 L 166,218 L 204,260 L 196,332" />
                  {/* I-580 / I-205 / CA-99 Tri-Valley -> Stockton -> Modesto -> Fresno */}
                  <path d="M 184,200 L 220,215 L 288,200 L 300,246 L 344,306" />
                  {/* I-5 North-South Valley */}
                  <path d="M 282,126 L 288,200 L 300,246 L 332,360" />
                </g>

                {/* Reference Concentric Distance Rings */}
                {COVERAGE_RADII.map((ring) => {
                  const isCurrent = ring.miles === selectedRadius;
                  return (
                    <circle
                      key={ring.miles}
                      cx="220"
                      cy="215"
                      r={ring.svgRadius}
                      fill={isCurrent ? '#0074C8' : 'none'}
                      fillOpacity={isCurrent ? 0.1 : 0}
                      stroke={isCurrent ? '#0074C8' : '#D4CFC5'}
                      strokeWidth={isCurrent ? 2 : 1}
                      strokeDasharray={isCurrent ? undefined : '3 4'}
                      style={{ transition: 'all 200ms ease' }}
                    />
                  );
                })}

                {/* Active Radius Callout Label */}
                <g transform={`translate(220, ${215 - activeCoverage.svgRadius - 8})`}>
                  <rect x="-26" y="-11" width="52" height="16" rx="3" fill="#0074C8" />
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#FFFFFF"
                  >
                    {selectedRadius} MI
                  </text>
                </g>

                {/* City Markers — every dot paired with clean non-overlapping label */}
                {COVERAGE_CITIES.map((city) => {
                  const isCovered = city.minRadius <= selectedRadius;
                  return (
                    <g key={city.name}>
                      {city.isHub ? (
                        <>
                          <circle cx={city.x} cy={city.y} r="7" fill="#0074C8" fillOpacity="0.2" />
                          <circle cx={city.x} cy={city.y} r="4" fill="#0074C8" stroke="#FFFFFF" strokeWidth="1.5" />
                        </>
                      ) : (
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r={isCovered ? 3.5 : 2.5}
                          fill={isCovered ? '#18181B' : '#A1A1AA'}
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                      )}
                      <text
                        x={city.x + (city.labelOffsetX ?? 10)}
                        y={city.y + (city.labelOffsetY ?? 4)}
                        textAnchor={city.textAnchor ?? 'start'}
                        fontSize={city.isHub ? '11' : '10'}
                        fontWeight={city.isHub || isCovered ? '600' : '400'}
                        fontFamily="Inter, sans-serif"
                        fill={city.isHub ? '#0074C8' : isCovered ? '#18181B' : '#94A3B8'}
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}

                {/* Pacific Ocean Subtle Label */}
                <text
                  x="26"
                  y="356"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                  letterSpacing="0.14em"
                  fill="#7FA9CA"
                >
                  PACIFIC OCEAN
                </text>
              </svg>
            </div>

            {/* Live Radius Summary Metrics */}
            <div className="px-4 sm:px-6 py-5 border-t border-[#E4E0D8] bg-[#FFFFFF]">
              <dl className="grid grid-cols-3 gap-2 sm:gap-4 pb-4 border-b border-[#E4E0D8]">
                <div>
                  <dt className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.05em] text-[#52525B]">
                    BIDS / MO
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[19px] sm:text-[22px] font-semibold text-[#18181B]">
                    {activeCoverage.activeProjects}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.05em] text-[#52525B]">
                    COUNTIES
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[19px] sm:text-[22px] font-semibold text-[#18181B]">
                    {activeCoverage.counties}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.05em] text-[#52525B]">
                    VERIFIED GCs
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[19px] sm:text-[22px] font-semibold text-[#0074C8]">
                    {activeCoverage.verifiedGcs}+
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[14.5px] sm:text-[15px] leading-relaxed text-[#52525B]">
                {activeCoverage.summary}
              </p>
            </div>

            {/* Padded Markets in Range Footer Strip */}
            <div className="py-3.5 px-4 sm:py-4 sm:px-6 border-t border-[#E4E0D8] bg-[#FAF9F6] text-[14px] sm:text-[15px] leading-relaxed text-[#18181B]">
              <span className="font-medium text-[#52525B]">Markets in range: </span>
              <span>{activeCoverage.coveredMarkets.join(' · ')}</span>
            </div>
          </div>
        </div>

        {/* Compact 3-Column Commercial Flooring Contractor Testimonials Strip */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-14 border-t border-[#E4E0D8]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3 mb-6 sm:mb-8">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#0074C8]">
              CONTRACTOR OUTCOMES · DIVISION 09 TEAMS
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#52525B]">
              Feedback from commercial flooring principals and chief estimators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] p-5 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display tabular-nums text-[15px] font-semibold text-[#0074C8] pb-3.5 border-b border-[#E4E0D8]">
                    {item.metric}
                  </p>
                  <blockquote className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#18181B]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 sm:mt-6 pt-4 border-t border-[#E4E0D8] text-[15px]">
                  <span className="font-display font-semibold text-[#18181B] block">
                    {item.name}
                  </span>
                  <span className="text-[14px] text-[#52525B]">
                    {item.role}, {item.company} · {item.region}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
