import { ArrowRightIcon, CheckIcon } from './Icons';
import { TakeoffWorkspace } from './TakeoffWorkspace';
import { ProjectSearchBar } from './ProjectSearchBar';
import AnimatedContent from './AnimatedContent';
import BlurHighlight from './BlurHighlight';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onSearchProjects: (query: string, location: string) => void;
  onStartProject: (mode?: 'sourcing' | 'project') => void;
  onViewPricing?: () => void;
}

export function Hero({ onSearchProjects, onStartProject, onViewPricing }: HeroProps) {
  const { lang, data } = useLanguage();
  const { hero, bottleneck } = data;

  const heroHighlights =
    lang === 'es'
      ? ['epóxico, cemento uretano, concreto pulido y concreto sellado', 'paquetes medidos', '1 crédito de suscriptor']
      : ['epoxy, urethane cement, polished concrete, and sealed concrete', 'measured scope packages', '1 subscriber credit'];

  const bottleneckHighlights =
    lang === 'es'
      ? ['PDFs de 400 páginas sin medir', 'leads gratuitos de recubrimientos en California', 'planos medidos, reporte PDF, resumen técnico']
      : ['400-page PDFs', 'free California floor-coatings leads', 'measured floorplans, a coatings report PDF, spec summary'];

  return (
    <>
      {/* 2. Hero Section: Full-viewport above-the-fold split + full-width bottom spec strip */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-background overflow-x-clip lg:min-h-[calc(100svh-80px)] flex flex-col justify-between"
      >
        <div className="flex-1 flex items-end mx-auto w-full max-w-7xl px-5 sm:px-8 pt-4 lg:pt-6 pb-0">
          <div className="w-full grid grid-cols-12 gap-8 items-end">
            {/* Left Copy Column (7 cols — focused & uncluttered) */}
            <AnimatedContent
              trigger="mount"
              distance={40}
              duration={0.75}
              stagger={0.07}
              className="col-span-12 lg:col-span-7 pb-12 lg:pb-16 xl:pb-20 flex flex-col items-start gap-6"
            >
              <span className="eyebrow text-primary">{hero.eyebrow}</span>

              <h1
                id="hero-heading"
                className="display text-5xl sm:text-6xl md:text-[74px] xl:text-[82px] leading-[0.94] tracking-[-0.01em] text-foreground text-balance"
              >
                {hero.headlineLines.map((line) => (
                  <span
                    key={line.text}
                    className={`block ${line.highlight ? 'text-primary' : ''}`}
                  >
                    <RisingInk text={line.text} maxLift={13} radius={150} />
                  </span>
                ))}
              </h1>

              <BlurHighlight
                text={hero.description}
                highlights={heroHighlights}
                trigger="mount"
                delay={0.12}
                className="text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed text-pretty"
              />

              {/* Hero Project Search Bar */}
              <div className="w-full pt-2">
                <ProjectSearchBar onSearch={onSearchProjects} />
              </div>

              {/* Single quiet direct link to /pricing */}
              <button
                type="button"
                onClick={() => (onViewPricing ? onViewPricing() : onStartProject('project'))}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <span className="text-muted-foreground font-normal">
                  {hero.searchBar.secondaryPrompt}
                </span>
                <span>{hero.searchBar.secondaryCta}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </AnimatedContent>

            {/* Right Column (5 cols — Editorial Studio "Under Construction" Image) */}
            <AnimatedContent
              trigger="mount"
              distance={50}
              duration={0.85}
              delay={0.14}
              className="col-span-12 lg:col-span-5 pb-6 lg:pb-10 flex justify-center lg:justify-end self-end relative z-10"
            >
              <img
                src={hero.spokesperson.src}
                alt={hero.spokesperson.alt}
                width={hero.spokesperson.width}
                height={hero.spokesperson.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full max-w-[400px] lg:w-[460px] xl:w-[500px] lg:max-w-none h-auto block select-none"
              />
            </AnimatedContent>
          </div>
        </div>

        {/* Full-Width 3D Foreground Spec Ledge (elevated in front of spokesperson) */}
        <div
          className="relative z-20 border-t border-white bg-card border-b border-b-border"
          style={{
            boxShadow:
              '0 -18px 38px -12px rgba(7, 16, 26, 0.16), 0 -4px 10px -2px rgba(7, 16, 26, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
          }}
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <ul className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
              {hero.checks.map((item) => (
                <li
                  key={item}
                  className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex items-center gap-3 text-[15px] font-medium text-foreground leading-snug"
                >
                  <CheckIcon className="size-4.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Problem Statement ("The bottleneck") + Interactive Sample Takeoff Sheet (White Background) */}
      <section
        aria-labelledby="bottleneck-heading"
        className="bg-card py-16 lg:py-24 border-b border-border overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <AnimatedContent
            distance={50}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
            className="grid grid-cols-12 gap-8 items-end mb-12"
          >
            <div className="col-span-12 lg:col-span-6">
              <span className="eyebrow text-primary block mb-2">{bottleneck.eyebrow}</span>
              <h2
                id="bottleneck-heading"
                className="display text-4xl sm:text-5xl md:text-[52px] text-foreground text-balance"
              >
                <RisingInk text={bottleneck.headline} maxLift={10} radius={130} />
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <BlurHighlight
                text={bottleneck.description}
                highlights={bottleneckHighlights}
                className="text-lg text-muted-foreground leading-relaxed text-pretty"
              />
            </div>
          </AnimatedContent>

          <AnimatedContent distance={70} duration={0.85} threshold={0.1}>
            <TakeoffWorkspace />
          </AnimatedContent>
        </div>
      </section>
    </>
  );
}
