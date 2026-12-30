import { ArrowRightIcon, PhoneCallIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import { BRAND } from '../config/brand';

interface ProcessAndFinishesProps {
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
  onBrowseProjects?: () => void;
}

export function ProcessAndFinishes({ onStartProject, onBrowseProjects }: ProcessAndFinishesProps) {
  const { data } = useLanguage();
  const { processSection } = data;

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-card py-16 lg:py-24 border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left (5 cols): Cutout Estimator Model (Pose 2) */}
          <AnimatedContent
            direction="horizontal"
            reverse
            distance={60}
            duration={0.8}
            threshold={0.15}
            className="col-span-12 lg:col-span-5 flex justify-center lg:justify-start"
          >
            <img
              src={processSection.spokesperson.src}
              alt={processSection.spokesperson.alt}
              width={processSection.spokesperson.width}
              height={processSection.spokesperson.height}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[380px] h-auto block select-none"
            />
          </AnimatedContent>

          {/* Right (7 cols): 4 Numbered Steps + CTAs */}
          <AnimatedContent
            distance={50}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
            className="col-span-12 lg:col-span-7 flex flex-col gap-8"
          >
            <div>
              <span className="eyebrow text-primary block mb-2">{processSection.eyebrow}</span>
              <h2
                id="process-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground"
              >
                <RisingInk text={processSection.headline} maxLift={10} radius={130} />
              </h2>
            </div>

            <ol className="border-t border-b border-border divide-y divide-border">
              {processSection.steps.map((step) => (
                <li key={step.number} className="py-6 flex items-start gap-6">
                  <span className="size-9 rounded-md bg-primary text-primary-foreground font-mono text-[13px] font-medium flex items-center justify-center shrink-0 tabular-nums">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="display text-[28px] leading-[1.05] text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => (onBrowseProjects ? onBrowseProjects() : onStartProject?.('sourcing'))}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{processSection.primaryCta}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>

              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border border-border bg-card text-foreground font-mono text-[13px] hover:border-primary transition-colors tabular-nums whitespace-nowrap"
              >
                <PhoneCallIcon className="size-4 text-primary" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
