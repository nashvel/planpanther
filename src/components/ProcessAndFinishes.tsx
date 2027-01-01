import { useEffect, useRef } from 'react';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LayersIcon,
  RulerIcon,
} from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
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
  const [featuredStep, ...secondarySteps] = processSection.steps;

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

  const handleOpenStep1 = () => {
    if (onBrowseProjects) {
      onBrowseProjects();
    } else {
      onStartProject?.('sourcing');
    }
  };

  const secondaryMeta = [
    {
      icon: LayersIcon,
      tag: isEs ? '{ PASO 02 }' : '{ STEP 02 }',
      action: () => (onViewPricing ? onViewPricing() : onBrowseProjects?.()),
    },
    {
      icon: RulerIcon,
      tag: isEs ? '{ PASO 03 }' : '{ STEP 03 }',
      action: () => (onBrowseProjects ? onBrowseProjects() : onStartProject?.('sourcing')),
    },
    {
      icon: CheckCircleIcon,
      tag: isEs ? '{ PASO 04 }' : '{ STEP 04 }',
      action: () => (onStartProject ? onStartProject('sourcing') : onBrowseProjects?.()),
    },
  ];

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
        <AnimatedContent
          distance={36}
          duration={0.75}
          threshold={0.12}
          className="rounded-[32px] border border-border/75 bg-card px-6 py-11 sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-xs"
        >
          <div className="text-center mb-9 sm:mb-11">
            <SectionTitle
              index="03"
              sectionId="how-it-works"
              align="center"
              label={isEs ? 'Cómo funciona' : 'How it works'}
              className="mb-4"
            />
            <h2
              id="process-heading"
              className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-foreground"
            >
              <RisingInk
                text={
                  isEs
                    ? 'Cuatro pasos del lead gratis a la oferta'
                    : 'Four steps from free lead to bid'
                }
                maxLift={7}
                radius={120}
              />
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
            {/* Left Featured Google-Style Full-Bleed Video Card (Step 01) */}
            {featuredStep && (
              <button
                type="button"
                onClick={handleOpenStep1}
                className="group relative flex min-h-[380px] sm:min-h-[430px] flex-col justify-between overflow-hidden rounded-[28px] border border-primary/20 bg-[#E6F3FC] text-left cursor-pointer"
              >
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
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />

                {/* Smooth theme-aware bottom readability scrim */}
                <div
                  aria-hidden="true"
                  className="step1-video-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[62%]"
                />

                {/* Top Step Pill */}
                <div className="relative z-10 p-5 sm:p-6">
                  <span className="glass-control-pill inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-foreground">
                    {isEs ? 'Paso 01' : 'Step 01'}
                  </span>
                </div>

                {/* Bottom-Anchored Editorial Typography */}
                <div className="relative z-10 mt-auto p-6 sm:p-8 pt-12">
                  <h3 className="text-[24px] sm:text-[27px] font-semibold leading-tight tracking-[-0.025em] text-foreground">
                    {featuredStep.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-foreground/85 max-w-[40ch]">
                    {featuredStep.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-primary">
                    <span>{processSection.primaryCta}</span>
                    <ArrowRightIcon
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            )}

            {/* Right Stacked Cards (Steps 02–04) */}
            <div className="flex flex-col gap-4">
              {secondarySteps.map((step, idx) => {
                const meta = secondaryMeta[idx] ?? secondaryMeta[0];
                const Icon = meta.icon;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={meta.action}
                    className="group flex flex-1 items-center justify-between gap-5 rounded-[24px] border border-transparent bg-muted/70 px-6 py-5 sm:px-7 sm:py-6 text-left transition-colors hover:border-border hover:bg-muted cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[11.5px] font-medium text-primary block mb-1.5">
                        {meta.tag}
                      </span>
                      <h3 className="text-[18px] sm:text-[20px] font-semibold leading-snug tracking-[-0.02em] text-foreground group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>

                    <div className="flex size-[78px] sm:size-[86px] shrink-0 items-center justify-center rounded-[20px] bg-primary/[0.14] text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-8" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
