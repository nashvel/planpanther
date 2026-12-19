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
      ? ['Norte y Centro de California', 'radio que cubren tus cuadrillas']
      : ['Northern and Central California', 'driving radius your crews actually cover'];
  const hubs = serviceAreaSection.hubs as ServiceHub[];
  const faqItems = faqSection.items;
  const [selectedHubName, setSelectedHubName] = useState<string>('Tri-Valley');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedHub = hubs.find((h) => h.name === selectedHubName) ?? hubs[0];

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
                      aria-label="Real Northern California map with hand-drawn 100-mile coverage circle centered on Livermore Tri-Valley shop location and outside hand-drawn callout notes"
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

                        {/* Clip ONLY the map image & rings to the crisp 640x430 rectangle */}
                        <clipPath id="mapClip">
                          <rect x="0" y="0" width="640" height="430" rx="4" />
                        </clipPath>
                      </defs>

                      {/* Crisp, clear Real Northern & Central California Map */}
                      <g clipPath="url(#mapClip)">
                        <image
                          href={serviceAreaSection.mapImage}
                          x="0"
                          y="0"
                          width="640"
                          height="430"
                          preserveAspectRatio="xMidYMid slice"
                        />

                        {/* Hand-drawn 100-mile & 50-mile marker circles centered on Livermore/Tri-Valley (330.4, 210.2) */}
                        <g filter="url(#handDrawn)" pointerEvents="none">
                          {/* Ultra-light tint so map text stays crystal clear */}
                          <circle
                            cx="330.4"
                            cy="210.2"
                            r="166"
                            fill="#0071B6"
                            fillOpacity="0.05"
                          />

                          {/* Subtle inner 50-mile dashed ring */}
                          <circle
                            cx="330.4"
                            cy="210.2"
                            r="83"
                            fill="none"
                            stroke="#0071B6"
                            strokeWidth="1.35"
                            strokeOpacity="0.4"
                            strokeDasharray="6 6"
                            strokeLinecap="round"
                          />

                          {/* Primary 100-mile hand-drawn felt-tip marker loop */}
                          <path
                            d="M 338 44 C 434 48 498 118 496 212 C 494 308 420 378 326 376 C 232 374 162 302 164 208 C 166 114 238 42 336 44 C 356 44.5 374 47 388 52"
                            fill="none"
                            stroke="#0071B6"
                            strokeWidth="4.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M 326 45 C 234 47 166 118 165 210 C 164 300 236 373 330 375 C 424 377 495 304 495 210 C 495 122 430 50 340 45"
                            fill="none"
                            stroke="#005B94"
                            strokeWidth="1.5"
                            strokeOpacity="0.4"
                            strokeLinecap="round"
                          />
                        </g>

                        {/* 100 MI tag on top of circle */}
                        <g transform="translate(330, 44)" pointerEvents="none">
                          <rect
                            x="-30"
                            y="-10"
                            width="60"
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
                            100 MI
                          </text>
                        </g>

                        {/* Interactive Hub Pins on Real Geographic Locations */}
                        <g fontFamily="'IBM Plex Mono', monospace" fontSize="10.5">
                          {hubs.map((hub) => {
                            const active = hub.name === selectedHub.name;
                            const isShop = hub.name === 'Tri-Valley';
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
                                {active && (
                                  <path
                                    filter="url(#handDrawn)"
                                    d="M -14 -2 C -14 -12 0 -15 9 -11 C 16 -7 16 7 8 12 C -2 16 -14 10 -14 -2 Z"
                                    fill="#0071B6"
                                    fillOpacity="0.16"
                                    stroke="#0071B6"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                  />
                                )}

                                {isShop ? (
                                  <>
                                    <circle
                                      r="8.5"
                                      fill="#0071B6"
                                      stroke="#FFFFFF"
                                      strokeWidth="2.5"
                                    />
                                    <circle r="3" fill="#FFFFFF" />
                                  </>
                                ) : (
                                  <circle
                                    r={active ? 6.5 : 4.5}
                                    fill={active ? '#0071B6' : '#FFFFFF'}
                                    stroke={active ? '#FFFFFF' : '#0071B6'}
                                    strokeWidth="2"
                                  />
                                )}

                                {active && !isShop && (
                                  <g transform={`translate(${hub.labelX}, ${hub.labelY - 14})`}>
                                    <rect
                                      x={hub.textAnchor === 'end' ? -112 : 0}
                                      y="-10"
                                      width="112"
                                      height="20"
                                      rx="3"
                                      fill="#07101A"
                                      fillOpacity="0.92"
                                    />
                                    <text
                                      x={hub.textAnchor === 'end' ? -56 : 56}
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
