import { useState } from 'react';
import { MapPinIcon, PlusIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import BlurHighlight from './BlurHighlight';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import type { ServiceHub } from '../data/planpantherData';

export function CoverageAndPartner() {
  const { lang, data } = useLanguage();
  const { serviceAreaSection, faqSection } = data;
  const serviceAreaHighlights =
    lang === 'es'
      ? ['Norte de California, el Valle Central y el Sur de California', 'mínimo de 75 millas']
      : ['Northern California, the Central Valley, and Southern California', 'minimum 75-mile radius'];
  const hubs = serviceAreaSection.hubs as ServiceHub[];
  const faqItems = faqSection.items;
  const [selectedHubName, setSelectedHubName] = useState<string>('Sacramento');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedHub = hubs.find((h) => h.name === selectedHubName) ?? hubs[0];
  const regions = [
    { key: 'NorCal', label: lang === 'es' ? 'Norte de CA' : 'NorCal', cities: 'Bay Area · Sacramento · Tri-Valley' },
    { key: 'Central Valley', label: lang === 'es' ? 'Valle Central' : 'Central Valley', cities: 'Stockton · Fresno · Modesto' },
    { key: 'SoCal', label: lang === 'es' ? 'Sur de CA' : 'SoCal', cities: 'LA / OC · Inland Empire · San Diego' },
  ];

  return (
    <>
      {/* 7. Service Area (Light #F8FAFD) */}
      <section
        id="service-area"
        aria-labelledby="service-area-heading"
        className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
            <AnimatedContent
              distance={50}
              duration={0.75}
              stagger={0.08}
              threshold={0.12}
              className="col-span-12 lg:col-span-5 flex flex-col gap-6"
            >
              <div>
                <span className="eyebrow text-primary block mb-2">
                  {serviceAreaSection.eyebrow}
                </span>
                <h2
                  id="service-area-heading"
                  className="display text-4xl sm:text-5xl md:text-[52px] text-foreground mb-4"
                >
                  <RisingInk text={serviceAreaSection.headline} maxLift={10} radius={130} />
                </h2>
                <BlurHighlight
                  text={serviceAreaSection.description}
                  highlights={serviceAreaHighlights}
                  className="text-lg text-muted-foreground leading-relaxed text-pretty"
                />
              </div>

              {/* 3-Region Statewide California Summary Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {regions.map((reg) => {
                  const isActiveRegion = selectedHub.region === reg.key;
                  return (
                    <div
                      key={reg.key}
                      className={`rounded-lg border px-3 py-2.5 transition-colors ${
                        isActiveRegion
                          ? 'border-primary bg-accent/50'
                          : 'border-border bg-card'
                      }`}
                    >
                      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-primary">
                        {reg.label}
                      </div>
                      <div className="text-[11.5px] text-muted-foreground leading-snug mt-0.5">
                        {reg.cities}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <span className="eyebrow text-muted-foreground block mb-2.5">
                  {serviceAreaSection.hubsEyebrow}
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Active bid hubs">
                  {hubs.map((hub) => {
                    const active = hub.name === selectedHub.name;
                    return (
                      <button
                        key={hub.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedHubName(hub.name)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-primary bg-accent text-accent-foreground font-semibold'
                            : 'border-border bg-card text-foreground hover:border-primary'
                        }`}
                      >
                        <MapPinIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{hub.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </AnimatedContent>

            <AnimatedContent
              distance={60}
              duration={0.85}
              delay={0.1}
              threshold={0.12}
              className="col-span-12 lg:col-span-7"
            >
              <div className="relative pt-24 sm:pt-28 pb-16 lg:pb-0 lg:pr-36">
                <div className="bg-card border border-border rounded-lg p-4 sm:p-5 shadow-sheet">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-border">
                    <span className="eyebrow text-muted-foreground">
                      {serviceAreaSection.mapHeaderLabel}
                    </span>
                    <span className="text-xs font-semibold text-primary tabular-nums" aria-live="polite">
                      {selectedHub.name} · {selectedHub.distance}
                    </span>
                  </div>

                  <div className="relative rounded-md">
                    <svg
                      viewBox="0 0 640 430"
                      className="w-full h-auto block select-none overflow-visible"
                      role="img"
                      aria-label="California floor-coatings coverage map illustrating statewide NorCal, Central Valley, and SoCal regions with a minimum 75-mile saved-search radius"
                    >
                      <defs>
                        {/* Organic hand-drawn pen wobble filter */}
                        <filter id="handDrawn" x="-15%" y="-15%" width="130%" height="130%">
                          <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.032"
                            numOctaves="2"
                            seed="7"
                            result="noise"
                          />
                          <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale="2"
                            xChannelSelector="R"
                            yChannelSelector="G"
                          />
                        </filter>

                        {/* Clip ONLY the architectural CA map & rings to the crisp 640x430 rectangle */}
                        <clipPath id="mapClip">
                          <rect x="0" y="0" width="640" height="430" rx="4" />
                        </clipPath>

                        <pattern id="caDraftGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" strokeWidth="0.6" strokeOpacity="0.45" />
                        </pattern>
                      </defs>

                      {/* Custom Architectural Statewide California SVG Map */}
                      <g clipPath="url(#mapClip)">
                        {/* Drafting paper canvas + grid */}
                        <rect x="0" y="0" width="640" height="430" fill="#F4F8FC" />
                        <rect x="0" y="0" width="640" height="430" fill="url(#caDraftGrid)" />

                        {/* Subtle Pacific Ocean label */}
                        <text
                          x="96"
                          y="316"
                          fontFamily="'IBM Plex Mono', monospace"
                          fontSize="9.5"
                          letterSpacing="0.18em"
                          fill="#64748B"
                          fillOpacity="0.55"
                          transform="rotate(-24 96 316)"
                        >
                          PACIFIC OCEAN
                        </text>

                        {/* Statewide California Silhouette */}
                        <path
                          d="M 214 26 L 340 26 L 340 132 L 490 318 L 486 356 L 474 398 L 414 402 L 398 370 L 380 342 L 344 334 L 316 322 L 296 292 L 270 256 L 238 220 L 216 184 L 204 148 L 194 106 L 198 62 Z"
                          fill="#FFFFFF"
                          stroke="#07101A"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />

                        {/* Subtle Regional Tints (NorCal / Central Valley / SoCal) */}
                        <path
                          d="M 214 26 L 340 26 L 340 132 L 368 168 L 222 204 L 204 148 L 194 106 L 198 62 Z"
                          fill="#0071B6"
                          fillOpacity={selectedHub.region === 'NorCal' ? '0.12' : '0.05'}
                          pointerEvents="none"
                        />
                        <path
                          d="M 222 204 L 368 168 L 434 250 L 296 292 L 270 256 L 238 220 Z"
                          fill="#4BAEED"
                          fillOpacity={selectedHub.region === 'Central Valley' ? '0.16' : '0.06'}
                          pointerEvents="none"
                        />
                        <path
                          d="M 296 292 L 434 250 L 490 318 L 486 356 L 474 398 L 414 402 L 398 370 L 380 342 L 344 334 L 316 322 Z"
                          fill="#F4C430"
                          fillOpacity={selectedHub.region === 'SoCal' ? '0.18' : '0.07'}
                          pointerEvents="none"
                        />

                        {/* Architectural Corridor Lines (I-5 / US-101 / I-80) */}
                        <g fill="none" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 4" pointerEvents="none">
                          <path d="M 268 42 L 274 142 L 286 174 L 334 236 L 392 334 L 424 384" />
                          <path d="M 218 176 L 244 202 L 314 294 L 392 334" />
                          <path d="M 218 176 L 274 142 L 340 120" />
                        </g>

                        {/* Region Labels */}
                        <g fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#465463" letterSpacing="0.08em" pointerEvents="none">
                          <text x="242" y="88">NORCAL</text>
                          <text x="304" y="210">CENTRAL VALLEY</text>
                          <text x="394" y="308">SOCAL</text>
                        </g>

                        {/* Dynamic Hand-Drawn 75+ MI Saved-Search Radius Ring centered on Selected Hub */}
                        <g filter="url(#handDrawn)" pointerEvents="none">
                          <circle
                            cx={selectedHub.x}
                            cy={selectedHub.y}
                            r="68"
                            fill="#0071B6"
                            fillOpacity="0.08"
                            stroke="#0071B6"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <circle
                            cx={selectedHub.x}
                            cy={selectedHub.y}
                            r="36"
                            fill="none"
                            stroke="#0071B6"
                            strokeWidth="1.2"
                            strokeOpacity="0.45"
                            strokeDasharray="5 5"
                          />
                        </g>

                        {/* 75+ MI minimum radius tag anchored above active hub ring */}
                        <g transform={`translate(${selectedHub.x}, ${Math.max(24, selectedHub.y - 68)})`} pointerEvents="none">
                          <rect
                            x="-32"
                            y="-10"
                            width="64"
                            height="19"
                            rx="2"
                            fill="#FFFFFF"
                            stroke="#0071B6"
                            strokeWidth="1.1"
                          />
                          <text
                            x="0"
                            y="3"
                            textAnchor="middle"
                            fontFamily="'IBM Plex Mono', monospace"
                            fontSize="10"
                            fontWeight="600"
                            fill="#0071B6"
                          >
                            75+ MI
                          </text>
                        </g>

                        {/* Interactive Hub Pins on Statewide California */}
                        <g fontFamily="'IBM Plex Mono', monospace" fontSize="10.5">
                          {hubs.map((hub) => {
                            const active = hub.name === selectedHub.name;
                            return (
                              <g
                                key={hub.name}
                                transform={`translate(${hub.x}, ${hub.y})`}
                                role="button"
                                tabIndex={0}
                                aria-label={`${hub.name}, ${hub.distance}`}
                                onClick={() => setSelectedHubName(hub.name)}
                                onKeyDown={(e) =>
                                  (e.key === 'Enter' || e.key === ' ') &&
                                  (e.preventDefault(), setSelectedHubName(hub.name))
                                }
                                className="cursor-pointer"
                              >
                                {active ? (
                                  <>
                                    <circle
                                      r="8"
                                      fill="#0071B6"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.4"
                                    />
                                    <circle r="2.8" fill="#FEF08A" />
                                  </>
                                ) : (
                                  <circle
                                    r="4.5"
                                    fill="#FFFFFF"
                                    stroke="#0071B6"
                                    strokeWidth="2"
                                  />
                                )}

                                {active && (
                                  <g transform={`translate(${hub.labelX}, ${hub.labelY - 12})`}>
                                    <rect
                                      x={hub.textAnchor === 'end' ? -116 : 0}
                                      y="-10"
                                      width="116"
                                      height="20"
                                      rx="3"
                                      fill="#07101A"
                                      fillOpacity="0.92"
                                    />
                                    <text
                                      x={hub.textAnchor === 'end' ? -58 : 58}
                                      y="3.5"
                                      textAnchor="middle"
                                      fill="#F2F6F9"
                                      fontSize="9.5"
                                      fontWeight="600"
                                    >
                                      {hub.name.toUpperCase()}
                                    </text>
                                  </g>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      </g>

                      {/* Crisp 1px map border */}
                      <rect
                        x="0"
                        y="0"
                        width="640"
                        height="430"
                        rx="4"
                        fill="none"
                        stroke="#D3DCE4"
                        strokeWidth="1.2"
                        pointerEvents="none"
                      />

                      {/* OUTSIDE CALLOUT #1 (Completely ABOVE the card on #F8FAFD with generous clearance) */}
                      <g pointerEvents="none">
                        <text
                          x="368"
                          y="-168"
                          fontFamily="'Caveat', cursive"
                          fontSize="26"
                          fontWeight="700"
                          fill="#07101A"
                        >
                          {serviceAreaSection.radiusNoteLine1}
                        </text>
                        <text
                          x="368"
                          y="-142"
                          fontFamily="'Caveat', cursive"
                          fontSize="26"
                          fontWeight="700"
                          fill="#0071B6"
                        >
                          {serviceAreaSection.radiusNoteLine2}
                        </text>
                        {/* Hand-drawn underline + sweeping curved arrow arching cleanly down over the card border onto the 100-mi circle */}
                        <g
                          filter="url(#handDrawn)"
                          fill="none"
                          stroke="#0071B6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M 370 -136 Q 453 -139 542 -135" strokeWidth="2" strokeOpacity="0.55" />
                          <path d="M 448 -132 C 464 -52 456 22 432 70" strokeWidth="2.6" />
                          <path d="M 426 56 L 430 72 L 445 66" strokeWidth="2.6" />
                        </g>
                      </g>

                      {/* OUTSIDE CALLOUT #2 (Desktop: Completely RIGHT of the card on #F8FAFD) */}
                      <g pointerEvents="none" className="hidden lg:block">
                        <text
                          x="682"
                          y="186"
                          fontFamily="'Caveat', cursive"
                          fontSize="27"
                          fontWeight="700"
                          fill="#07101A"
                        >
                          {serviceAreaSection.shopNoteLine1}
                        </text>
                        <text
                          x="682"
                          y="212"
                          fontFamily="'Caveat', cursive"
                          fontSize="27"
                          fontWeight="700"
                          fill="#07101A"
                        >
                          {serviceAreaSection.shopNoteLine2}
                        </text>
                        <text
                          x="682"
                          y="233"
                          fontFamily="'IBM Plex Mono', monospace"
                          fontSize="11"
                          fontWeight="500"
                          fill="#465463"
                        >
                          {serviceAreaSection.shopNoteSub}
                        </text>
                        {/* Hand-drawn curved arrow crossing left over the card border straight to the shop pin (330.4, 210.2) */}
                        <g
                          filter="url(#handDrawn)"
                          fill="none"
                          stroke="#07101A"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M 676 198 C 580 184 456 190 348 208" strokeWidth="2.5" />
                          <path d="M 360 199 L 346 209 L 362 215" strokeWidth="2.5" />
                        </g>
                      </g>

                      {/* OUTSIDE CALLOUT #2 (Mobile/Tablet: Completely BELOW the card on #F8FAFD) */}
                      <g pointerEvents="none" className="lg:hidden">
                        <text
                          x="36"
                          y="512"
                          fontFamily="'Caveat', cursive"
                          fontSize="26"
                          fontWeight="700"
                          fill="#07101A"
                        >
                          {serviceAreaSection.shopNoteLine1} {serviceAreaSection.shopNoteLine2}
                        </text>
                        <text
                          x="36"
                          y="532"
                          fontFamily="'IBM Plex Mono', monospace"
                          fontSize="11"
                          fontWeight="500"
                          fill="#465463"
                        >
                          {serviceAreaSection.shopNoteSub}
                        </text>
                        <g
                          filter="url(#handDrawn)"
                          fill="none"
                          stroke="#07101A"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M 218 504 C 294 478 330 385 330 228" strokeWidth="2.5" />
                          <path d="M 321 240 L 330 225 L 339 240" strokeWidth="2.5" />
                        </g>
                      </g>
                    </svg>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                    <span>{serviceAreaSection.mapFooterLeft}</span>
                    <span>{serviceAreaSection.mapFooterRight}</span>
                  </div>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 8. FAQ (White Background) */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-card py-16 lg:py-24 border-b border-border scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-10 lg:gap-12 items-start">
            <AnimatedContent
              distance={48}
              duration={0.75}
              stagger={0.07}
              threshold={0.12}
              className="col-span-12 lg:col-span-5"
            >
              <span className="eyebrow text-primary block mb-2">{faqSection.eyebrow}</span>
              <h2
                id="faq-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground mb-4"
              >
                <RisingInk text={faqSection.headline} maxLift={10} radius={130} />
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {faqSection.description}
              </p>
            </AnimatedContent>

            <AnimatedContent
              distance={55}
              duration={0.8}
              delay={0.08}
              threshold={0.12}
              className="col-span-12 lg:col-span-7 min-h-[460px] sm:min-h-[440px] lg:min-h-[430px]"
            >
              <div className="border-t border-b border-border divide-y divide-border">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-6">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left flex items-center justify-between gap-4 text-xl font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <PlusIcon
                          className={`size-5 text-primary shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="pt-4 pr-8 text-base text-muted-foreground leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>
    </>
  );
}
