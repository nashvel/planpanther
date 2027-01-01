import { useEffect, useRef } from 'react';
import {
  CheckCircleIcon,
  ChevronRightIcon,
  FileTextIcon,
  RadarIcon,
  RulerIcon,
} from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';

interface MarketplaceDifferenceSectionProps {
  onOpenProject: (code: string) => void;
  onBrowseProjects: () => void;
}

export function MarketplaceDifferenceSection({
  onOpenProject,
  onBrowseProjects,
}: MarketplaceDifferenceSectionProps) {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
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

  const handleHoverEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browsers block unmuted autoplay before first user gesture; keep looping muted.
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  };

  const handleHoverLeave = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillars = isEs
    ? [
        {
          id: 'leads',
          icon: RadarIcon,
          label: 'Leads gratuitos en California por alcance y condado',
          onClick: onBrowseProjects,
        },
        {
          id: 'takeoff',
          icon: RulerIcon,
          label: 'Planos medidos y reporte de recubrimientos PDF',
          onClick: () => scrollToSection('deliverables'),
        },
        {
          id: 'specs',
          icon: FileTextIcon,
          label: 'Resumen de especificaciones y postores confirmados',
          onClick: () => onOpenProject('260001'),
        },
        {
          id: 'permanent',
          icon: CheckCircleIcon,
          label: 'Acceso permanente con adendas y postores gratis',
          onClick: () => scrollToSection('how-it-works'),
        },
      ]
    : [
        {
          id: 'leads',
          icon: RadarIcon,
          label: 'Free California leads by trade & county',
          onClick: onBrowseProjects,
        },
        {
          id: 'takeoff',
          icon: RulerIcon,
          label: 'Measured SF plans & coatings report PDF',
          onClick: () => scrollToSection('deliverables'),
        },
        {
          id: 'specs',
          icon: FileTextIcon,
          label: 'Spec summary & confirmed GC bidders',
          onClick: () => onOpenProject('260001'),
        },
        {
          id: 'permanent',
          icon: CheckCircleIcon,
          label: 'Permanent access with free addenda updates',
          onClick: () => scrollToSection('how-it-works'),
        },
      ];

  return (
    <section
      id="marketplace-difference"
      aria-labelledby="bottleneck-heading"
      className="bg-background py-16 lg:py-24 border-y border-border scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <AnimatedContent
            distance={36}
            duration={0.7}
            stagger={0.06}
            threshold={0.12}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <SectionTitle
              index="01"
              sectionId="marketplace-difference"
              label={isEs ? 'La diferencia del marketplace' : 'The marketplace difference'}
              className="mb-4"
            />
            <h2
              id="bottleneck-heading"
              className="text-[32px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground text-balance"
            >
              <RisingInk
                text={
                  isEs
                    ? 'Deja de pagar por listados sin medir'
                    : 'Stop paying for unmeasured listings'
                }
                maxLift={7}
                radius={120}
              />
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground max-w-[430px] text-pretty">
              {isEs
                ? 'PlanPanther publica leads gratis de recubrimientos en California y entrega paquetes medidos listos para cotizar.'
                : 'PlanPanther publishes free California floor-coatings leads up front and delivers measured packages ready to price.'}
            </p>

            <ul className="mt-6 flex flex-col gap-2.5 items-start">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.id}>
                    <button
                      type="button"
                      onClick={pillar.onClick}
                      className="group inline-flex min-h-10 items-center gap-3 text-left text-[15px] transition-colors cursor-pointer"
                    >
                      <Icon
                        className="size-[18px] shrink-0 text-primary/80 transition-colors group-hover:text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-foreground/85 underline underline-offset-4 decoration-foreground/30 transition-colors group-hover:text-foreground group-hover:decoration-primary">
                        {pillar.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={onBrowseProjects}
              className="mt-7 inline-flex min-h-11 items-center gap-1 text-[14.5px] font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <span>{isEs ? 'Explorar tienda en California' : 'Browse California store'}</span>
              <ChevronRightIcon className="size-4" aria-hidden="true" />
            </button>
          </AnimatedContent>

          {/* Right Video Showcase Frame */}
          <AnimatedContent
            distance={40}
            duration={0.75}
            delay={0.08}
            threshold={0.1}
            className="lg:col-span-7"
          >
            <div className="rounded-[28px] border border-border bg-card p-3 sm:p-4 shadow-xs">
              <div
                onMouseEnter={handleHoverEnter}
                onMouseLeave={handleHoverLeave}
                onClick={handleHoverEnter}
                className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-muted"
              >
                <video
                  ref={videoRef}
                  src="/assets/marketplace/marketplace_difference.mp4"
                  poster="/assets/marketplace/scope_cold_storage_epoxy.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  width={1280}
                  height={720}
                  aria-label={
                    isEs
                      ? 'Video de demostración: planos sin medir transformados en paquetes medidos de recubrimientos en California'
                      : 'Product reel: unmeasured blueprints transformed into bid-ready California floor-coatings packages'
                  }
                  className="h-full w-full object-cover block"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 text-[12.5px] text-muted-foreground">
                <span>
                  {isEs
                    ? 'De planos sin medir a paquetes listos para cotizar en California'
                    : 'From unmeasured plan sets to bid-ready California takeoff packages'}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenProject('260001')}
                  className="inline-flex min-h-9 items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
                >
                  <span>{isEs ? 'Ver paquete #260001' : 'View sample #260001'}</span>
                  <ChevronRightIcon className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
