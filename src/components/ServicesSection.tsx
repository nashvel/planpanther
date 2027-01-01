import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  Cube3dIcon,
  FileTextIcon,
  LayersIcon,
  RulerIcon,
} from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';
import type { FinishChipItem } from '../data/planpantherData';

interface ServicesSectionProps {
  onBrowseProjects?: () => void;
  onBrowseScope?: (scopeCode: string) => void;
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
}

interface EditorialServiceRow {
  index: string;
  title: string;
  priceLine: string;
  description: string;
  tags: string[];
  action: 'store' | 'service';
}

const SCOPE_ICONS: Record<string, typeof LayersIcon> = {
  EPX: LayersIcon,
  UC: RulerIcon,
  PC: Cube3dIcon,
  SC: FileTextIcon,
};

export function ServicesSection({
  onBrowseProjects,
  onBrowseScope,
  onStartProject,
}: ServicesSectionProps) {
  const { lang, data } = useLanguage();
  const { servicesSection } = data;
  const supportedFinishes = servicesSection.supportedFinishes as FinishChipItem[];
  const isEs = lang === 'es';

  const serviceRows: EditorialServiceRow[] = isEs
    ? [
        {
          index: '01',
          title: 'Leads gratis en California',
          priceLine: 'Gratis · Nivel 0',
          description:
            'Explora gratis oportunidades de recubrimientos en California por alcance, condado, radio ZIP, salario y fecha límite, con alertas los lunes a las 7 AM PT.',
          tags: ['Todo California', 'Radio 75+ mi', 'Lunes 7 AM PT'],
          action: 'store',
        },
        {
          index: '02',
          title: 'Paquetes medidos de licitación',
          priceLine: '1 crédito o $150 a $275',
          description:
            'Desbloquea paquetes completos de 6 entregables con SF medidos, LF de zócalo y juntas, reporte PDF, resumen de specs, postores GCs confirmados y archivos originales.',
          tags: ['Planos medidos', 'Resumen técnico', 'GCs confirmados'],
          action: 'store',
        },
        {
          index: '03',
          title: 'Procesar mi proyecto',
          priceLine: 'Suscriptores · 1 crédito (2 si es muy grande)',
          description:
            'Envía tu propia invitación, planos y especificaciones para recibir el paquete completo de 6 entregables en 48 horas, con hasta 2 rondas de corrección en 7 días.',
          tags: ['Entrega en 48 h', 'Paquete 6 partes', '2 revisiones (7d)'],
          action: 'service',
        },
        {
          index: '04',
          title: 'Plano y propuesta de visita',
          priceLine: 'Suscriptores · 1 crédito (2 si es muy grande)',
          description:
            'Sube fotos de bocetos a mano, fotos de obra y notas del recorrido para recibir un plano digital limpio más una plantilla de propuesta prellenada.',
          tags: ['Plano digital', 'Plantilla propuesta', '2 revisiones (7d)'],
          action: 'service',
        },
      ]
    : [
        {
          index: '01',
          title: 'Free CA bid leads',
          priceLine: 'Free · Level 0',
          description:
            'Browse every California floor-coatings lead up front by scope, county, ZIP radius, wage type, and due date, with weekly Monday 7 AM Pacific saved-search alerts.',
          tags: ['Statewide CA', '75+ mi saved search', 'Monday 7 AM PT'],
          action: 'store',
        },
        {
          index: '02',
          title: 'Measured bid packages',
          priceLine: '1 credit or $150 to $275 cash',
          description:
            'Unlock complete 6-part packages with measured room SF, cove base LF, joint fill LF, coatings report PDF, distilled spec summary, confirmed GC bidders, and source files.',
          tags: ['Measured plans', 'Spec summary', 'Confirmed GCs'],
          action: 'store',
        },
        {
          index: '03',
          title: 'Process my project',
          priceLine: 'Subscribers · 1 credit (2 if very large)',
          description:
            'Send your own invite, plans, and specs to receive the full 6-part PlanPanther bid package within 48 hours, including up to 2 correction rounds within 7 days.',
          tags: ['48-hr delivery', '6-part package', '2 revisions (7d)'],
          action: 'service',
        },
        {
          index: '04',
          title: 'Job-walk plan & proposal',
          priceLine: 'Subscribers · 1 credit (2 if very large)',
          description:
            'Upload hand-drawn walkthrough sketches, site photos, and scope notes to receive a clean digital plan drawing plus a pre-filled floor-coatings proposal template.',
          tags: ['Digital floor plan', 'Proposal template', '2 revisions (7d)'],
          action: 'service',
        },
      ];

  const handleRowAction = (action: 'store' | 'service') => {
    if (action === 'service') {
      onStartProject?.('project');
    } else {
      onBrowseProjects?.();
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-x-clip relative"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        {/* Clean Left-Aligned Editorial Header */}
        <AnimatedContent
          distance={36}
          duration={0.7}
          stagger={0.06}
          threshold={0.12}
          className="max-w-2xl"
        >
          <SectionTitle
            index="04"
            sectionId="services"
            label={servicesSection.eyebrow}
            className="mb-5"
          />

          <h2
            id="services-heading"
            className="text-[36px] sm:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-foreground text-balance"
          >
            <RisingInk
              text={
                isEs
                  ? 'Lo que podemos hacer por ti.'
                  : 'What we can do for you.'
              }
              maxLift={7}
              radius={120}
            />
          </h2>

          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted-foreground text-pretty">
            {isEs
              ? 'Servicios enfocados en recubrimientos de pisos en California con alcance claro, precios publicados y entregas planeadas para cotizar a tiempo.'
              : 'Focused California floor-coatings services with a clear scope, posted credit or cash pricing, and turnaround dates you can bid around.'}
          </p>
        </AnimatedContent>

        {/* Simple Hairline-Divided Numbered Rows */}
        <div className="mt-12 sm:mt-14 border-t border-border divide-y divide-border">
          {serviceRows.map((row) => (
            <button
              key={row.index}
              type="button"
              onClick={() => handleRowAction(row.action)}
              className="group w-full py-8 sm:py-9 text-left grid grid-cols-1 md:grid-cols-[52px_minmax(0,0.85fr)_minmax(0,1.35fr)_auto] items-start gap-x-8 gap-y-4 transition-colors hover:bg-muted/25 -mx-4 px-4 rounded-2xl cursor-pointer"
            >
              <span className="font-mono text-[12px] font-medium text-muted-foreground tabular-nums pt-1.5">
                {row.index}
              </span>

              <div className="min-w-0">
                <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] leading-snug text-foreground group-hover:text-primary transition-colors">
                  {row.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] font-medium text-muted-foreground tabular-nums">
                  {row.priceLine}
                </p>
              </div>

              <div className="min-w-0 flex flex-col gap-3.5">
                <p className="text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
                  {row.description}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {row.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-[12px] font-medium text-foreground/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:pt-0.5 flex justify-start md:justify-end">
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Launch Trade Scope: Borderless 4-Column Grid */}
        <div className="mt-16 pt-16 border-t border-border">
          <AnimatedContent
            distance={32}
            duration={0.7}
            threshold={0.12}
            className="text-center max-w-2xl mx-auto"
          >
            <h3 className="text-[30px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground text-balance">
              {isEs
                ? 'Cuatro alcances de recubrimientos en California'
                : 'Four core California floor-coating scopes'}
            </h3>
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[14px] font-medium text-muted-foreground">
              <button
                type="button"
                onClick={() => onBrowseProjects?.()}
                className="inline-flex min-h-10 items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
              >
                <span>{isEs ? 'Explorar tienda CA' : 'Browse CA store'}</span>
                <ChevronRightIcon className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStartProject?.('sourcing')}
                className="inline-flex min-h-10 items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
              >
                <span>{isEs ? 'Guardar búsqueda semanal' : 'Save weekly search'}</span>
                <ChevronRightIcon className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={36}
            duration={0.75}
            stagger={0.05}
            threshold={0.1}
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-9 gap-y-10"
          >
            {supportedFinishes.map((chip) => {
              const ScopeIcon = SCOPE_ICONS[chip.code] ?? LayersIcon;
              return (
                <div key={chip.code} className="flex flex-col items-start text-left">
                  <div className="flex items-center gap-2.5">
                    <ScopeIcon className="size-6 text-primary shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-medium text-muted-foreground">
                      CSI {chip.csiCode}
                    </span>
                  </div>

                  <h4 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-foreground">
                    {chip.label}
                  </h4>

                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {chip.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      onBrowseScope ? onBrowseScope(chip.code) : onBrowseProjects?.()
                    }
                    className="mt-4 inline-flex min-h-10 items-center gap-1 text-[13.5px] font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>
                      {isEs ? `Ver leads de ${chip.label}` : `Browse ${chip.label} leads`}
                    </span>
                    <ChevronRightIcon className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
