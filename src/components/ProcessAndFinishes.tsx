import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';

interface ProcessAndFinishesProps {
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
  onBrowseProjects?: () => void;
  onViewPricing?: () => void;
}

export function ProcessAndFinishes({
  onStartProject,
  onBrowseProjects,
  onViewPricing,
}: ProcessAndFinishesProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const { processSection } = data;
  const steps = processSection.steps;

  const [activeIdx, setActiveIdx] = useState(0);
  const stepVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = stepVideoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      return;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  const stepActions = [
    {
      cta: isEs ? 'Explorar tienda' : 'Open store',
      run: () => (onBrowseProjects ? onBrowseProjects() : onStartProject?.('sourcing')),
    },
    {
      cta: isEs ? 'Ver planes' : 'Compare plans',
      run: () => (onViewPricing ? onViewPricing() : onBrowseProjects?.()),
    },
    {
      cta: isEs ? 'Ver paquetes listos' : 'Browse ready bids',
      run: () => (onBrowseProjects ? onBrowseProjects() : onStartProject?.('sourcing')),
    },
    {
      cta: isEs ? 'Guardar búsqueda' : 'Save search',
      run: () => (onStartProject ? onStartProject('sourcing') : onBrowseProjects?.()),
    },
  ];

  const activeStep = steps[activeIdx] ?? steps[0];
  const activeAction = stepActions[activeIdx] ?? stepActions[0];

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Full-Width Header Bar */}
        <AnimatedContent
          distance={28}
          duration={0.7}
          threshold={0.12}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12"
        >
          <SectionTitle
            index="05"
            sectionId="how-it-works"
            headingId="process-heading"
            label={isEs ? 'Cómo funciona' : 'How it works'}
          />

          <button
            type="button"
            onClick={() => (onBrowseProjects ? onBrowseProjects() : onStartProject?.('sourcing'))}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer self-start sm:self-end"
          >
            <span>{processSection.primaryCta}</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </AnimatedContent>

        {/* Full-Width 2-Zone Simple Layout: Looping CA Map Video (Left) + Open 4-Step Hairline Sequence (Right) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Full-Bleed Continuous CA Map Video Stage */}
          <AnimatedContent
            distance={32}
            duration={0.75}
            threshold={0.1}
            className="xl:col-span-5"
          >
            <div className="relative h-full min-h-[360px] sm:min-h-[440px] w-full overflow-hidden rounded-[22px] border border-border/80 bg-[#E6F3FC]">
              <video
                ref={stepVideoRef}
                src="/assets/marketplace/step1_ca_leads.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                width={720}
                height={1280}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
              />

              <div
                aria-hidden="true"
                className="step1-video-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[56%]"
              />

              {activeStep && (
                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <span className="font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-primary tabular-nums">
                        {isEs ? `Paso ${activeStep.number}` : `Step ${activeStep.number}`}
                      </span>
                      <p className="mt-1 text-[20px] sm:text-[22px] font-bold leading-snug tracking-[-0.02em] text-foreground">
                        {activeStep.title}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={activeAction.run}
                      aria-label={activeAction.cta}
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs hover:opacity-92 transition-opacity cursor-pointer"
                    >
                      <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </AnimatedContent>

          {/* Right Open 4-Step Hairline Sequence (Zero Nested Boxes, Zero Curly Braces) */}
          <AnimatedContent
            distance={32}
            duration={0.75}
            threshold={0.1}
            className="xl:col-span-7 flex flex-col justify-between border-y border-border divide-y divide-border"
          >
            {steps.map((step, idx) => {
              const isActive = activeIdx === idx;
              const meta = stepActions[idx] ?? stepActions[0];
              return (
                <button
                  key={step.number}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => {
                    setActiveIdx(idx);
                    meta.run();
                  }}
                  className={`group w-full flex-1 grid grid-cols-[44px_minmax(0,1fr)] sm:grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 py-6 sm:py-7 px-3 sm:px-5 text-left transition-colors cursor-pointer ${
                    isActive ? 'bg-muted/35' : 'hover:bg-muted/25'
                  }`}
                >
                  <span
                    className={`font-mono text-[20px] sm:text-[24px] font-bold tracking-[-0.03em] tabular-nums transition-colors ${
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground/60 group-hover:text-foreground'
                    }`}
                  >
                    {step.number}
                  </span>

                  <div className="min-w-0">
                    <h3
                      className={`text-[19px] sm:text-[21px] font-semibold leading-snug tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-foreground' : 'text-foreground/90 group-hover:text-foreground'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground text-pretty max-w-2xl">
                      {step.description}
                    </p>
                  </div>

                  <span
                    className={`hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'text-primary translate-x-0 opacity-100'
                        : 'text-muted-foreground opacity-70 group-hover:text-primary group-hover:opacity-100'
                    }`}
                  >
                    <span>{meta.cta}</span>
                    <ArrowRightIcon
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
