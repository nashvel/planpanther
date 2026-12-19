import { PROCESS_STEPS } from '../data/planpantherData';

export function ProcessAndFinishes() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-background border-b border-border py-16 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">How it works</p>
          <h2 id="process-heading" className="mt-4 display text-5xl sm:text-6xl text-foreground">
            Four steps from invite to bid.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            No portals to learn, no per-seat software licenses—just clean Division 09
            packages delivered on your schedule.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="border-t-2 border-foreground pt-5">
              <span className="display text-6xl text-primary tabular-nums block">
                {step.number}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2.5 text-base text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
