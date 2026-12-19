import { useState } from 'react';
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from './Icons';
import { ServiceHoverShowcase } from './ServiceHoverShowcase';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import type { FinishChipItem, ServiceItem } from '../data/planpantherData';

interface ServicesSectionProps {
  onBrowseProjects?: () => void;
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
}

export function ServicesSection({
  onBrowseProjects,
  onStartProject,
}: ServicesSectionProps) {
  const { data, ui } = useLanguage();
  const { servicesSection } = data;
  const services = servicesSection.services as ServiceItem[];
  const supportedFinishes = servicesSection.supportedFinishes as FinishChipItem[];
  const [activeIndex, setActiveIndex] = useState(2); // Center on Quantity Takeoffs
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = services.length;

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
    if (service.iconName === 'Radar') {
      onBrowseProjects?.();
    } else {
      onStartProject?.('project');
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-hidden relative"
    >
      {/* Animated Floating Backdrop Shapes (continuous drift + reactive shift on slide change) */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${activeIndex * 18}px, ${activeIndex * -10}px, 0)`,
        }}
        className="pointer-events-none absolute -left-32 top-40 transition-transform duration-700 ease-out"
      >
        <div className="size-[560px] rounded-full bg-[#4F9CF9]/45 animate-float-left" />
      </div>
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${activeIndex * -20}px, ${activeIndex * 12}px, 0)`,
        }}
        className="pointer-events-none absolute -right-28 top-2 transition-transform duration-700 ease-out"
      >
        <div className="size-[580px] rounded-[76px] bg-highlight/85 animate-float-right" />
      </div>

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

      {/* FULL-BLEED Desktop Fanned 5-Card Showcase */}
      <div
        className="hidden md:block relative w-full h-[540px] xl:h-[575px] select-none z-10"
        role="region"
        aria-roledescription="carousel"
        aria-label="PlanPanther estimating services"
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
              onClick={() => !isActive && setActiveIndex(idx)}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
              style={{
                transform: `translate(-50%, 0) translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
                zIndex,
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              className={`absolute left-1/2 top-2 w-[330px] xl:w-[348px] rounded-[28px] bg-card p-4 border transition-all duration-300 ease-out flex flex-col ${
                isActive
                  ? 'border-border shadow-sheet cursor-default'
                  : 'border-border/80 shadow-lg hover:border-primary/40 cursor-pointer'
              }`}
            >
              {/* Static 1:1 Artwork -> Crossfades into 5-Second Interactive Mini Showcase on Hover */}
              <div className="relative w-full aspect-square rounded-[20px] overflow-hidden bg-muted mb-5">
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
              <div className="px-1.5 pb-1.5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="display text-[28px] leading-[1.05] text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-relaxed line-clamp-3">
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
                    {service.iconName === 'Radar' ? ui.browseBids : ui.tryItNow}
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
              onClick={() => setHoveredIndex((prev) => (prev === idx ? null : idx))}
              className="snap-center shrink-0 w-[300px] rounded-[26px] bg-card p-4 border border-border shadow-sheet flex flex-col"
            >
              <div className="relative w-full aspect-square rounded-[20px] overflow-hidden bg-muted mb-4">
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
              <div className="px-1 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="display text-2xl text-foreground mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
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
                    {service.iconName === 'Radar' ? ui.browseBids : ui.tryItNow}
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

      {/* Supported Division 09 Finishes — Cohesive Editorial Material Swatch Cards */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 mt-16 pt-14 border-t border-border relative z-10">
        <AnimatedContent
          distance={40}
          duration={0.7}
          stagger={0.07}
          threshold={0.12}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="eyebrow text-primary block mb-2">
              {servicesSection.finishesEyebrow}
            </span>
            <h3 className="display text-3xl sm:text-4xl md:text-5xl text-foreground">
              {servicesSection.finishesHeadline.split(' ').slice(0, -2).join(' ')}{' '}
              <span className="text-primary">
                {servicesSection.finishesHeadline.split(' ').slice(-2).join(' ')}
              </span>
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onStartProject?.('project')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary hover:underline self-start md:self-auto cursor-pointer"
          >
            <span>{ui.openIntakeSheet}</span>
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </button>
        </AnimatedContent>

        <AnimatedContent
          distance={45}
          duration={0.75}
          stagger={0.04}
          threshold={0.1}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {supportedFinishes.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => onStartProject?.('project')}
              className="group text-left bg-card border border-border rounded-[22px] p-3.5 flex items-center gap-4 hover:border-primary hover:shadow-sheet transition-all cursor-pointer"
            >
              <div className="relative size-20 sm:size-22 shrink-0 rounded-[14px] overflow-hidden bg-muted border border-border/60">
                <img
                  src={chip.image}
                  alt={chip.label}
                  width={240}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-ink/88 text-ink-foreground font-mono text-[9px] font-semibold">
                  {chip.colorVar && (
                    <span
                      className="size-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: chip.colorVar }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{chip.code}</span>
                </span>
              </div>

              <div className="min-w-0 flex-1 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="display text-xl leading-none text-foreground group-hover:text-primary transition-colors truncate">
                    {chip.label}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                    CSI {chip.csiCode}
                  </span>
                </div>
                <p className="text-[13px] text-muted-foreground leading-snug line-clamp-2">
                  {chip.description}
                </p>
              </div>
            </button>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
