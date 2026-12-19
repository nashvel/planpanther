import { useState } from 'react';
import { MapPin, Phone, Plus } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_HUBS } from '../data/planpantherData';

export function CoverageAndPartner() {
  const [selectedHubName, setSelectedHubName] = useState<string>('Tri-Valley');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedHub =
    SERVICE_HUBS.find((h) => h.name === selectedHubName) ?? SERVICE_HUBS[0];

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
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="eyebrow text-primary block mb-2">SERVICE AREA</span>
                <h2
                  id="service-area-heading"
                  className="display text-4xl sm:text-5xl md:text-[52px] text-foreground mb-4"
                >
                  YOUR RADIUS. YOUR TERRITORY.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  We track commercial plan rooms across Northern and Central California—so
                  you only see projects inside the driving radius your crews actually cover.
                </p>
              </div>

              <div>
                <span className="eyebrow text-muted-foreground block mb-2.5">
                  ACTIVE BID HUBS (CLICK TO HIGHLIGHT)
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Active bid hubs">
                  {SERVICE_HUBS.map((hub) => {
                    const active = hub.name === selectedHub.name;
                    return (
                      <button
                        key={hub.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedHubName(hub.name)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border font-mono text-[13px] transition-colors cursor-pointer ${
                          active
                            ? 'border-primary bg-accent text-accent-foreground'
                            : 'border-border bg-card text-foreground hover:border-primary'
                        }`}
                      >
                        <MapPin className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{hub.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-border">
                  <span className="eyebrow text-muted-foreground">
                    TERRITORY COVERAGE DIAGRAM // NORCAL
                  </span>
                  <span className="font-mono text-[13px] text-primary tabular-nums" aria-live="polite">
                    HUB: {selectedHub.name.toUpperCase()} ({selectedHub.distance})
                  </span>
                </div>

                <svg
                  viewBox="0 0 640 420"
                  className="w-full h-auto block select-none"
                  role="img"
                  aria-label="Architectural radius diagram showing 50, 100, and 150 mile coverage rings around Northern California hubs"
                >
                  <defs>
                    <pattern id="radGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#0071B6" strokeWidth="0.6" strokeOpacity="0.12" />
                    </pattern>
                  </defs>
                  <rect width="640" height="420" fill="url(#radGrid)" />
                  <line x1="240" y1="16" x2="240" y2="404" stroke="#D3DCE4" strokeWidth="1" />
                  <line x1="20" y1="210" x2="620" y2="210" stroke="#D3DCE4" strokeWidth="1" />

                  <circle cx="240" cy="210" r="70" fill="#0071B6" fillOpacity="0.04" stroke="#0071B6" strokeWidth="1.2" strokeDasharray="5 5" />
                  <circle cx="240" cy="210" r="135" fill="none" stroke="#0071B6" strokeWidth="1.2" strokeDasharray="5 5" />
                  <circle cx="240" cy="210" r="200" fill="none" stroke="#465463" strokeWidth="1" strokeDasharray="6 6" />

                  <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500" fill="#0071B6">
                    <rect x="246" y="132" width="42" height="16" rx="2" fill="#F8FAFD" />
                    <text x="267" y="143" textAnchor="middle">50 MI</text>
                    <rect x="246" y="67" width="48" height="16" rx="2" fill="#F8FAFD" />
                    <text x="270" y="78" textAnchor="middle">100 MI</text>
                    <rect x="246" y="4" width="48" height="16" rx="2" fill="#F8FAFD" />
                    <text x="270" y="15" textAnchor="middle" fill="#465463">150 MI</text>
                  </g>

                  <g fontFamily="IBM Plex Mono, monospace" fontSize="11">
                    {SERVICE_HUBS.map((hub) => {
                      const active = hub.name === selectedHub.name;
                      return (
                        <g
                          key={hub.name}
                          transform={`translate(${hub.x}, ${hub.y})`}
                          role="button"
                          tabIndex={0}
                          aria-label={`${hub.name}, ${hub.distance}`}
                          onClick={() => setSelectedHubName(hub.name)}
                          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSelectedHubName(hub.name))}
                          className="cursor-pointer"
                        >
                          <circle
                            r={active ? 7 : 5}
                            fill={active ? '#0071B6' : '#FFFFFF'}
                            stroke={active ? '#FFFFFF' : '#0071B6'}
                            strokeWidth="2"
                          />
                          <text
                            x={hub.labelX}
                            y={hub.labelY}
                            textAnchor={hub.textAnchor}
                            fill={active ? '#0B121A' : '#465463'}
                            fontWeight={active ? '600' : '500'}
                          >
                            {hub.name.toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>
            </div>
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
            <div className="col-span-12 lg:col-span-5">
              <span className="eyebrow text-primary block mb-2">FAQ</span>
              <h2
                id="faq-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground mb-4"
              >
                STRAIGHT ANSWERS BEFORE YOU BID.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                Everything commercial flooring contractors ask before sending their first
                set of plans.
              </p>
              <a
                href="tel:+19162497668"
                className="inline-flex items-center gap-2 font-mono text-[13px] text-primary hover:underline tabular-nums"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>Questions? Call (916) 249-7668</span>
              </a>
            </div>

            <div className="col-span-12 lg:col-span-7 border-t border-b border-border divide-y divide-border">
              {FAQ_ITEMS.map((item, idx) => {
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
                      <Plus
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
          </div>
        </div>
      </section>
    </>
  );
}
