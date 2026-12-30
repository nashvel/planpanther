import { CheckIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import { useLanguage } from '../context/LanguageContext';

interface PricingSnapshotProps {
  onViewPricing: () => void;
  onBrowseProjects: () => void;
}

export function PricingSnapshot({ onViewPricing, onBrowseProjects }: PricingSnapshotProps) {
  const { data } = useLanguage();
  const snapshot = data.pricingSnapshot;

  return (
    <section
      id="pricing-snapshot"
      aria-labelledby="pricing-snapshot-heading"
      className="bg-background py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8">
        <AnimatedContent distance={36} duration={0.75} threshold={0.12}>
          <h2
            id="pricing-snapshot-heading"
            className="text-center text-[36px] font-semibold tracking-[-0.04em] text-foreground sm:text-[44px]"
          >
            {snapshot.headline}
          </h2>
        </AnimatedContent>

        <AnimatedContent
          distance={40}
          duration={0.75}
          stagger={0.08}
          threshold={0.1}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <article className="flex min-h-[420px] flex-col rounded-[28px] bg-muted px-7 py-8 sm:px-8">
            <p className="text-[18px] font-semibold text-foreground">{snapshot.free.name}</p>
            <p className="mt-4 text-[52px] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
              {snapshot.free.price}
            </p>
            <ul className="mt-8 flex flex-col gap-3.5">
              {snapshot.free.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-foreground">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#22c55e]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onBrowseProjects}
              className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-full bg-card text-[15px] font-semibold text-foreground shadow-sm hover:bg-background transition-colors cursor-pointer"
            >
              {snapshot.free.cta}
            </button>
          </article>

          <article className="flex min-h-[420px] flex-col rounded-[28px] border-2 border-primary bg-card px-7 py-8 sm:px-8">
            <p className="text-[18px] font-semibold text-foreground">{snapshot.paid.name}</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-[52px] font-semibold leading-none tracking-[-0.04em] text-foreground tabular-nums">
                {snapshot.paid.price}
              </span>
              <span className="text-[15px] text-muted-foreground">{snapshot.paid.priceNote}</span>
            </p>
            <ul className="mt-8 flex flex-col gap-3.5">
              {snapshot.paid.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-foreground">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#22c55e]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onViewPricing}
              className="mt-auto inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-[15px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
            >
              {snapshot.paid.cta}
            </button>
          </article>
        </AnimatedContent>
      </div>
    </section>
  );
}
