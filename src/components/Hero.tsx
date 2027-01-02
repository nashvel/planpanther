import { useEffect, useRef } from 'react';
import { ArrowRightIcon, FileTextIcon, SearchIcon } from './Icons';
// import { ProductShowcase } from './ProductShowcase';
import { OverviewAndWhySection } from './OverviewAndWhySection';
import { MarketplaceDifferenceSection } from './MarketplaceDifferenceSection';
import AnimatedContent from './AnimatedContent';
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
  const { hero } = data;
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
        className="bg-background overflow-x-clip -mt-[4.5rem]"
      >
        <div className="relative lg:h-[min(74vh,680px)]">
          <div className="hero-video-stage relative isolate overflow-hidden lg:absolute lg:inset-0">
            <video
              ref={copyVideoRef}
              className="hero-video-media block aspect-video w-full object-cover object-[center_35%] lg:absolute lg:inset-0 lg:h-full lg:aspect-auto"
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-label={hero.copyVideo.label}
            >
              <source src={hero.copyVideo.src} type="video/mp4" />
            </video>
            <div className="hero-video-scrim pointer-events-none absolute inset-0" />
          </div>
          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-start px-5 py-10 sm:px-8 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[min(74vh,680px)] lg:items-center lg:pt-[4.5rem] lg:pb-10">
            <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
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

              <p className="text-lg text-foreground/80 max-w-2xl leading-relaxed text-pretty">
                {hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {hero.actions.map((action, index) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => runAction(action.id)}
                    className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full text-[15px] font-semibold transition-all cursor-pointer ${
                      index === 0
                        ? 'bg-primary text-primary-foreground shadow-xs hover:opacity-92'
                        : 'glass-button text-foreground hover:text-primary'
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
              className="lg:col-span-4"
            >
              <div className="hero-whats-new-card rounded-[24px] p-5 sm:p-6">
                <div className="mb-3.5 flex items-center gap-2">
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-primary">
                    {hero.whatsNew.label}
                  </p>
                </div>
                <ul className="divide-y divide-border/60 border-t glass-divider">
                  {hero.whatsNew.items.map((item, idx) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => onNavigate(item.href)}
                        className="group -mx-2.5 flex w-[calc(100%+1.25rem)] items-start gap-3 rounded-xl px-2.5 py-3 text-left transition-colors hover:bg-foreground/[0.06] cursor-pointer"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums text-primary shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="min-w-0 flex-1 text-[14.5px] font-medium leading-snug text-foreground group-hover:text-primary transition-colors">
                          {item.label}
                        </span>
                        <ArrowRightIcon
                          className="mt-1 size-3.5 shrink-0 text-foreground/60 transition-all group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>
            </div>
          </div>
        </div>
      </section>

      {/* <ProductShowcase onOpenProject={onOpenProject} /> */}

      <OverviewAndWhySection
        onBrowseProjects={onBrowseProjects}
        onViewPricing={() => (onViewPricing ? onViewPricing() : onNavigate('/pricing'))}
        onOpenProject={onOpenProject}
      />

      <MarketplaceDifferenceSection
        onOpenProject={onOpenProject}
        onBrowseProjects={onBrowseProjects}
      />
    </>
  );
}
