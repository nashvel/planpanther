import { ArrowRight, Phone } from 'lucide-react';
import { TakeoffWorkspace } from './TakeoffWorkspace';

interface HeroProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

const SPEC_STRIP = [
  'Division 09 · All floor finishes',
  '24–48 hr turnaround',
  'Verified GC plan holders',
];

export function Hero({ onSelectProjectMode }: HeroProps) {
  return (
    <>
      {/* 2. Hero: blueprint grid background, condensed display H1, two CTAs, 3-item spec strip, interactive takeoff plan */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-background bg-grid border-b border-border py-14 lg:py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div>
            <p className="eyebrow text-primary">
              Division 09 · Commercial Flooring Estimating
            </p>

            <h1 id="hero-heading" className="mt-5 display text-6xl sm:text-7xl lg:text-[5.5rem] text-foreground">
              <span className="block">More opportunities.</span>
              <span className="block">Less groundwork.</span>
              <span className="block text-primary">Smarter bids.</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              We find commercial projects in your territory, pull the Division 09 specs,
              measure every floor finish, and verify the bidding GCs—so your estimators
              spend their week pricing, not digging through plan rooms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#start"
                onClick={() => onSelectProjectMode?.('sourcing')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-base font-semibold hover:opacity-92 transition-opacity whitespace-nowrap"
              >
                Tell us what you bid
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>

              <a
                href="tel:+19162497668"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border border-border bg-card text-foreground text-base font-semibold hover:bg-accent transition-colors whitespace-nowrap"
              >
                <Phone className="size-4 text-primary" aria-hidden="true" />
                (916) 249-7668
              </a>
            </div>

            {/* 3-item spec strip */}
            <ul className="mt-8 pt-6 border-t border-border flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
              {SPEC_STRIP.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="size-1.5 bg-primary rounded-[1px]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <TakeoffWorkspace />
        </div>
      </section>

      {/* 3. Problem Statement ("The bottleneck") */}
      <section aria-labelledby="bottleneck-heading" className="bg-background border-b border-border py-16 lg:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-8 lg:gap-12 items-start">
          <div>
            <p className="eyebrow text-primary">The bottleneck</p>
            <h2 id="bottleneck-heading" className="mt-4 display text-5xl sm:text-6xl text-foreground">
              Good bids die in the plan room.
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-2xl sm:text-3xl font-medium leading-snug text-foreground">
              Most commercial flooring contractors don&apos;t lose work on price—they lose
              it because their estimators run out of hours before bid day.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Between sorting through invitations with no real flooring scope, hunting down
              addenda, measuring sheets, and chasing which general contractors are actually
              bidding, half the week disappears before a single unit rate gets entered.
              PlanPanther handles the groundwork and hands you a clean Division 09 package
              ready to price.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
