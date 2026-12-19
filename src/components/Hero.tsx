import { ArrowRightIcon, CheckIcon } from './Icons';
import { TakeoffWorkspace } from './TakeoffWorkspace';
import { ProjectSearchBar } from './ProjectSearchBar';
import AnimatedContent from './AnimatedContent';
import BlurHighlight from './BlurHighlight';
import RisingInk from './RisingInk';
import RibbonType from './RibbonType';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onSearchProjects: (query: string, location: string) => void;
  onStartProject: (mode?: 'sourcing' | 'project') => void;
}

export function Hero({ onSearchProjects, onStartProject }: HeroProps) {
  const { lang, data } = useLanguage();
  const { hero, bottleneck } = data;

  const heroHighlights =
    lang === 'es'
      ? ['especificaciones de División 09', 'cuantificaciones a color', 'coticen más obra']
      : ['Division 09 specs', 'color-coded takeoffs', 'price more work'];

  const bottleneckHighlights =
    lang === 'es'
      ? ['negociar precios con proveedores', '14 horas revisando adendas de División 09', 'codificado por color']
      : ['negotiating supplier pricing', '14 hours hunting down Division 09 addenda', 'color-coded drawing set'];

  return (
    <>
      {/* 2. Hero Section: Light #F8FAFD with clean 55/45 split + full-width bottom spec strip */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="bg-background overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 pt-12 lg:pt-14 pb-0">
          <div className="grid grid-cols-12 gap-8 items-end">
            {/* Left Copy Column (7 cols — focused & uncluttered) */}
            <AnimatedContent
              trigger="mount"
              distance={40}
              duration={0.75}
              stagger={0.07}
              className="col-span-12 lg:col-span-7 pb-12 lg:pb-16 flex flex-col items-start gap-5"
            >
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
                    <RisingInk text={line.text} maxLift={13} radius={150} />
                  </span>
                ))}
              </h1>

              <BlurHighlight
                text={hero.description}
                highlights={heroHighlights}
                trigger="mount"
                delay={0.12}
                className="text-lg text-muted-foreground max-w-xl leading-relaxed text-pretty"
              />

              {/* Hero Project Search Bar */}
              <div className="w-full pt-2">
                <ProjectSearchBar onSearch={onSearchProjects} />
              </div>

              {/* Single quiet direct-intake link (phone lives in sticky header) */}
              <button
                type="button"
                onClick={() => onStartProject('project')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <span className="text-muted-foreground font-normal">
                  {hero.searchBar.secondaryPrompt}
                </span>
                <span>{hero.searchBar.secondaryCta}</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </button>
            </AnimatedContent>

            {/* Right Cutout Spokesperson Column (5 cols) */}
            <AnimatedContent
              trigger="mount"
              distance={50}
              duration={0.85}
              delay={0.14}
              className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end self-end"
            >
              <img
                src={hero.spokesperson.src}
                alt={hero.spokesperson.alt}
                width={hero.spokesperson.width}
                height={hero.spokesperson.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full max-w-[390px] h-auto block select-none"
              />
            </AnimatedContent>
          </div>
        </div>

        {/* Full-Width 3-Column Bottom Spec Strip */}
        <div className="border-t border-b border-border bg-card/80">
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

      {/* Slim Yellow Satin Ribbon Cut below Hero */}
      <RibbonType
        primaryText={
          lang === 'es'
            ? 'CUANTIFICACIONES DIVISIÓN 09 · PLANOS A COLOR · FICHAS TÉCNICAS · ENTREGA 24–48 HR'
            : 'DIVISION 09 TAKEOFFS · COLOR-CODED PLANS · SPEC CUTSHEETS · 24–48 HR TURNAROUND'
        }
        secondaryText={
          lang === 'es'
            ? 'ALFOMBRA MODULAR · LVT · VINILO EN ROLLO · PORCELANATO · EPÓXICO · CAUCHO · CONTRATISTAS VERIFICADOS'
            : 'CARPET TILE · LVT · SHEET VINYL · PORCELAIN · EPOXY · RUBBER · VERIFIED GC BIDDERS'
        }
      />

      {/* 3. Problem Statement ("The bottleneck") + Interactive Sample Takeoff Sheet (White Background) */}
      <section
        aria-labelledby="bottleneck-heading"
        className="bg-card py-16 lg:py-24 border-b border-border"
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
