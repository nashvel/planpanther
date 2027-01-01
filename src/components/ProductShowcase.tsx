import { lazy, Suspense, useState } from 'react';
import { ArrowRightIcon, CloseIcon } from './Icons';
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
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const showcase = data.productShowcase;
  const [showMascot, setShowMascot] = useState(true);

  return (
    <section
      id="takeoff"
      aria-labelledby="takeoff-heading"
      className="relative z-10 overflow-x-clip bg-transparent px-5 sm:px-8 xl:px-20 pt-20 pb-16 sm:pt-24 lg:-mt-56 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1760px]">
        <AnimatedContent distance={36} duration={0.75} threshold={0.08} className="w-full">
          <div className="relative mx-auto w-full">
            {showMascot && (
              <div className="group/mascot absolute left-[3.5%] top-0 z-20 w-[86px] -translate-y-[85.1%] sm:left-[8.5%] sm:w-[106px] lg:w-[124px]">
                <Suspense
                  fallback={
                    <img
                      src="/assets/mascot/panther_peek.png"
                      alt={showcase.mascotAlt}
                      width={587}
                      height={577}
                      className="block h-auto w-full select-none"
                    />
                  }
                >
                  <Panther3DMascot
                    ariaLabel={showcase.mascotAction}
                    fallbackAlt={showcase.mascotAlt}
                    className="w-full"
                  />
                </Suspense>

                <button
                  type="button"
                  onClick={() => setShowMascot(false)}
                  aria-label={isEs ? 'Ocultar mascota' : 'Hide mascot'}
                  title={isEs ? 'Ocultar mascota' : 'Hide mascot'}
                  className="absolute -top-1 -right-1 z-30 inline-flex size-6 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-sm backdrop-blur-sm opacity-0 pointer-events-none group-hover/mascot:opacity-100 group-hover/mascot:pointer-events-auto group-focus-within/mascot:opacity-100 group-focus-within/mascot:pointer-events-auto hover:bg-foreground hover:text-background transition-all duration-150 cursor-pointer"
                >
                  <CloseIcon className="size-3" aria-hidden="true" />
                </button>
              </div>
            )}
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
