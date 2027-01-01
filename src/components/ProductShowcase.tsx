import { lazy, Suspense } from 'react';
import { ArrowRightIcon } from './Icons';
import { TakeoffPreview } from './TakeoffPreview';
import AnimatedContent from './AnimatedContent';
import { useLanguage } from '../context/LanguageContext';

const Panther3DMascot = lazy(() =>
  import('./Panther3DMascot').then((m) => ({ default: m.Panther3DMascot }))
);

interface ProductShowcaseProps {
  onOpenProject: (code: string) => void;
}

export function ProductShowcase({ onOpenProject }: ProductShowcaseProps) {
  const { data } = useLanguage();
  const showcase = data.productShowcase;

  return (
    <section
      id="takeoff"
      aria-labelledby="takeoff-heading"
      className="relative z-10 overflow-x-clip bg-transparent px-5 sm:px-8 xl:px-20 pt-20 pb-16 sm:pt-24 lg:-mt-56 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1760px]">
        <AnimatedContent distance={36} duration={0.75} threshold={0.08} className="w-full">
          <div className="relative mx-auto w-full">
            <Suspense
              fallback={
                <div className="absolute left-[4%] top-0 z-20 w-[72px] -translate-y-[89.6%] sm:left-[9%] sm:w-[88px] lg:w-[104px]">
                  <img
                    src="/assets/mascot/panther_peek.png"
                    alt={showcase.mascotAlt}
                    width={587}
                    height={577}
                    className="block h-auto w-full select-none"
                  />
                </div>
              }
            >
              <Panther3DMascot
                ariaLabel={showcase.mascotAction}
                fallbackAlt={showcase.mascotAlt}
                className="absolute left-[3.5%] top-0 z-20 w-[86px] -translate-y-[85.1%] sm:left-[8.5%] sm:w-[106px] lg:w-[124px]"
              />
            </Suspense>
          <div className="showcase-shell relative z-10 mx-auto w-full overflow-hidden rounded-[28px] bg-showcase xl:rounded-[48px]">
            <p className="px-5 pt-8 text-center text-[13px] font-medium text-foreground/70 sm:pt-5 lg:pt-6">
              {showcase.tryLabel}
            </p>

            <div className="px-4 pb-5 pt-4 lg:px-8 lg:pb-8 lg:pt-5">
              <div className="mx-auto flex w-full max-w-[1464px] flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_rgba(7,16,26,0.16)] lg:h-auto">
                <TakeoffPreview />
              </div>
            </div>
          </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 max-w-xl">
              <h2 id="takeoff-heading" className="text-[22px] font-semibold tracking-[-0.03em] text-foreground">
                {showcase.name}
              </h2>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                {showcase.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenProject('260001')}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
            >
              <span>{showcase.cta}</span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
