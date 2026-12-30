import { ArrowRightIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';

interface PricingSnapshotProps {
  onViewPricing: () => void;
}

export function PricingSnapshot({ onViewPricing }: PricingSnapshotProps) {
  const { data } = useLanguage();
  const snapshot = data.pricingSnapshot;

  return (
    <section
      id="pricing-snapshot"
      aria-labelledby="pricing-snapshot-heading"
      className="bg-background py-16 lg:py-24 border-b border-border"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <AnimatedContent
          distance={50}
          duration={0.75}
          stagger={0.08}
          threshold={0.12}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span className="eyebrow text-primary block mb-2">{snapshot.eyebrow}</span>
            <h2
              id="pricing-snapshot-heading"
              className="display text-4xl sm:text-5xl md:text-[52px] text-foreground"
            >
              <RisingInk text={snapshot.headline} maxLift={10} radius={130} />
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-pretty">
              {snapshot.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onViewPricing}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline self-start cursor-pointer"
          >
            <span>{snapshot.cta}</span>
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </button>
        </AnimatedContent>

        <AnimatedContent
          distance={40}
          duration={0.75}
          stagger={0.06}
          threshold={0.1}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"
        >
          {snapshot.levels.map((level) => (
            <article
              key={level.name}
              className="bg-card border border-border rounded-[22px] p-5 flex flex-col gap-3"
            >
              <span className="eyebrow text-primary">{level.name}</span>
              <p className="display text-4xl text-foreground tabular-nums">
                ${level.monthlyPrice}
                <span className="text-lg text-muted-foreground">/{snapshot.monthLabel}</span>
              </p>
              <p className="text-sm text-muted-foreground">
                {level.credits} {snapshot.creditsLabel} · ${level.perProject} {snapshot.perProjectLabel}
              </p>
            </article>
          ))}
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.75} threshold={0.1}>
          <div className="rounded-[22px] border border-border bg-card p-5 sm:p-6">
            <span className="eyebrow text-muted-foreground block mb-4">{snapshot.cashEyebrow}</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {snapshot.cashTiers.map((tier) => (
                <div key={tier.name} className="rounded-xl border border-border bg-background px-4 py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-foreground">{tier.name}</span>
                    <span className="display text-3xl text-primary tabular-nums">${tier.price}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{tier.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{snapshot.termNote}</p>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
