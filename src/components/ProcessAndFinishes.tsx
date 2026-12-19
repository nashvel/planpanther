import { ArrowRight, PhoneCall } from 'lucide-react';
import { PROCESS_STEPS } from '../data/planpantherData';

interface ProcessAndFinishesProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

export function ProcessAndFinishes({ onSelectProjectMode }: ProcessAndFinishesProps) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-card py-16 lg:py-24 border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left (5 cols): Cutout Estimator Model (Pose 2) */}
          <div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-start">
            <img
              src="/assets/spokesperson/spokesperson_steps.png"
              alt="PlanPanther estimator holding an architectural scale ruler and Division 09 specification binder"
              width={750}
              height={1076}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[380px] h-auto block select-none"
            />
          </div>

          {/* Right (7 cols): 4 Numbered Steps + CTAs */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-8">
            <div>
              <span className="eyebrow text-primary block mb-2">HOW IT WORKS</span>
              <h2
                id="process-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground"
              >
                FOUR STEPS FROM INVITE TO BID.
              </h2>
            </div>

            <ol className="border-t border-b border-border divide-y divide-border">
              {PROCESS_STEPS.map((step) => (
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
              <a
                href="#start"
                onClick={() => onSelectProjectMode?.('sourcing')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
              >
                <span>Tell us what you bid</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>

              <a
                href="tel:+19162497668"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border border-border bg-card text-foreground font-mono text-[13px] hover:border-primary transition-colors tabular-nums whitespace-nowrap"
              >
                <PhoneCall className="size-4 text-primary" aria-hidden="true" />
                <span>(916) 249-7668</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
