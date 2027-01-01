import { useState } from 'react';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Cube3dIcon,
  FileTextIcon,
  LayersIcon,
  RulerIcon,
} from './Icons';
import { ServiceHoverShowcase } from './ServiceHoverShowcase';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';
import type { FinishChipItem, ServiceItem } from '../data/planpantherData';

interface ServicesSectionProps {
  onBrowseProjects?: () => void;
  onBrowseScope?: (scopeCode: string) => void;
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
}

const SCOPE_ICONS: Record<string, typeof LayersIcon> = {
  EPX: LayersIcon,
  UC: RulerIcon,
  PC: Cube3dIcon,
  SC: FileTextIcon,
};

export function ServicesSection({
  onBrowseProjects,
  onBrowseScope,
  onStartProject,
}: ServicesSectionProps) {
  const { lang, data, ui } = useLanguage();
  const { servicesSection } = data;
  const services = servicesSection.services as ServiceItem[];
  const supportedFinishes = servicesSection.supportedFinishes as FinishChipItem[];
  const [activeIndex, setActiveIndex] = useState(1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = services.length;
  const isEs = lang === 'es';

  const step = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + total) % total);
  };

  const getSignedOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleCardAction = (service: ServiceItem) => {
    if (service.subscriberOnly) {
      onStartProject?.('project');
    } else {
      onBrowseProjects?.();
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-x-clip relative"
    >
      {/* Centered Header */}
      <AnimatedContent
        distance={50}
        duration={0.75}
        stagger={0.08}
        threshold={0.12}
        className="mx-auto w-full max-w-4xl px-5 sm:px-8 text-center relative z-10 mb-10 lg:mb-14"
      >
        <span className="eyebrow text-primary block mb-3">{servicesSection.eyebrow}</span>
        <h2
          id="services-heading"
          className="display text-5xl sm:text-6xl md:text-7xl text-foreground text-balance"
        >
          <RisingInk
            text={servicesSection.headline.split(' ').slice(0, -2).join(' ')}
            maxLift={12}
            radius={145}
          />{' '}
          <span className="text-primary">
            <RisingInk
              text={servicesSection.headline.split(' ').slice(-2).join(' ')}
              maxLift={12}
              radius={145}
            />
          </span>
        </h2>
      </AnimatedContent>

      {/* Unified 2-Column Comparison Split (flattened, no nested boxes) */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 mb-12 lg:mb-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border overflow-hidden rounded-[24px] border border-border bg-card">
          <div className="p-6 sm:p-7 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                {servicesSection.comparisonCompetitors}
              </span>
              <span className="text-[12px] font-medium text-muted-foreground">
                {servicesSection.comparisonCompetitorTag}
              </span>
            </div>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              {servicesSection.comparisonCompetitorPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="font-mono text-[13px] leading-5 text-muted-foreground/70 shrink-0" aria-hidden="true">-</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-muted/45 p-6 sm:p-7 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-primary">
                {BRAND.name}
              </span>
              <span className="rounded-md bg-primary/12 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                {servicesSection.comparisonUsTag}
              </span>
            </div>
            <ul className="flex flex-col gap-2.5 text-sm text-foreground font-medium">
              {servicesSection.comparisonUsPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircleIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* FULL-BLEED Desktop Fanned 5-Card Showcase */}
      <div
        className="hidden md:block relative w-full h-[540px] xl:h-[575px] select-none z-10"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${BRAND.name} marketplace and subscriber services`}
      >
        {services.map((service, idx) => {
          const offset = getSignedOffset(idx);
          const absOffset = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = absOffset <= 2;
          const isPlaying = hoveredIndex === idx;

          const translateX = offset * 370;
          const translateY = absOffset === 0 ? 0 : absOffset === 1 ? 24 : 78;
          const rotate = offset * 5.5;
          const zIndex = 30 - absOffset * 10;

          return (
            <article
              key={service.index}
              tabIndex={!isActive && isVisible ? 0 : undefined}
              onClick={() => !isActive && setActiveIndex(idx)}
              onKeyDown={(e) => {
                if (!isActive && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
              style={{
                transform: `translate(-50%, 0) translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
                zIndex,
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              aria-label={!isActive ? `Focus ${service.title}` : undefined}
              className={`liquid-glass-card absolute left-1/2 top-2 w-[330px] xl:w-[348px] rounded-[28px] p-4 transition-all duration-300 ease-out flex flex-col overflow-hidden ${
                isActive ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              {/* Static 1:1 Artwork -> Crossfades into 5-Second Interactive Mini Showcase on Hover */}
              <div className="relative z-10 w-full aspect-square rounded-[20px] overflow-hidden bg-white/40 ring-1 ring-white/60 mb-5">
                <img
                  src={service.image}
                  alt={service.title}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block"
                />
                {isPlaying && (
                  <ServiceHoverShowcase
                    iconName={service.iconName}
                    accentBg={service.accentBg}
                  />
                )}
              </div>

              {/* Clean, Uncluttered Card Copy */}
              <div className="relative z-10 px-1.5 pb-1.5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  {service.subscriberOnly && (
                    <span className="inline-flex items-center px-2 py-0.5 mb-2 rounded-md bg-primary/12 text-primary text-[11px] font-semibold">
                      {isEs ? 'Solo suscriptores' : 'Subscribers only'}
                    </span>
                  )}
                  <h3 className="display text-[28px] leading-[1.05] text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[15px] text-foreground/75 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardAction(service);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors self-start cursor-pointer"
                >
                  <span>
                    {service.subscriberOnly ? ui.tryItNow : ui.browseBids}
                  </span>
                  <ArrowRightIcon className="size-3.5 text-primary" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile Horizontal Swipeable Card Strip */}
      <div className="md:hidden relative z-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-5">
        {services.map((service, idx) => {
          const isPlaying = hoveredIndex === idx;
          return (
            <article
              key={service.index}
              className="liquid-glass-card relative snap-center shrink-0 w-[300px] rounded-[26px] p-4 flex flex-col overflow-hidden"
            >
              <button
                type="button"
                aria-pressed={isPlaying}
                aria-label={`Preview ${service.title}`}
                onClick={() => setHoveredIndex((prev) => (prev === idx ? null : idx))}
                className="relative z-10 w-full aspect-square rounded-[20px] overflow-hidden bg-white/40 ring-1 ring-white/60 mb-4 block cursor-pointer"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block"
                />
                {isPlaying && (
                  <ServiceHoverShowcase
                    iconName={service.iconName}
                    accentBg={service.accentBg}
                  />
                )}
              </button>
              <div className="relative z-10 px-1 flex-1 flex flex-col justify-between gap-4">
                <div>
                  {service.subscriberOnly && (
                    <span className="inline-flex items-center px-2 py-0.5 mb-2 rounded-md bg-primary/12 text-primary text-[11px] font-semibold">
                      {isEs ? 'Solo suscriptores' : 'Subscribers only'}
                    </span>
                  )}
                  <h3 className="display text-2xl text-foreground mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardAction(service);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary self-start cursor-pointer"
                >
                  <span>
                    {service.subscriberOnly ? ui.tryItNow : ui.browseBids}
                  </span>
                  <ArrowRightIcon className="size-3.5 text-primary" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Centered < > Circular Controls */}
      <div className="hidden md:flex items-center justify-center gap-3 mt-4 relative z-10">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous service"
          className="size-12 rounded-full border border-border bg-card/90 text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors shadow-xs cursor-pointer"
        >
          <ChevronLeftIcon className="size-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next service"
          className="size-12 rounded-full border border-border bg-card/90 text-foreground hover:border-primary hover:text-primary flex items-center justify-center transition-colors shadow-xs cursor-pointer"
        >
          <ChevronRightIcon className="size-5" aria-hidden="true" />
        </button>
      </div>

      {/* Launch Trade Scope: Borderless Centered Editorial Columns */}
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 mt-20 pt-16 border-t border-border relative z-10">
        <AnimatedContent
          distance={32}
          duration={0.7}
          threshold={0.12}
          className="text-center max-w-2xl mx-auto"
        >
          <h3 className="text-[30px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground text-balance">
            {isEs
              ? 'Cuatro alcances de recubrimientos en California'
              : 'Four core California floor-coating scopes'}
          </h3>
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[14px] font-medium text-muted-foreground">
            <button
              type="button"
              onClick={() => onBrowseProjects?.()}
              className="inline-flex min-h-10 items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
            >
              <span>{isEs ? 'Explorar tienda CA' : 'Browse CA store'}</span>
              <ChevronRightIcon className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onStartProject?.('sourcing')}
              className="inline-flex min-h-10 items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
            >
              <span>{isEs ? 'Guardar búsqueda semanal' : 'Save weekly search'}</span>
              <ChevronRightIcon className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={36}
          duration={0.75}
          stagger={0.05}
          threshold={0.1}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-9 gap-y-10"
        >
          {supportedFinishes.map((chip) => {
            const ScopeIcon = SCOPE_ICONS[chip.code] ?? LayersIcon;
            return (
              <div key={chip.code} className="flex flex-col items-start text-left">
                <div className="flex items-center gap-2.5">
                  <ScopeIcon className="size-6 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium text-muted-foreground">
                    CSI {chip.csiCode}
                  </span>
                </div>

                <h4 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-foreground">
                  {chip.label}
                </h4>

                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {chip.description}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onBrowseScope ? onBrowseScope(chip.code) : onBrowseProjects?.()
                  }
                  className="mt-4 inline-flex min-h-10 items-center gap-1 text-[13.5px] font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  <span>
                    {isEs ? `Ver leads de ${chip.label}` : `Browse ${chip.label} leads`}
                  </span>
                  <ChevronRightIcon className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
