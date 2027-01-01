import { ArrowRightIcon } from './Icons';
import { TakeoffPreview } from './TakeoffPreview';
import AnimatedContent from './AnimatedContent';
import { useLanguage } from '../context/LanguageContext';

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
      className="relative z-10 overflow-x-clip bg-transparent px-5 sm:px-8 xl:px-20 pt-10 pb-16 sm:pt-14 lg:-mt-44 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1760px]">
        <AnimatedContent distance={36} duration={0.75} threshold={0.08} className="w-full">
          <div className="showcase-shell relative z-10 mx-auto w-full overflow-hidden rounded-[28px] bg-showcase xl:rounded-[48px]">
            <p className="px-5 pt-6 text-center text-[13px] font-medium text-foreground/70 lg:pt-7">
              {showcase.tryLabel}
            </p>

            <div className="px-4 pb-5 pt-4 lg:px-8 lg:pb-8 lg:pt-5">
              <div className="mx-auto flex w-full max-w-[1464px] flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_rgba(7,16,26,0.16)] lg:h-auto">
                <TakeoffPreview />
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
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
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
