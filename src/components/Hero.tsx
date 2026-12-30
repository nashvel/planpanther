import { useEffect, useRef } from 'react';
import { ArrowRightIcon, FileTextIcon, SearchIcon } from './Icons';
import { ProductShowcase } from './ProductShowcase';
import { UnlockPreviewCard } from './UnlockPreviewCard';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { ParallaxScrolling } from './ui/parallax-scrolling';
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
  const copyVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = copyVideoRef.current;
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
        // Autoplay can be blocked; the first frame still shows.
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
        <ParallaxScrolling
          title={hero.parallax.title}
          backgroundSrc="/assets/hero/parallax-bg.jpg"
          midSrc="/assets/hero/parallax-mid.png"
          foregroundSrc="/assets/hero/parallax-fg.png"
          backgroundAlt={hero.parallax.backgroundAlt}
          midAlt={hero.parallax.midAlt}
          foregroundAlt={hero.parallax.foregroundAlt}
        />
        <div className="relative overflow-hidden">
          <video
            ref={copyVideoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={hero.copyVideo.label}
          >
            <source src={hero.copyVideo.src} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-background/80" />
          <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <AnimatedContent
              trigger="mount"
              distance={28}
              duration={0.7}
              stagger={0.06}
              className="lg:col-span-8 flex flex-col items-start gap-6"
            >
              <h1
                id="hero-heading"
                className="font-sans text-[40px] sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-[-0.035em] text-foreground text-balance max-w-3xl"
              >
                {hero.headline}
              </h1>

              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed text-pretty">
                {hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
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

            <AnimatedContent
              trigger="mount"
              distance={28}
              duration={0.7}
              delay={0.1}
              className="lg:col-span-4 lg:pt-2"
            >
              <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-muted-foreground mb-4">
                {hero.whatsNew.label}
              </p>
              <ul className="border-t border-border">
                {hero.whatsNew.items.map((item) => (
                  <li key={item.label} className="border-b border-border">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.href)}
                      className="w-full py-3.5 text-left text-[15px] leading-snug text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </AnimatedContent>
            </div>
          </div>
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
