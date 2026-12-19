import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_HUBS } from '../data/planpantherData';

export function CoverageAndPartner() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 7. Service Area: hub chips + radius diagram */}
      <section
        id="service-area"
        aria-labelledby="service-area-heading"
        className="bg-background border-b border-border py-16 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 items-center">
          <div>
            <p className="eyebrow text-primary">Service area</p>
            <h2 id="service-area-heading" className="mt-4 display text-5xl sm:text-6xl text-foreground">
              Your radius. <span className="text-primary">Your territory.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Define the exact mile radius and commercial markets you travel to. We track
              active Division 09 solicitations inside your footprint so every project in
              your inbox is one your crew can actually mobilize for.
            </p>

            {/* Hub Chips */}
            <div className="mt-8">
              <p className="eyebrow text-muted-foreground">Active Northern California hubs</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SERVICE_HUBS.map((hub) => (
                  <li
                    key={hub.name}
                    className="inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2 text-sm font-medium text-foreground"
                  >
                    <MapPin className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>{hub.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service Area Radius Diagram on .bg-grid */}
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-3">
              <span className="eyebrow text-primary">Territory radius diagram</span>
              <span className="font-mono text-xs text-muted-foreground">50 · 100 · 150 MI</span>
            </div>
            <div className="p-5 bg-background bg-grid">
              <svg
                viewBox="0 0 440 360"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Service area radius diagram showing three concentric dashed coverage rings and regional commercial hubs"
              >
                {/* Three Dashed Radius Rings */}
                {[
                  { r: 150, label: '150 MI' },
                  { r: 105, label: '100 MI' },
                  { r: 60, label: '50 MI' },
                ].map((ring) => (
                  <g key={ring.label}>
                    <circle
                      cx="220"
                      cy="185"
                      r={ring.r}
                      fill="oklch(0.53 0.14 245 / 5%)"
                      stroke="oklch(0.53 0.14 245 / 50%)"
                      strokeWidth="1.25"
                      strokeDasharray="5 5"
                    />
                    <text
                      x="220"
                      y={185 - ring.r - 5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="var(--font-mono)"
                      fill="var(--primary)"
                    >
                      {ring.label}
                    </text>
                  </g>
                ))}

                {/* Crosshair Axis Lines */}
                <line
                  x1="40"
                  y1="185"
                  x2="400"
                  y2="185"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="220"
                  y1="20"
                  x2="220"
                  y2="345"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* Hub Dots (r=5, primary with card-colored 2px stroke) + 12px semibold labels */}
                {SERVICE_HUBS.map((hub) => {
                  const isLeft = hub.x < 185;
                  return (
                    <g key={hub.name}>
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r="5"
                        fill="var(--primary)"
                        stroke="var(--card)"
                        strokeWidth="2"
                      />
                      <text
                        x={hub.x + (isLeft ? -9 : 9)}
                        y={hub.y + 4}
                        textAnchor={isLeft ? 'end' : 'start'}
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-sans)"
                        fill="var(--foreground)"
                        stroke="var(--background)"
                        strokeWidth="3"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {hub.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ (card background): asymmetric 2-col accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="bg-card border-b border-border py-16 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-10 lg:gap-12 items-start">
          <div>
            <p className="eyebrow text-primary">FAQ</p>
            <h2 id="faq-heading" className="mt-4 display text-5xl sm:text-6xl text-foreground">
              Common questions.
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Straight answers on scope, deliverables, turnaround, and working with your
              existing estimators.
            </p>
          </div>

          <div className="border-t border-border divide-y divide-border">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 text-lg font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`size-5 text-primary shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-base text-muted-foreground leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
