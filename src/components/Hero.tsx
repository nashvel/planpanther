import { ArrowRightIcon, CheckIcon, PhoneCallIcon } from './Icons';
import { TakeoffWorkspace } from './TakeoffWorkspace';
import { SITE_DATA } from '../data/planpantherData';

interface HeroProps {
  onSelectProjectMode?: (mode: 'sourcing' | 'project') => void;
}

export function Hero({ onSelectProjectMode }: HeroProps) {
  const { hero, bottleneck, site } = SITE_DATA;

  return (
    <>
      {/* 2. Hero Section: Light #F8FAFD with 55/45 split & cutout spokesperson */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-background border-b border-border overflow-hidden"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 pt-12 pb-0">
          <div className="grid grid-cols-12 gap-8 items-end">
            {/* Left Copy Column (7 cols) */}
            <div className="col-span-12 lg:col-span-7 pb-14 lg:pb-16 flex flex-col items-start gap-6">
              <span className="eyebrow text-primary">{hero.eyebrow}</span>

              <h1
                id="hero-heading"
                className="display text-5xl sm:text-6xl md:text-[80px] leading-[0.94] tracking-[-0.01em] text-foreground text-balance"
              >
                {hero.headlineLines.map((line) => (
                  <span
                    key={line.text}
                    className={`block ${line.highlight ? 'text-primary' : ''}`}
                  >
                    {line.text}
                  </span>
                ))}
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed text-pretty">
                {hero.description}
              </p>

              {/* 3 Clean Check-Icon Value Bullets */}
              <ul className="flex flex-col gap-1.5">
                {hero.checks.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-base text-foreground">
                    <CheckIcon className="size-4 text-primary shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#start"
                  onClick={() => onSelectProjectMode?.('sourcing')}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-primary text-primary-foreground text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </a>

                <a
                  href={site.phoneHref}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md border border-border bg-card text-foreground font-mono text-[13px] hover:border-primary transition-colors tabular-nums whitespace-nowrap"
                >
                  <PhoneCallIcon className="size-4 text-primary" aria-hidden="true" />
                  <span>{site.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Cutout Spokesperson Column (5 cols) */}
            <div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end self-end">
              <img
                src={hero.spokesperson.src}
                alt={hero.spokesperson.alt}
                width={hero.spokesperson.width}
                height={hero.spokesperson.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full max-w-[400px] h-auto block select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problem Statement ("The bottleneck") + Interactive Sample Takeoff Sheet (White Background) */}
      <section
        aria-labelledby="bottleneck-heading"
        className="bg-card py-16 lg:py-24 border-b border-border"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-12 gap-8 items-end mb-12">
            <div className="col-span-12 lg:col-span-6">
              <span className="eyebrow text-primary block mb-2">{bottleneck.eyebrow}</span>
              <h2
                id="bottleneck-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground text-balance"
              >
                {bottleneck.headline}
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                {bottleneck.description}
              </p>
            </div>
          </div>

          <TakeoffWorkspace />
        </div>
      </section>
    </>
  );
}
