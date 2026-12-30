import { useEffect, useRef } from 'react';
import { ArrowRightIcon, FileTextIcon, SearchIcon } from './Icons';
import { ProductShowcase } from './ProductShowcase';
import { UnlockPreviewCard } from './UnlockPreviewCard';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onStartProject: (mode?: 'sourcing' | 'project') => void;
  onViewPricing?: () => void;
  onOpenProject: (code: string) => void;
  onBrowseProjects: () => void;
  onNavigate: (path: string) => void;
}

export function Hero({
  onStartProject,
  onViewPricing,
  onOpenProject,
  onBrowseProjects,
  onNavigate,
}: HeroProps) {
  const { data } = useLanguage();
  const { hero, bottleneck } = data;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => {
      if (media.matches) {
        video.pause();
        video.removeAttribute('autoplay');
        return;
      }
      video.muted = true;
      void video.play().catch(() => {
        // Autoplay can be blocked; the poster frame still shows.
      });
    };
    syncPlayback();
    media.addEventListener('change', syncPlayback);
    return () => media.removeEventListener('change', syncPlayback);
  }, []);

  const runAction = (id: string) => {
    if (id === 'browse') {
      onBrowseProjects();
      return;
    }
    if (id === 'sample') {
      onOpenProject('260001');
      return;
    }
    if (id === 'pricing') {
      if (onViewPricing) onViewPricing();
      else onStartProject('project');
    }
  };

  return (
    <>
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-background overflow-x-clip"
      >
        <h1 id="hero-heading" className="sr-only">
          {hero.headline}
        </h1>
        <div className="hidden mx-auto w-full max-w-7xl px-5 sm:px-8 pt-12 pb-8 lg:pt-16 lg:pb-10">
          <AnimatedContent
            trigger="mount"
            distance={28}
            duration={0.7}
            stagger={0.06}
            className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center"
          >
            <p
              className="font-sans text-[40px] sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-[-0.035em] text-foreground text-balance"
            >
              {hero.headline}
            </p>

            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed text-pretty">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {hero.actions.map((action, index) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => runAction(action.id)}
                  className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full text-[15px] font-semibold transition-colors cursor-pointer ${
                    index === 0
                      ? 'bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground'
                      : 'border border-border bg-card text-foreground hover:border-primary hover:text-primary'
                  }`}
                >
                  {action.id === 'browse' ? (
                    <SearchIcon className="size-4" aria-hidden="true" />
                  ) : action.id === 'sample' ? (
                    <FileTextIcon className="size-4" aria-hidden="true" />
                  ) : (
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  )}
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </AnimatedContent>
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 pt-6 sm:px-8 lg:pt-8">
          <div className="overflow-hidden rounded-[28px] bg-[#0b3d6e]">
            <video
              ref={videoRef}
              className="block aspect-video w-full object-contain"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={hero.video.label}
            >
              <source src={hero.video.src} type="video/mp4" />
            </video>
          </div>
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 py-8 lg:py-10">
          <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-muted-foreground mb-4">
            {hero.whatsNew.label}
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {hero.whatsNew.items.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.href)}
                  className="h-full w-full rounded-2xl border border-border bg-card px-4 py-3.5 text-left text-[15px] leading-snug text-muted-foreground hover:border-primary hover:text-foreground transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProductShowcase onOpenProject={onOpenProject} />

      <section
        id="sample-lead"
        aria-labelledby="sample-lead-heading"
        className="bg-card border-y border-border py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <AnimatedContent
              distance={40}
              duration={0.75}
              stagger={0.07}
              threshold={0.12}
              className="lg:col-span-6 flex flex-col items-start gap-5"
            >
              <span className="eyebrow text-primary">{hero.sampleDisplay.eyebrow}</span>
              <h2
                id="sample-lead-heading"
                className="display text-4xl sm:text-5xl text-foreground text-balance"
              >
                <RisingInk text={hero.sampleDisplay.headline} maxLift={10} radius={130} />
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty max-w-xl">
                {hero.sampleDisplay.description}
              </p>
              <ul className="flex flex-col gap-3">
                {hero.checks.map((item) => (
                  <li key={item} className="text-[15px] text-foreground leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedContent>

            <AnimatedContent
              distance={40}
              duration={0.8}
              delay={0.08}
              threshold={0.12}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <UnlockPreviewCard
                onOpenProject={onOpenProject}
                onBrowseProjects={onBrowseProjects}
              />
            </AnimatedContent>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="bottleneck-heading"
        className="bg-card py-16 lg:py-24 border-b border-border overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <AnimatedContent
            distance={50}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12"
          >
            <div className="lg:col-span-6">
              <span className="eyebrow text-primary block mb-2">{bottleneck.eyebrow}</span>
              <h2
                id="bottleneck-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground text-balance"
              >
                <RisingInk text={bottleneck.headline} maxLift={10} radius={130} />
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                {bottleneck.description}
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>
    </>
  );
}
