import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  MapPinIcon,
  UsersIcon,
} from './Icons';
import { useLanguage } from '../context/LanguageContext';
import type { CommercialProjectItem } from '../data/planpantherData';

interface ProjectDetailPageProps {
  code: string;
  onBackToProjects: () => void;
  onViewPricing: () => void;
  onSignIn: () => void;
}

const SCOPE_LABELS: Record<'en' | 'es', Record<string, string>> = {
  en: {
    EPX: 'Epoxy',
    UC: 'Urethane Cement',
    PC: 'Polished Concrete',
    SC: 'Sealed Concrete',
  },
  es: {
    EPX: 'Epóxico',
    UC: 'Cemento Uretano',
    PC: 'Concreto Pulido',
    SC: 'Concreto Sellado',
  },
};

export function ProjectDetailPage({
  code,
  onBackToProjects,
  onViewPricing,
  onSignIn,
}: ProjectDetailPageProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const projects = data.projectSearchPage.projects as CommercialProjectItem[];
  const project = projects.find((p) => p.id === code);

  if (!project) {
    return (
      <section className="bg-background py-16 min-h-[70vh]">
        <div className="mx-auto max-w-2xl px-5 text-center flex flex-col items-center gap-4">
          <span className="text-xs font-semibold text-primary">
            {isEs ? 'Proyecto no encontrado' : 'Project not found'}
          </span>
          <h1 className="display text-4xl text-foreground">
            {isEs ? `Código ${code} no disponible` : `Code ${code} not found`}
          </h1>
          <p className="text-muted-foreground">
            {isEs
              ? 'Este código de proyecto no está en la vista previa de la tienda.'
              : 'This project code is not in the current preview store catalog.'}
          </p>
          <button
            type="button"
            onClick={onBackToProjects}
            className="min-h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 hover:opacity-92 transition-opacity cursor-pointer"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span>{isEs ? 'Volver a proyectos' : 'Back to projects'}</span>
          </button>
        </div>
      </section>
    );
  }

  const isUnavailable = !project.processed && project.daysUntilDue <= 2;

  const deliverables = isEs
    ? [
        {
          title: 'Planos medidos',
          detail: `${project.deliverableSummary.measuredRooms} áreas medidas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF zócalo · ${project.deliverableSummary.jointFillLf.toLocaleString()} LF juntas`,
        },
        {
          title: 'Reporte de recubrimientos (PDF)',
          detail: 'Cantidades por alcance con factor de desperdicio, notas de material y estimado de juntas',
        },
        {
          title: 'Resumen de especificaciones',
          detail: `${project.deliverableSummary.specPagesReviewed} páginas revisadas · leyenda de acabados, exclusiones y estatus salarial`,
        },
        {
          title: 'Lista de postores confirmados',
          detail: `${project.gcCount} contratistas generales confirmados (empresa y contacto según disponibilidad)`,
        },
        {
          title: 'Detalles del proyecto',
          detail: 'Dirección exacta de obra, propietario, arquitecto, recorrido e instrucciones de entrega',
        },
        {
          title: 'Documentos del proyecto',
          detail: `${project.deliverableSummary.documentCount} archivos de planos, especificaciones y adendas (donde tengamos derecho a compartirlos)`,
        },
      ]
    : [
        {
          title: 'Measured plans',
          detail: `${project.deliverableSummary.measuredRooms} measured areas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF cove base · ${project.deliverableSummary.jointFillLf.toLocaleString()} LF joints`,
        },
        {
          title: 'Coatings report (PDF)',
          detail: 'Quantities per scope with waste factor, material notes, and joint-fill estimate',
        },
        {
          title: 'Spec summary',
          detail: `${project.deliverableSummary.specPagesReviewed} spec pages reviewed · finish legend, exclusions, and prevailing wage status`,
        },
        {
          title: 'Bidder list',
          detail: `${project.gcCount} confirmed GCs with company and contact info as available`,
        },
        {
          title: 'Project details',
          detail: 'Full street address, owner & architect, walkthrough details, and bid instructions',
        },
        {
          title: 'Project documents',
          detail: `${project.deliverableSummary.documentCount} plan, spec, and addenda files (where PlanPanther has the right to share them)`,
        },
      ];

  return (
    <section className="bg-background py-8 lg:py-14 min-h-[80vh]">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            <span>{isEs ? 'Volver a la tienda CA' : 'Back to CA Store'}</span>
          </button>
          <span className="font-mono text-xs text-muted-foreground">
            {isEs ? 'Vista previa · Código' : 'Store preview · Code'} {project.id}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left: Free Basic Project Info */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-ink text-ink-foreground font-mono text-xs font-bold">
                  {project.id}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] font-semibold ${
                    isUnavailable
                      ? 'bg-destructive/12 text-destructive'
                      : project.processed
                        ? 'bg-success-surface text-success'
                        : 'bg-muted text-foreground'
                  }`}
                >
                  {project.status}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-muted/65 border border-border/70 text-xs font-medium text-foreground">
                  {project.wageType}
                </span>
              </div>

              <h1 className="display text-3xl sm:text-4xl md:text-[42px] leading-[1.04] text-foreground">
                {project.title}
              </h1>

              {/* Free basic info grid (intentionally omits street address & GC names) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-border text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPinIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-foreground">
                      {project.city}, {project.county}, {project.state}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {isEs
                        ? 'La dirección exacta se desbloquea con el paquete'
                        : 'Full street address unlocks with package'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CalendarIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-foreground tabular-nums">
                      {isEs ? 'Cierre:' : 'Bid due:'} {project.bidDue}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {isEs ? 'Visita:' : 'Walkthrough:'} {project.walkthroughDate}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <UsersIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-foreground tabular-nums">
                      {project.gcCount}{' '}
                      {isEs ? 'GCs confirmados' : 'confirmed GCs'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {isEs
                        ? 'Otros contratistas generales también pueden estar licitando.'
                        : 'Other GCs may also be bidding.'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="font-semibold text-foreground">
                    {project.projectType} · {project.sector}
                  </div>
                  <div className="text-xs text-muted-foreground tabular-nums">
                    ~{project.estimatedSf.toLocaleString()} {isEs ? 'pies² est.' : 'est. sq ft'} ·{' '}
                    {project.cashTier}
                  </div>
                </div>
              </div>

              {/* Floor-Coating Scopes */}
              <div className="pt-3 border-t border-border">
                <span className="text-xs font-semibold text-muted-foreground block mb-2">
                  {isEs ? 'Alcances de recubrimiento' : 'Floor-coating scopes'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.finishes.map((scope) => (
                    <span
                      key={scope}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-border bg-muted/65 text-xs font-semibold text-foreground"
                    >
                      <span className="font-mono text-primary">{scope}</span>
                      <span>{SCOPE_LABELS[lang][scope] ?? scope}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Locked Package Panel */}
          <aside className="col-span-12 lg:col-span-5 rounded-2xl border border-ink-border bg-ink text-ink-foreground p-6 sm:p-7 shadow-sheet flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-ink-border">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary-bright block">
                  {isEs ? 'Paquete bloqueado' : 'Locked scope package'}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink-foreground mt-0.5">
                  {isEs ? '6 entregables incluidos' : '6 deliverables included'}
                </h2>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-bold text-primary-bright">
                  {isEs ? '1 crédito' : '1 credit'}
                </div>
                <div className="font-mono text-xs text-ink-muted tabular-nums">
                  {isEs ? `o $${project.cashPrice} efectivo` : `or $${project.cashPrice} cash`}
                </div>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {deliverables.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5 text-sm">
                  <CheckCircleIcon
                    className="size-4 text-primary-bright mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-semibold text-ink-foreground">{item.title}</div>
                    <div className="text-xs text-ink-muted leading-snug">{item.detail}</div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="border-t border-ink-border pt-4 text-xs text-ink-muted leading-relaxed">
              {isEs
                ? 'Acceso permanente en Mis Proyectos: descarga 1 PDF combinado + archivos originales, con actualizaciones gratis de adendas, fechas límite y nuevos postores.'
                : 'Permanent My Projects access: download 1 combined PDF + original-format files, with free addenda, due-date, and new bidder updates.'}
            </p>

            {isUnavailable ? (
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="min-h-12 w-full rounded-full bg-ink-surface border border-ink-border text-ink-muted text-sm font-semibold cursor-not-allowed px-5"
                >
                  {isEs
                    ? 'No disponible (dentro de 2 días del cierre)'
                    : 'Unavailable (within 2 days of bid due)'}
                </button>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {isEs
                    ? 'Este proyecto aún no ha sido procesado y vence en menos de 2 días. Solo los paquetes ya procesados siguen disponibles dentro de la ventana de 2 días.'
                    : 'This project is not yet processed and is within 2 days of bid due. Processed-ahead packages remain unlockable up to bid time.'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onSignIn}
                  className="min-h-12 w-full rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer px-5"
                >
                  <span>
                    {isEs
                      ? `Desbloquear · 1 crédito o $${project.cashPrice} efectivo`
                      : `Unlock · 1 credit or $${project.cashPrice} cash`}
                  </span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onViewPricing}
                  className="min-h-11 w-full rounded-full border border-ink-border text-ink-foreground text-xs font-semibold hover:border-primary-bright transition-colors cursor-pointer px-4"
                >
                  {isEs
                    ? 'Comparar planes de créditos ($100–$150/proyecto)'
                    : 'Compare credit plans ($100–$150/project)'}
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
