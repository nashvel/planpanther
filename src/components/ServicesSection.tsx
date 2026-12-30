import { ArrowRightIcon, CheckCircleIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';
import type { FinishChipItem } from '../data/planpantherData';

interface ServicesSectionProps {
  onBrowseProjects?: () => void;
}

export function ServicesSection({ onBrowseProjects }: ServicesSectionProps) {
  const { data, ui } = useLanguage();
  const { servicesSection } = data;
  const supportedFinishes = servicesSection.supportedFinishes as FinishChipItem[];

  return (
    <>
      <section
        id="comparison"
        aria-labelledby="comparison-heading"
        className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-x-clip"
      >
        <AnimatedContent
          distance={50}
          duration={0.75}
          stagger={0.08}
          threshold={0.12}
          className="mx-auto w-full max-w-4xl px-5 sm:px-8 text-center mb-10 lg:mb-12"
        >
          <span className="eyebrow text-primary block mb-3">{servicesSection.comparisonEyebrow}</span>
          <h2
            id="comparison-heading"
            className="display text-4xl sm:text-5xl md:text-6xl text-foreground text-balance"
          >
            <RisingInk text={servicesSection.comparisonHeadline} maxLift={12} radius={145} />
          </h2>
        </AnimatedContent>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sheet">
            <div className="rounded-xl border border-border bg-background/70 p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {servicesSection.comparisonCompetitors}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-muted text-muted-foreground font-mono text-[10px] font-semibold uppercase tracking-[0.06em]">
                  {servicesSection.comparisonCompetitorTag}
                </span>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {servicesSection.comparisonCompetitorPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1.5 rounded-full bg-muted-foreground/50 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-primary/35 bg-accent/35 p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
                  {BRAND.name}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-primary text-primary-foreground font-mono text-[10px] font-semibold uppercase tracking-[0.06em]">
                  {servicesSection.comparisonUsTag}
                </span>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-foreground font-medium">
                {servicesSection.comparisonUsPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircleIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="scopes"
        aria-labelledby="scopes-heading"
        className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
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
              <h2
                id="scopes-heading"
                className="display text-3xl sm:text-4xl md:text-5xl text-foreground"
              >
                <RisingInk text={servicesSection.finishesHeadline} maxLift={10} radius={130} />
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onBrowseProjects?.()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline self-start md:self-auto cursor-pointer"
            >
              <span>{ui.browseActiveProjects}</span>
              <ArrowRightIcon className="size-3.5" aria-hidden="true" />
            </button>
          </AnimatedContent>

          <AnimatedContent
            distance={45}
            duration={0.75}
            stagger={0.04}
            threshold={0.1}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {supportedFinishes.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => onBrowseProjects?.()}
                className="group text-left bg-card border border-border rounded-[22px] p-4 flex flex-col gap-3 hover:border-primary hover:shadow-sheet transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative size-16 shrink-0 rounded-[14px] overflow-hidden bg-muted border border-border/60">
                    <img
                      src={chip.image}
                      alt={chip.label}
                      width={240}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <span className="absolute bottom-1 left-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-ink/88 text-ink-foreground font-mono text-[9px] font-semibold">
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
                  <div className="min-w-0">
                    <span className="display text-xl leading-none text-foreground group-hover:text-primary transition-colors block">
                      {chip.label}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      CSI {chip.csiCode}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] text-muted-foreground leading-snug">
                  {chip.description}
                </p>
              </button>
            ))}
          </AnimatedContent>
        </div>
      </section>
    </>
  );
}
