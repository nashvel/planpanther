import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import AnimatedContent from './AnimatedContent';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';

interface OverviewAndWhySectionProps {
  onBrowseProjects: () => void;
  onViewPricing: () => void;
  onOpenProject: (code: string) => void;
}

export function OverviewAndWhySection({
  onBrowseProjects,
  onViewPricing,
  onOpenProject,
}: OverviewAndWhySectionProps) {
  const { lang } = useLanguage();
  const isEs = lang === 'es';

  const whyColumns = isEs
    ? [
        {
          id: 'epoxy',
          image: '/assets/marketplace/why_measured_epoxy.jpg',
          imageAlt: 'Instaladores comerciales con chalecos de seguridad aplicando recubrimiento epóxico en losa industrial',
          title: 'Sistemas Epóxicos y Uretano Medidos',
          body: 'Pies cuadrados por sala, metros lineales de zócalo integral y juntas, más notas de humedad ASTM F2170 y perfil CSP 09 67 23 listos antes de cotizar.',
          cta: 'Ver obras de Epóxico y Uretano',
          onClick: onBrowseProjects,
        },
        {
          id: 'polished',
          image: '/assets/marketplace/why_polished_concrete.jpg',
          imageAlt: 'Bodega comercial amplia con piso terminado de concreto pulido y sellado brillante',
          title: 'Concreto Pulido y Sellado en California',
          body: 'Bodegas, andenes refrigerados y locales comerciales medidos con precisión, incluyendo grados de pulido, densificadores y relleno de juntas.',
          cta: 'Ver obras de Concreto Pulido',
          onClick: onBrowseProjects,
        },
        {
          id: 'bidders',
          image: '/assets/marketplace/why_confirmed_gcs.jpg',
          imageAlt: 'Contratistas generales y estimadores con cascos y chalecos revisando documentos en visita de obra',
          title: 'GCs Confirmados y Paquete Completo',
          body: 'Cada paquete desbloqueado incluye contratistas generales confirmados, resumen de exclusiones, planos originales y adendas gratis en Mis Proyectos.',
          cta: 'Ver licitación gratis #260000',
          onClick: () => onOpenProject('260000'),
        },
      ]
    : [
        {
          id: 'epoxy',
          image: '/assets/marketplace/why_measured_epoxy.jpg',
          imageAlt: 'Commercial flooring installers in safety vests spreading industrial epoxy coating across a warehouse slab',
          title: 'Measured Epoxy & Urethane Systems',
          body: 'Room-by-room square footage, integral cove base LF, joint fill LF, and CSI 09 67 23 moisture and CSP prep callouts extracted before you price.',
          cta: 'View Epoxy & Urethane Bids',
          onClick: onBrowseProjects,
        },
        {
          id: 'polished',
          image: '/assets/marketplace/why_polished_concrete.jpg',
          imageAlt: 'Large commercial warehouse interior with finished high-gloss polished and sealed concrete slab',
          title: 'Polished & Sealed Concrete Slabs',
          body: 'California warehouses, cold docks, and commercial concourses measured accurately with grit schedules, silicate densifiers, and joint-fill totals.',
          cta: 'View Concrete Scope Bids',
          onClick: onBrowseProjects,
        },
        {
          id: 'bidders',
          image: '/assets/marketplace/why_confirmed_gcs.jpg',
          imageAlt: 'General contractors and estimators in hard hats and hi-vis vests reviewing bid sheets on a commercial jobsite walkthrough',
          title: 'Confirmed GCs & Complete Bid Files',
          body: 'Every unlocked package includes confirmed general contractors, distilled spec exclusions, original drawings, and free addenda updates in My Projects.',
          cta: 'Inspect Free Bid #260000',
          onClick: () => onOpenProject('260000'),
        },
      ];

  return (
    <>
      {/* Section 01: What is Plan Panther? (Top Statement Strip + Editorial Split & Stacked Photos) */}
      <section
        id="what-is-planpanther"
        aria-labelledby="what-is-planpanther-heading"
        className="bg-background scroll-mt-20 overflow-x-clip"
      >
        {/* Full-Width Brand Statement Strip (rounded bottom both sides) */}
        <div className="w-full rounded-b-[28px] lg:rounded-b-[44px] bg-primary px-5 py-3.5 text-center text-primary-foreground">
          <p className="text-[12.5px] sm:text-[14px] font-semibold uppercase tracking-[0.14em]">
            {isEs
              ? 'DEJA DE MEDIR PLANOS DE 400 PÁGINAS A MANO. COTIZA MÁS OBRAS EN CALIFORNIA.'
              : 'STOP MEASURING 400-PAGE PLAN SETS BY HAND. BID MORE CALIFORNIA COATINGS JOBS.'}
          </p>
        </div>

        <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <AnimatedContent
              distance={32}
              duration={0.7}
              stagger={0.06}
              threshold={0.12}
              className="lg:col-span-7 flex flex-col items-start"
            >
              <SectionTitle
                index="01"
                sectionId="what-is-planpanther"
                headingId="what-is-planpanther-heading"
                label={isEs ? '¿Qué es Plan Panther?' : 'What is Plan Panther?'}
              />

              <p className="mt-5 text-[15.5px] leading-[1.68] text-muted-foreground text-pretty max-w-2xl">
                <strong className="font-semibold text-foreground">Plan Panther</strong>{' '}
                {isEs
                  ? 'es la tienda de licitaciones medidas y plataforma de mediciones para contratistas comerciales de recubrimientos de pisos en California: epóxico (EPX), cemento uretano (UC), concreto pulido (PC) y concreto sellado (SC). Publicamos gratis la información básica de cada proyecto en el Norte, Valle Central y Sur de California para que evalúes fechas de cierre, alcances, tipo de salario y GCs confirmados antes de gastar un dólar.'
                  : 'is a California commercial floor-coatings bid store and takeoff platform built for epoxy (EPX), urethane cement (UC), polished concrete (PC), and sealed concrete (SC) contractors. We publish free basic project details across Northern California, the Central Valley, and Southern California so your team can screen bid dates, trade scopes, wage types, and confirmed general contractor counts before spending a dollar.'}
              </p>

              <p className="mt-4 text-[15.5px] leading-[1.68] text-muted-foreground text-pretty max-w-2xl">
                {isEs ? 'Cuando decides licitar una obra, ' : 'When you decide to pursue a job, '}
                <strong className="font-semibold text-foreground">Plan Panther</strong>{' '}
                {isEs
                  ? 'reemplaza horas de revisión manual con un paquete listo para poner precio de 6 entregables: planos medidos (SF, zócalo LF y juntas LF), reporte PDF de recubrimientos, resumen técnico de especificaciones, lista de GCs confirmados, detalles del sitio y planos originales. Cada proyecto desbloqueado permanece siempre disponible en Mis Proyectos con adendas y nuevos postores sin costo extra.'
                  : 'replaces hours of manual drawing review with a ready-to-price 6-part package: measured floor plans (SF, cove base LF, and joint fill LF), coatings report PDF, distilled spec summary, confirmed GC bidder list, jobsite details, and original drawings. Every unlocked project stays permanently downloadable in My Projects with free addenda and bidder updates.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBrowseProjects}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-[13.5px] font-semibold uppercase tracking-[0.06em] text-primary-foreground shadow-xs hover:opacity-92 transition-opacity cursor-pointer"
                >
                  <span>{isEs ? 'Explorar tienda CA' : 'Browse CA Store'}</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenProject('260000')}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-card px-5 text-[13.5px] font-semibold text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
                >
                  <span>{isEs ? 'Ver obra gratis #260000' : 'Open free bid #260000'}</span>
                  <ArrowUpRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                </button>
              </div>
            </AnimatedContent>

            <AnimatedContent
              distance={36}
              duration={0.75}
              threshold={0.12}
              className="lg:col-span-5"
            >
              <div className="flex flex-col overflow-hidden rounded-[20px] border border-border/80 bg-muted shadow-xs">
                <img
                  src="/assets/marketplace/what_planpanther_top.jpg"
                  alt={
                    isEs
                      ? 'Cuadrilla comercial aplicando recubrimiento epóxico industrial en bodega'
                      : 'Commercial floor-coatings crew applying high-build industrial epoxy across a large warehouse slab'
                  }
                  width={800}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-[195px] sm:h-[225px] lg:h-[235px] object-cover object-[center_58%]"
                />
                <img
                  src="/assets/marketplace/what_planpanther_bottom.jpg"
                  alt={
                    isEs
                      ? 'Instaladores con zapatos con púas aplicando resina epóxica con rodillos y rasquetas'
                      : 'Commercial flooring installers in spiked shoes rolling and spreading fresh industrial epoxy coating'
                  }
                  width={800}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-[195px] sm:h-[225px] lg:h-[235px] object-cover object-[center_55%] border-t border-border/60"
                />
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Section 02: Why Choose Plan Panther? (Full-Width Clean 3-Photo Editorial Panel) */}
      <section
        id="why-california-coatings"
        aria-labelledby="why-california-coatings-heading"
        className="bg-muted/45 py-16 lg:py-24 border-t border-border scroll-mt-20 overflow-x-clip"
      >
        <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <AnimatedContent
            distance={28}
            duration={0.7}
            threshold={0.12}
            className="text-center mb-10 sm:mb-12"
          >
            <SectionTitle
              index="02"
              sectionId="why-california-coatings"
              headingId="why-california-coatings-heading"
              align="center"
              label={isEs ? '¿Por qué Plan Panther?' : 'Why Choose Plan Panther?'}
            />
          </AnimatedContent>

          <AnimatedContent
            distance={36}
            duration={0.75}
            threshold={0.1}
            className="rounded-[24px] border border-border/80 bg-card p-6 sm:p-9 lg:p-11 shadow-[0_16px_44px_-28px_rgba(11,18,26,0.16)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {whyColumns.map((col) => (
                <article key={col.id} className="group flex flex-col justify-between gap-6">
                  <div>
                    <button
                      type="button"
                      onClick={col.onClick}
                      aria-label={col.cta}
                      className="block w-full aspect-[16/10] overflow-hidden rounded-[14px] bg-muted cursor-pointer"
                    >
                      <img
                        src={col.image}
                        alt={col.imageAlt}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.035]"
                      />
                    </button>

                    <h3 className="mt-5 text-[20px] sm:text-[21px] font-bold leading-snug tracking-[-0.02em] text-foreground">
                      {col.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
                      {col.body}
                    </p>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={col.onClick}
                      className="inline-flex min-h-10 items-center justify-center rounded-lg border border-primary/65 bg-transparent px-4 py-2 text-[13.5px] font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                    >
                      {col.cta}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 pt-6 border-t border-border/75 flex flex-wrap items-center justify-between gap-4 text-[13.5px]">
              <p className="text-muted-foreground">
                {isEs
                  ? 'Nivel 0 gratis para explorar · 1 crédito o $150 a $275 en efectivo por paquete desbloqueado.'
                  : 'Level 0 free browsing · 1 credit or $150 to $275 cash per unlocked package.'}
              </p>
              <button
                type="button"
                onClick={onViewPricing}
                className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                <span>{isEs ? 'Comparar niveles y precios' : 'Compare subscription levels'}</span>
                <ArrowRightIcon className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </AnimatedContent>
        </div>
      </section>
    </>
  );
}
