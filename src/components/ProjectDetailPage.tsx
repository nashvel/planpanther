import { useState } from 'react';
import {
  ArrowLeftIcon,
  BookmarkIcon,
  CalendarIcon,
  CheckCircleIcon,
  LockIcon,
  MapPinIcon,
  MoonIcon,
  SunIcon,
  UsersIcon,
} from './Icons';
import { PROJECT_THUMBNAILS, STORE_SCOPE_META } from './StorePackageCard';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import type { CommercialProjectItem } from '../data/planpantherData';

type DeliverableIconKind = 'pdf' | 'plan' | 'spec' | 'csv' | 'doc' | 'zip';

const FILE_ICON_STYLES: Record<
  DeliverableIconKind,
  { badge: string; label: string; accent: string }
> = {
  pdf: { badge: '#DC2626', label: 'PDF', accent: 'rgba(220, 38, 38, 0.14)' },
  plan: { badge: '#0071B6', label: 'PLAN', accent: 'rgba(0, 113, 182, 0.14)' },
  spec: { badge: '#D97706', label: 'SPEC', accent: 'rgba(217, 119, 6, 0.14)' },
  csv: { badge: '#059669', label: 'CSV', accent: 'rgba(5, 150, 105, 0.14)' },
  doc: { badge: '#475569', label: 'DOC', accent: 'rgba(71, 85, 105, 0.16)' },
  zip: { badge: '#4F46E5', label: 'ZIP', accent: 'rgba(79, 70, 229, 0.14)' },
};

function DeliverableFileIcon({
  kind,
  size = 'md',
}: {
  kind: DeliverableIconKind;
  size?: 'md' | 'lg';
}) {
  const style = FILE_ICON_STYLES[kind];
  const dims = size === 'lg' ? 'w-10 h-11' : 'w-8 h-9';

  return (
    <svg
      viewBox="0 0 36 42"
      fill="none"
      aria-hidden="true"
      className={`${dims} shrink-0 select-none`}
    >
      {/* Document body */}
      <path
        d="M5 3.5C5 2.11929 6.11929 1 7.5 1H23.2L33 10.8V38.5C33 39.8807 31.8807 41 30.5 41H7.5C6.11929 41 5 39.8807 5 38.5V3.5Z"
        fill="var(--card)"
        stroke="var(--border)"
        strokeWidth="1.4"
      />
      {/* Folded top-right corner */}
      <path
        d="M23 1.2V8.8C23 9.90457 23.8954 10.8 25 10.8H32.8"
        fill={style.accent}
        stroke="var(--border)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Subtle document lines */}
      <rect x="9.5" y="10" width="9.5" height="2" rx="1" fill="var(--muted-foreground)" fillOpacity="0.35" />
      <rect x="9.5" y="14.5" width="16.5" height="2" rx="1" fill="var(--muted-foreground)" fillOpacity="0.28" />
      <rect x="9.5" y="19" width="13.5" height="2" rx="1" fill="var(--muted-foreground)" fillOpacity="0.22" />
      {/* Authentic format ribbon badge */}
      <rect x="1.5" y="24" width="27" height="12" rx="3" fill={style.badge} />
      <text
        x="15"
        y="32.4"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.4"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.04em"
      >
        {style.label}
      </text>
    </svg>
  );
}

interface ProjectDetailPageProps {
  code: string;
  onBackToProjects: () => void;
  onOpenProject: (code: string) => void;
  onViewPricing: () => void;
  onSignIn: () => void;
  onSaveSearch?: () => void;
}

export function ProjectDetailPage({
  code,
  onBackToProjects,
  onOpenProject,
  onViewPricing,
  onSignIn,
  onSaveSearch,
}: ProjectDetailPageProps) {
  const { lang, data } = useLanguage();
  const { resolved: theme, setPreference: setThemePreference } = useTheme();
  const isEs = lang === 'es';
  const projects = data.projectSearchPage.projects as CommercialProjectItem[];
  const project = projects.find((p) => p.id === code);

  const [stageTab, setStageTab] = useState<'visual' | 'package'>('visual');
  const [selectedFileIdx, setSelectedFileIdx] = useState<number>(0);

  if (!project) {
    return (
      <section className="bg-background py-16 min-h-[75vh]">
        <div className="mx-auto max-w-2xl px-5 text-center flex flex-col items-center gap-4">
          <span className="text-xs font-semibold text-primary">
            {isEs ? 'Proyecto no encontrado' : 'Project not found'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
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
            <span>{isEs ? 'Volver a la tienda' : 'Back to CA Bid Store'}</span>
          </button>
        </div>
      </section>
    );
  }

  const isFree = Boolean(project.isFree);
  const unlockedSample = project.unlockedSample;
  const isUnavailable = !project.processed && project.daysUntilDue <= 2;
  const heroImage =
    PROJECT_THUMBNAILS[project.id] ?? '/assets/marketplace/scope_cold_storage_epoxy.jpg';

  const statusConfig = isFree
    ? {
        bg: 'bg-success-surface text-success',
        dot: 'bg-success',
        label: isEs ? 'Gratis · $0' : 'Free bid · $0',
      }
    : isUnavailable
      ? {
          bg: 'bg-destructive/12 text-destructive',
          dot: 'bg-destructive',
          label: isEs ? 'No disponible (≤ 2 d)' : 'Unavailable (≤ 2d)',
        }
      : project.processed
        ? {
            bg: 'bg-success-surface text-success',
            dot: 'bg-success',
            label: isEs ? 'Listo ahora' : 'Ready now',
          }
        : {
            bg: 'bg-primary/12 text-primary',
            dot: 'bg-primary',
            label: isEs ? 'Entrega 48 h' : '48-hr turnaround',
          };

  const deliverables: Array<{
    title: string;
    fileName: string;
    format: string;
    meta: string;
    detail: string;
    icon: DeliverableIconKind;
  }> = isEs
    ? [
        {
          title: 'Planos medidos',
          fileName: `01_Planos_Medidos_${project.id}.pdf`,
          format: 'PDF',
          meta: `${project.deliverableSummary.measuredRooms} áreas`,
          detail: `${project.deliverableSummary.measuredRooms} áreas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF zócalo · ${project.deliverableSummary.jointFillLf.toLocaleString()} LF juntas`,
          icon: 'plan',
        },
        {
          title: 'Reporte de recubrimientos',
          fileName: `02_Reporte_Recubrimientos_${project.id}.pdf`,
          format: 'PDF',
          meta: `${project.finishes.length} alcances`,
          detail: 'Cantidades por alcance con desperdicio, notas de material y juntas',
          icon: 'pdf',
        },
        {
          title: 'Resumen de especificaciones',
          fileName: `03_Resumen_Especificaciones_${project.id}.pdf`,
          format: 'PDF',
          meta: `${project.deliverableSummary.specPagesReviewed} págs`,
          detail: `${project.deliverableSummary.specPagesReviewed} páginas revisadas · acabados, exclusiones y salario`,
          icon: 'spec',
        },
        {
          title: 'Lista de postores confirmados',
          fileName: `04_Postores_Confirmados_${project.id}.csv`,
          format: 'PDF / CSV',
          meta: `${project.gcCount} GCs`,
          detail: `${project.gcCount} GCs confirmados (empresa y contacto disponible)`,
          icon: 'csv',
        },
        {
          title: 'Detalles del proyecto',
          fileName: `05_Detalles_Proyecto_${project.id}.pdf`,
          format: 'PDF',
          meta: project.wageType,
          detail: 'Dirección completa, propietario, arquitecto, visita e instrucciones',
          icon: 'doc',
        },
        {
          title: 'Documentos originales del proyecto',
          fileName: `06_Planos_Adendas_${project.id}.zip`,
          format: 'ZIP',
          meta: `${project.deliverableSummary.documentCount} archivos`,
          detail: `${project.deliverableSummary.documentCount} planos, specs y adendas (donde sean compartibles)`,
          icon: 'zip',
        },
      ]
    : [
        {
          title: 'Measured plans',
          fileName: `01_Measured_Plans_${project.id}.pdf`,
          format: 'PDF',
          meta: `${project.deliverableSummary.measuredRooms} areas`,
          detail: `${project.deliverableSummary.measuredRooms} areas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF cove · ${project.deliverableSummary.jointFillLf.toLocaleString()} LF joints`,
          icon: 'plan',
        },
        {
          title: 'Coatings takeoff report',
          fileName: `02_Coatings_Takeoff_Report_${project.id}.pdf`,
          format: 'PDF',
          meta: `${project.finishes.length} scopes`,
          detail: 'Quantities per scope with waste factor, material notes, and joint fill',
          icon: 'pdf',
        },
        {
          title: 'Spec summary & finish legend',
          fileName: `03_Spec_Summary_${project.id}.pdf`,
          format: 'PDF',
          meta: `${project.deliverableSummary.specPagesReviewed} pages`,
          detail: `${project.deliverableSummary.specPagesReviewed} spec pages reviewed · finish legend, exclusions, wage status`,
          icon: 'spec',
        },
        {
          title: 'Confirmed bidder list',
          fileName: `04_Confirmed_GC_Bidders_${project.id}.csv`,
          format: 'PDF / CSV',
          meta: `${project.gcCount} GCs`,
          detail: `${project.gcCount} confirmed GCs with company and contact info as available`,
          icon: 'csv',
        },
        {
          title: 'Project details sheet',
          fileName: `05_Project_Details_${project.id}.pdf`,
          format: 'PDF',
          meta: project.wageType,
          detail: 'Full street address, owner & architect, walkthrough, bid instructions',
          icon: 'doc',
        },
        {
          title: 'Original project documents',
          fileName: `06_Source_Plans_Addenda_${project.id}.zip`,
          format: 'ZIP',
          meta: `${project.deliverableSummary.documentCount} files`,
          detail: `${project.deliverableSummary.documentCount} plan, spec, and addenda files (where shareable)`,
          icon: 'zip',
        },
      ];

  const similarProjects = projects
    .filter((p) => p.id !== project.id)
    .sort((a, b) => {
      const aOverlap = a.finishes.filter((f) => project.finishes.includes(f)).length;
      const bOverlap = b.finishes.filter((f) => project.finishes.includes(f)).length;
      const aReady = a.processed ? 1 : 0;
      const bReady = b.processed ? 1 : 0;
      return bOverlap - aOverlap || bReady - aReady;
    })
    .slice(0, 4);

  return (
    <section className="bg-background min-h-[85vh] pb-16">
      <div className="w-full px-4 pt-5 sm:px-6 lg:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_420px] gap-6 items-start">
          {/* Left Full-Bleed Visual Stage + Free Basic Info Spec Strip */}
          <div className="min-w-0 flex flex-col gap-5">
            <div className="relative overflow-hidden rounded-[20px] border border-border bg-card">
              {/* Top-Right Floating Controls Pill (adapts cleanly between photo stage and file vault) */}
              <div className="absolute right-3.5 top-2.5 z-20 flex items-center gap-1.5">
                <div
                  className={`inline-flex items-center rounded-full border p-0.5 transition-colors ${
                    stageTab === 'visual'
                      ? 'border-white/15 bg-black/60 backdrop-blur-md'
                      : 'border-border bg-muted/80'
                  }`}
                  role="tablist"
                  aria-label={isEs ? 'Vista del paquete' : 'Project preview mode'}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stageTab === 'visual'}
                    onClick={() => setStageTab('visual')}
                    className={`h-8 rounded-full px-3 text-[12px] font-medium transition-colors cursor-pointer ${
                      stageTab === 'visual'
                        ? 'bg-white text-[#0B121A]'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isEs ? 'Vista de obra' : 'Scope preview'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stageTab === 'package'}
                    onClick={() => setStageTab('package')}
                    className={`h-8 rounded-full px-3 text-[12px] font-medium transition-colors cursor-pointer ${
                      stageTab === 'package'
                        ? 'bg-card text-foreground shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {isEs ? '6 entregables' : '6 deliverables'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setThemePreference(theme === 'dark' ? 'light' : 'dark')}
                  aria-label={
                    theme === 'dark'
                      ? isEs
                        ? 'Modo claro'
                        : 'Light mode'
                      : isEs
                        ? 'Modo oscuro'
                        : 'Dark mode'
                  }
                  className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    stageTab === 'visual'
                      ? 'border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-black/80'
                      : 'border-border bg-card text-foreground hover:border-foreground/25'
                  }`}
                >
                  {theme === 'dark' ? (
                    <SunIcon className="size-4" aria-hidden="true" />
                  ) : (
                    <MoonIcon className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {stageTab === 'visual' ? (
                <div className="relative aspect-[16/10] w-full bg-muted">
                  <img
                    src={heroImage}
                    alt={project.title}
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover block"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-black/15"
                  />

                  <div className="absolute inset-x-5 bottom-5 z-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md tabular-nums">
                        #{project.id} · {project.city}, {project.county}, {project.state}
                      </span>
                      <p className="mt-2 text-[13px] font-medium text-white/90 tabular-nums">
                        ~{project.estimatedSf.toLocaleString()} {isEs ? 'pies² est.' : 'est. sq ft'} ·{' '}
                        {project.deliverableSummary.measuredRooms}{' '}
                        {isEs ? 'áreas medidas' : 'measured areas'} ·{' '}
                        {(
                          project.deliverableSummary.coveBaseLf +
                          project.deliverableSummary.jointFillLf
                        ).toLocaleString()}{' '}
                        LF
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStageTab('package')}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3.5 text-[12px] font-semibold text-white backdrop-blur-md hover:bg-black/75 transition-colors cursor-pointer"
                    >
                      {isFree ? (
                        <CheckCircleIcon className="size-3.5 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <LockIcon className="size-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isFree
                          ? isEs
                            ? 'Ver 6 entregables gratis'
                            : 'Open 6 free deliverables'
                          : isEs
                            ? 'Inspeccionar 6 entregables'
                            : 'Inspect 6 deliverables'}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-card flex flex-col">
                  {/* Top Vault Breadcrumb Bar (aligned with floating top-right tab controls) */}
                  <div className="min-h-[56px] flex items-center border-b border-border/80 bg-muted/30 px-5 pt-14 pb-3 sm:py-3 sm:pr-72">
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                        className="size-4 text-primary shrink-0"
                      >
                        <path
                          d="M2.5 5.5C2.5 4.39543 3.39543 3.5 4.5 3.5H7.7L9.3 5.2H15.5C16.6046 5.2 17.5 6.09543 17.5 7.2V14.5C17.5 15.6046 16.6046 16.5 15.5 16.5H4.5C3.39543 16.5 2.5 15.6046 2.5 14.5V5.5Z"
                          fill="currentColor"
                          fillOpacity="0.16"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-medium text-muted-foreground">
                        {isEs ? 'Mis Proyectos' : 'My Projects'}
                      </span>
                      <span className="text-muted-foreground/50">/</span>
                      <span className="font-mono font-semibold text-foreground tabular-nums">
                        #{project.id}
                      </span>
                      <span className="text-muted-foreground hidden sm:inline">·</span>
                      <span className="font-mono text-[11.5px] text-muted-foreground tabular-nums">
                        1 PDF + {project.deliverableSummary.documentCount}{' '}
                        {isEs ? 'archivos fuente' : 'source files'}
                      </span>
                    </div>
                  </div>

                  {/* Hero Combined Master PDF Row */}
                  <div className="border-b border-border/80 bg-primary/[0.04] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <DeliverableFileIcon kind="pdf" size="lg" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate font-mono text-[13px] sm:text-[13.5px] font-semibold text-foreground">
                            PlanPanther_{project.id}_Bid_Package.pdf
                          </span>
                          <span className="inline-flex items-center rounded-md bg-primary/12 px-2 py-0.5 text-[10.5px] font-semibold text-primary">
                            {isEs ? 'Paquete combinado' : 'Master PDF'}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] text-muted-foreground tabular-nums">
                          {isEs
                            ? `6 secciones en 1 PDF listo para licitar · ${project.deliverableSummary.measuredRooms} áreas · ${project.deliverableSummary.specPagesReviewed} págs de specs · ${project.gcCount} GCs`
                            : `All 6 bid sections in 1 ready-to-bid PDF · ${project.deliverableSummary.measuredRooms} areas · ${project.deliverableSummary.specPagesReviewed} spec pages · ${project.gcCount} GCs`}
                        </p>
                      </div>
                    </div>

                    {isFree && unlockedSample ? (
                      <button
                        type="button"
                        onClick={onSignIn}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#047857] px-4 text-[12px] font-semibold text-white hover:bg-[#065F46] transition-colors cursor-pointer shrink-0"
                      >
                        <LockIcon className="size-3.5" aria-hidden="true" />
                        <span>
                          {isEs ? 'Inicia sesión gratis · Descargar PDF' : 'Sign in free ($0) · Download PDF'}
                        </span>
                      </button>
                    ) : isUnavailable ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1.5 text-[11.5px] font-semibold text-muted-foreground shrink-0">
                        <LockIcon className="size-3.5" aria-hidden="true" />
                        <span>{isEs ? 'Corte ≤ 2 d' : '2-day cutoff'}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={onSignIn}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-[12px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer shrink-0"
                      >
                        <LockIcon className="size-3.5" aria-hidden="true" />
                        <span>
                          {isEs
                            ? `Desbloquear PDF · $${project.cashPrice}`
                            : `Unlock PDF · $${project.cashPrice}`}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Structured 6-File Vault Table */}
                  <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_96px_92px] items-center gap-3 border-b border-border/70 bg-muted/20 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                    <span>{isEs ? 'Archivo / Sección incluida' : 'Included file & contents'}</span>
                    <span>{isEs ? 'Formato' : 'Format'}</span>
                    <span className="text-right">{isEs ? 'Estado' : 'Status'}</span>
                  </div>

                  <ul className="divide-y divide-border/70">
                    {deliverables.map((item, idx) => {
                      const interactiveFree = Boolean(isFree && unlockedSample);
                      const isSelectedFree = interactiveFree && selectedFileIdx === idx;
                      return (
                        <li
                          key={item.fileName}
                          role={interactiveFree ? 'button' : undefined}
                          tabIndex={interactiveFree ? 0 : undefined}
                          aria-pressed={interactiveFree ? isSelectedFree : undefined}
                          onClick={interactiveFree ? () => setSelectedFileIdx(idx) : undefined}
                          onKeyDown={
                            interactiveFree
                              ? (e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    setSelectedFileIdx(idx);
                                  }
                                }
                              : undefined
                          }
                          className={`grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_96px_92px] items-center gap-2.5 sm:gap-3 px-5 py-3.5 transition-colors ${
                            interactiveFree ? 'cursor-pointer' : ''
                          } ${
                            isSelectedFree
                              ? 'bg-primary/[0.06]'
                              : 'hover:bg-muted/25'
                          }`}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <DeliverableFileIcon kind={item.icon} />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span className="text-[13.5px] font-semibold text-foreground">
                                  {item.title}
                                </span>
                                <span className="truncate font-mono text-[11px] text-muted-foreground">
                                  {item.fileName}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[12px] leading-snug text-muted-foreground">
                                {item.detail}
                              </p>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-0.5 pl-11 sm:pl-0">
                            <span className="font-mono text-[11.5px] font-semibold text-foreground">
                              {item.format}
                            </span>
                            <span className="text-[11px] text-muted-foreground tabular-nums">
                              {item.meta}
                            </span>
                          </div>

                          <div className="hidden sm:flex items-center justify-end">
                            {isFree ? (
                              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-success">
                                <CheckCircleIcon className="size-3.5" aria-hidden="true" />
                                <span>{isEs ? 'Vista previa' : 'Preview'}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
                                <LockIcon className="size-3.5 opacity-75" aria-hidden="true" />
                                <span>{isEs ? 'Bloqueado' : 'Locked'}</span>
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Live Teaser File Inspector with Blurred High-Value Fields -> Free Sign-In Gate */}
                  {isFree && unlockedSample && (
                    <div className="border-t border-border/80 bg-muted/20 px-5 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/70">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="inline-flex items-center rounded-md bg-success-surface px-2 py-0.5 font-mono text-[10.5px] font-semibold text-success">
                            {isEs ? 'VISTA PREVIA GRATIS' : 'FREE PREVIEW'}
                          </span>
                          <span className="truncate font-mono text-[12px] font-semibold text-foreground">
                            {deliverables[selectedFileIdx]?.fileName}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={onSignIn}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#047857] px-3 py-1 text-[11.5px] font-semibold text-white hover:bg-[#065F46] transition-colors cursor-pointer"
                        >
                          <LockIcon className="size-3" aria-hidden="true" />
                          <span>
                            {isEs ? 'Revelar todo gratis ($0)' : 'Sign in free ($0) to reveal all'}
                          </span>
                        </button>
                      </div>

                      {(selectedFileIdx === 0 || selectedFileIdx === 1) && (
                        <div className="mt-3 flex flex-col gap-3">
                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[520px] text-left text-[12.5px] border-collapse">
                              <thead>
                                <tr className="border-b border-border/70 text-[11px] uppercase tracking-[0.05em] text-muted-foreground">
                                  <th className="py-2 pr-3">{isEs ? 'Área medida' : 'Measured area'}</th>
                                  <th className="px-2 py-2">{isEs ? 'Alcance' : 'Scope'}</th>
                                  <th className="px-2 py-2">{isEs ? 'Sistema' : 'System'}</th>
                                  <th className="px-2 py-2 text-right">SF</th>
                                  <th className="px-2 py-2 text-right">{isEs ? 'Zócalo' : 'Cove LF'}</th>
                                  <th className="pl-2 py-2 text-right">{isEs ? 'Juntas' : 'Joints LF'}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border/60 tabular-nums">
                                {unlockedSample.takeoffRows.map((row, rowIdx) => {
                                  const isBlurredRow = rowIdx > 0;
                                  return (
                                    <tr key={row.area}>
                                      <td className="py-2.5 pr-3 font-semibold text-foreground">{row.area}</td>
                                      <td className="px-2 py-2.5 font-mono font-semibold text-primary">{row.scope}</td>
                                      <td className="px-2 py-2.5 text-muted-foreground">{row.system}</td>
                                      <td className="px-2 py-2.5 text-right font-mono text-foreground">
                                        {isBlurredRow ? (
                                          <>
                                            <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-80">
                                              {row.sf.toLocaleString()}
                                            </span>
                                            <span className="sr-only">
                                              {isEs ? 'Inicia sesión gratis para ver' : 'Sign in free to reveal'}
                                            </span>
                                          </>
                                        ) : (
                                          row.sf.toLocaleString()
                                        )}
                                      </td>
                                      <td className="px-2 py-2.5 text-right font-mono text-muted-foreground">
                                        {isBlurredRow ? (
                                          <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-80">
                                            {row.coveLf.toLocaleString()}
                                          </span>
                                        ) : (
                                          row.coveLf.toLocaleString()
                                        )}
                                      </td>
                                      <td className="pl-2 py-2.5 text-right font-mono text-muted-foreground">
                                        {isBlurredRow ? (
                                          <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-80">
                                            {row.jointsLf.toLocaleString()}
                                          </span>
                                        ) : (
                                          row.jointsLf.toLocaleString()
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/85 px-3.5 py-2.5 text-[12px]">
                            <span className="inline-flex items-center gap-2 text-muted-foreground">
                              <LockIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                              <span>
                                {isEs
                                  ? 'Las cantidades exactas de 4 áreas adicionales y los planos medidos en PDF se desbloquean gratis al iniciar sesión.'
                                  : 'Exact quantities for the remaining areas and full measured PDF plans unlock free when you sign in.'}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={onSignIn}
                              className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                            >
                              {isEs ? 'Iniciar sesión gratis ($0)' : 'Sign in free ($0)'}
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedFileIdx === 2 && (
                        <div className="mt-3 flex flex-col gap-3">
                          <ul className="flex flex-col gap-2 text-[12.5px] text-foreground/90">
                            {unlockedSample.specNotes.map((note, noteIdx) => {
                              const isBlurredNote = noteIdx >= 2;
                              return (
                                <li key={note} className="flex items-start gap-2">
                                  {isBlurredNote ? (
                                    <LockIcon className="size-3.5 text-muted-foreground mt-0.5 shrink-0" aria-hidden="true" />
                                  ) : (
                                    <CheckCircleIcon className="size-3.5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                                  )}
                                  {isBlurredNote ? (
                                    <>
                                      <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-80">
                                        {note}
                                      </span>
                                      <span className="sr-only">
                                        {isEs ? 'Exclusión oculta hasta iniciar sesión gratis' : 'Spec exclusion hidden until free sign in'}
                                      </span>
                                    </>
                                  ) : (
                                    <span>{note}</span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/85 px-3.5 py-2.5 text-[12px]">
                            <span className="text-muted-foreground">
                              {isEs
                                ? 'Inicia sesión gratis ($0) para ver requisitos de cuarzo antiderrapante y exclusiones críticas.'
                                : 'Sign in free ($0) to read slip-resistance specs and flagged bid exclusions.'}
                            </span>
                            <button
                              type="button"
                              onClick={onSignIn}
                              className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                            >
                              {isEs ? 'Revelar exclusiones' : 'Reveal exclusions'}
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedFileIdx === 3 && (
                        <div className="mt-3 flex flex-col gap-3">
                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[520px] text-left text-[12.5px] border-collapse">
                              <thead>
                                <tr className="border-b border-border/70 text-[11px] uppercase tracking-[0.05em] text-muted-foreground">
                                  <th className="py-2 pr-3">{isEs ? 'Contratista General' : 'General Contractor'}</th>
                                  <th className="px-2 py-2">{isEs ? 'Contacto' : 'Contact'}</th>
                                  <th className="px-2 py-2">{isEs ? 'Correo directo' : 'Direct email'}</th>
                                  <th className="pl-2 py-2 text-right">{isEs ? 'Teléfono' : 'Phone'}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border/60">
                                {unlockedSample.bidders.map((b) => (
                                  <tr key={b.company}>
                                    <td className="py-2.5 pr-3 font-semibold text-foreground">{b.company}</td>
                                    <td className="px-2 py-2.5 text-muted-foreground">{b.contact}</td>
                                    <td className="px-2 py-2.5 font-mono text-[11.5px] text-primary">
                                      <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                                        {b.email}
                                      </span>
                                      <span className="sr-only">
                                        {isEs ? 'Correo oculto hasta iniciar sesión gratis' : 'Email hidden until free sign in'}
                                      </span>
                                    </td>
                                    <td className="pl-2 py-2.5 text-right font-mono text-[11.5px] text-muted-foreground tabular-nums">
                                      <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                                        {b.phone}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/85 px-3.5 py-2.5 text-[12px]">
                            <span className="inline-flex items-center gap-2 text-muted-foreground">
                              <LockIcon className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                              <span>
                                {isEs
                                  ? 'Los 4 correos directos, teléfonos y el CSV descargable son gratis al iniciar sesión.'
                                  : 'All 4 direct estimator emails, phone numbers, and the CSV export unlock free with sign in.'}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={onSignIn}
                              className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                            >
                              {isEs ? 'Revelar contactos gratis' : 'Reveal contacts free'}
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedFileIdx === 4 && (
                        <div className="mt-3 flex flex-col gap-3">
                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                            <div>
                              <dt className="text-[11px] text-muted-foreground">{isEs ? 'Dirección de obra' : 'Jobsite street address'}</dt>
                              <dd className="mt-0.5 font-semibold text-foreground">
                                <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                                  {unlockedSample.streetAddress}
                                </span>
                                <span className="sr-only">
                                  {isEs ? 'Dirección oculta hasta iniciar sesión gratis' : 'Address hidden until free sign in'}
                                </span>
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[11px] text-muted-foreground">{isEs ? 'Propietario / Arquitecto' : 'Owner / Architect'}</dt>
                              <dd className="mt-0.5 font-semibold text-foreground">
                                <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                                  {unlockedSample.owner} · {unlockedSample.architect}
                                </span>
                              </dd>
                            </div>
                            <div className="sm:col-span-2">
                              <dt className="text-[11px] text-muted-foreground">{isEs ? 'Instrucciones de licitación' : 'Bid submission instructions'}</dt>
                              <dd className="mt-0.5 text-foreground/90">
                                <span>{unlockedSample.bidInstructions.slice(0, 44)}</span>
                                <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                                  {unlockedSample.bidInstructions.slice(44)}
                                </span>
                              </dd>
                            </div>
                          </dl>
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/85 px-3.5 py-2.5 text-[12px]">
                            <span className="text-muted-foreground">
                              {isEs
                                ? 'Inicia sesión gratis ($0) para ver la dirección exacta, propietario, arquitecto e instrucciones del portal.'
                                : 'Sign in free ($0) to reveal exact street address, owner, architect, and portal bid instructions.'}
                            </span>
                            <button
                              type="button"
                              onClick={onSignIn}
                              className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                            >
                              {isEs ? 'Desbloquear gratis' : 'Unlock free ($0)'}
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedFileIdx === 5 && (
                        <div className="mt-3 flex flex-col gap-3">
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px]">
                            {unlockedSample.sourceFiles.map((file) => (
                              <li key={file.name}>
                                <button
                                  type="button"
                                  onClick={onSignIn}
                                  className="w-full text-left flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-card px-3 py-2.5 hover:border-primary/50 transition-colors cursor-pointer"
                                >
                                  <div className="min-w-0">
                                    <div className="truncate font-mono text-[11.5px] font-semibold text-foreground">{file.name}</div>
                                    <div className="text-[11px] text-muted-foreground">{file.type} · {file.size}</div>
                                  </div>
                                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-semibold text-foreground shrink-0">
                                    <LockIcon className="size-3" aria-hidden="true" />
                                    <span>{isEs ? 'Gratis' : 'Free'}</span>
                                  </span>
                                </button>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/85 px-3.5 py-2.5 text-[12px]">
                            <span className="text-muted-foreground">
                              {isEs
                                ? 'Inicia sesión gratis ($0) para descargar los 4 planos, especificaciones y adendas originales.'
                                : 'Sign in free ($0) to download all 4 original architectural plans, specs, and addenda.'}
                            </span>
                            <button
                              type="button"
                              onClick={onSignIn}
                              className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                            >
                              {isEs ? 'Descargar gratis' : 'Download free'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bottom Permanent Access Status Footer */}
                  <div className="border-t border-border/80 bg-muted/25 px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-[12px]">
                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                      <span className="size-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                      <span>
                        {isFree
                          ? isEs
                            ? 'Licitación gratis ($0): explora la vista previa arriba e inicia sesión sin tarjeta para revelar datos borrosos y descargar todo.'
                            : 'Free bid ($0): explore the preview above, then sign in (no card required) to unblur contacts, quantities, and downloads.'
                          : isEs
                            ? 'Acceso permanente en Mis Proyectos: adendas, cambios de fecha y nuevos postores sin costo extra.'
                            : 'Permanent My Projects access: addenda, due-date changes, and new confirmed bidders sync at no extra cost.'}
                      </span>
                    </span>
                    {!isUnavailable && (
                      <button
                        type="button"
                        onClick={onSignIn}
                        className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                      >
                        {isFree
                          ? isEs
                            ? 'Iniciar sesión gratis ($0)'
                            : 'Sign in free ($0)'
                          : isEs
                            ? 'Desbloquear paquete (1 crédito)'
                            : 'Unlock package (1 credit)'}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Free Basic / Unlocked Project Info Spec Bar */}
            <div className="rounded-[20px] border border-border bg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/80">
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {isFree
                    ? isEs
                      ? 'Detalles completos (Licitación gratis)'
                      : 'Unlocked project details (Free bid)'
                    : isEs
                      ? 'Información básica gratuita'
                      : 'Free basic project info'}
                </span>
                {isFree ? (
                  <button
                    type="button"
                    onClick={onSignIn}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <LockIcon className="size-3.5" aria-hidden="true" />
                    <span>
                      {isEs
                        ? 'Inicia sesión gratis ($0) para revelar dirección, propietario y GCs'
                        : 'Sign in free ($0) to unblur address, owner, and GC contacts'}
                    </span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <LockIcon className="size-3.5" aria-hidden="true" />
                    <span>
                      {isEs
                        ? 'Dirección exacta, propietario, arquitecto y nombres de GCs se muestran al desbloquear'
                        : 'Street address, owner, architect, and GC names unlock with package'}
                    </span>
                  </span>
                )}
              </div>

              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 text-[13.5px]">
                <div className="flex items-start gap-2.5">
                  <MapPinIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[11.5px] text-muted-foreground">
                      {isEs ? 'Ubicación' : 'Location'}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {project.city}, {project.county}
                    </dd>
                    <dd className="text-[12px] text-muted-foreground">
                      {project.region} · {project.state}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <CalendarIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[11.5px] text-muted-foreground">
                      {isEs ? 'Cierre y visita' : 'Bid due & walkthrough'}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground tabular-nums">
                      {project.bidDue}
                    </dd>
                    <dd className="text-[12px] text-muted-foreground">
                      {project.walkthroughDate}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <UsersIcon className="size-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[11.5px] text-muted-foreground">
                      {isEs ? 'GCs confirmados' : 'Confirmed GCs'}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground tabular-nums">
                      {project.gcCount} {isEs ? 'confirmados' : 'confirmed'}
                    </dd>
                    <dd className="text-[12px] text-muted-foreground">
                      {isEs
                        ? 'Otros GCs también pueden licitar.'
                        : 'Other GCs may also be bidding.'}
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-[11.5px] text-muted-foreground">
                    {isEs ? 'Salario y tipo' : 'Wage & project type'}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-foreground">{project.wageType}</dd>
                  <dd className="text-[12px] text-muted-foreground">
                    {project.projectType} · {project.cashTier}
                  </dd>
                </div>
              </dl>

              {isFree && unlockedSample && (
                <div className="mt-5 pt-4 border-t border-border/80 flex flex-col gap-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[12.5px]">
                    <div>
                      <div className="text-[11px] text-muted-foreground">
                        {isEs ? 'Dirección de obra' : 'Street address'}
                      </div>
                      <div className="mt-0.5 font-semibold text-foreground">
                        <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                          {unlockedSample.streetAddress}
                        </span>
                        <span className="sr-only">
                          {isEs ? 'Inicia sesión gratis para revelar' : 'Sign in free to reveal'}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-muted-foreground">
                        {isEs ? 'Propietario' : 'Owner'}
                      </div>
                      <div className="mt-0.5 font-semibold text-foreground">
                        <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                          {unlockedSample.owner}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-muted-foreground">
                        {isEs ? 'Arquitecto' : 'Architect'}
                      </div>
                      <div className="mt-0.5 font-semibold text-foreground">
                        <span aria-hidden="true" className="blur-[5px] select-none pointer-events-none opacity-85">
                          {unlockedSample.architect}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/75 bg-muted/35 px-3.5 py-2 text-[12px]">
                    <span className="text-muted-foreground">
                      {isEs
                        ? 'Paquete gratuito ($0) · Crea tu cuenta gratis para revelar estos campos y descargar los 6 archivos.'
                        : 'Free bid ($0) · Sign in free (no card required) to unblur these fields and download all 6 files.'}
                    </span>
                    <button
                      type="button"
                      onClick={onSignIn}
                      className="font-semibold text-primary hover:underline cursor-pointer shrink-0"
                    >
                      {isEs ? 'Revelar gratis' : 'Unblur free'}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-border/80 flex flex-wrap items-center gap-2">
                {project.finishes.map((scope) => {
                  const meta = STORE_SCOPE_META[scope];
                  return (
                    <span
                      key={scope}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-[12px] font-medium text-foreground"
                    >
                      <span
                        className="size-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: meta?.dotColor ?? 'var(--primary)' }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] font-semibold text-primary">
                        {scope}
                      </span>
                      <span>{meta ? (isEs ? meta.es : meta.en) : scope}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Inspector & Similar California Packages (21st.dev right rail) */}
          <aside className="w-full lg:sticky lg:top-[76px] flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {/* Top Meta Header (mirrors author/badge row) */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-foreground font-mono text-[11px] font-bold text-background"
                  >
                    {project.id.slice(-3)}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate text-[13.5px] font-semibold text-foreground tabular-nums">
                      #{project.id} · {project.city}
                    </div>
                    <div className="truncate text-[12px] text-muted-foreground">
                      {project.sector}
                    </div>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold shrink-0 ${statusConfig.bg}`}
                >
                  <span className={`size-1.5 rounded-full ${statusConfig.dot}`} aria-hidden="true" />
                  <span>{statusConfig.label}</span>
                </span>
              </div>

              {/* Clean Title + Subline */}
              <div>
                <h1 className="text-[22px] sm:text-[24px] font-bold leading-snug tracking-[-0.025em] text-foreground">
                  {project.title}
                </h1>
                <p className="mt-1 text-[13px] text-muted-foreground tabular-nums">
                  ~{project.estimatedSf.toLocaleString()} {isEs ? 'SF' : 'sq ft'} ·{' '}
                  {project.cashTier} · {isEs ? 'Cierre' : 'Due'} {project.bidDue}
                </p>
              </div>

              {/* Stacked Primary + Secondary Action Pills (exact 21st.dev rhythm) */}
              <div className="flex flex-col gap-2.5">
                {isFree && unlockedSample ? (
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (stageTab === 'visual') {
                            setStageTab('package');
                          } else {
                            onSignIn();
                          }
                        }}
                        className="min-h-11 flex-1 rounded-full bg-[#047857] px-5 text-[13.5px] font-semibold text-white hover:bg-[#065F46] transition-colors cursor-pointer"
                      >
                        {stageTab === 'visual'
                          ? isEs
                            ? 'Ver vista previa gratis ($0)'
                            : 'Preview free bid files ($0)'
                          : isEs
                            ? 'Inicia sesión gratis · Desbloquear todo'
                            : 'Sign in free ($0) · Reveal & download'}
                      </button>
                      <button
                        type="button"
                        onClick={() => (onSaveSearch ? onSaveSearch() : onViewPricing())}
                        aria-label={isEs ? 'Guardar búsqueda similar' : 'Save similar search'}
                        title={isEs ? 'Guardar búsqueda semanal' : 'Save weekly search'}
                        className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      >
                        <BookmarkIcon className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="px-1 text-[11.5px] text-muted-foreground">
                      {isEs
                        ? 'Cuenta gratis ($0, sin tarjeta) para revelar correos de GCs, dirección y descargas.'
                        : 'Free account ($0, no card required) unlocks blurred GC contacts, address & downloads.'}
                    </p>
                  </div>
                ) : isUnavailable ? (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="min-h-11 w-full rounded-full border border-border bg-muted px-5 text-[13.5px] font-semibold text-muted-foreground cursor-not-allowed"
                  >
                    {isEs
                      ? 'No disponible (≤ 2 días del cierre)'
                      : 'Unavailable (within 2 days of due)'}
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onSignIn}
                      className="min-h-11 flex-1 rounded-full bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
                    >
                      {isEs
                        ? `Desbloquear · 1 crédito o $${project.cashPrice}`
                        : `Unlock · 1 credit or $${project.cashPrice} cash`}
                    </button>
                    <button
                      type="button"
                      onClick={() => (onSaveSearch ? onSaveSearch() : onViewPricing())}
                      aria-label={isEs ? 'Guardar búsqueda similar' : 'Save similar search'}
                      title={isEs ? 'Guardar búsqueda semanal' : 'Save weekly search'}
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      <BookmarkIcon className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onViewPricing}
                  className="min-h-11 w-full rounded-full border border-border bg-card px-5 text-[13.5px] font-semibold text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
                >
                  {isEs
                    ? 'Comparar planes de créditos ($100–$150/proyecto)'
                    : 'Compare credit plans ($100–$150/project)'}
                </button>
              </div>

              {/* Compact 6-Deliverable Summary List */}
              <div className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/80">
                  <span className="text-[12px] font-semibold text-foreground">
                    {isEs ? '6 entregables incluidos' : '6 deliverables included'}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-primary">
                    {project.processed
                      ? isEs
                        ? 'Descarga inmediata'
                        : 'Instant download'
                      : isUnavailable
                        ? isEs
                          ? 'Corte 2 días'
                          : '2-day cutoff'
                        : isEs
                          ? 'Entrega 48 h'
                          : '48-hr turnaround'}
                  </span>
                </div>
                <ul className="mt-2.5 flex flex-col gap-2 text-[12.5px]">
                  {deliverables.map((item) => (
                    <li key={item.title} className="flex items-start gap-2">
                      <CheckCircleIcon
                        className="size-3.5 text-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-foreground/90 leading-snug">
                        <strong className="font-semibold text-foreground">{item.title}:</strong>{' '}
                        <span className="text-muted-foreground">{item.detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Similar California Packages (2x2 Visual Grid matching 21st.dev "Similar references") */}
            <div>
              <h2 className="text-[13.5px] font-semibold text-foreground mb-3">
                {isEs ? 'Paquetes similares en California' : 'Similar California packages'}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {similarProjects.map((item) => {
                  const thumb =
                    PROJECT_THUMBNAILS[item.id] ??
                    '/assets/marketplace/scope_cold_storage_epoxy.jpg';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenProject(item.id)}
                      className="group text-left flex flex-col gap-1.5 cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-border/80 bg-muted">
                        <img
                          src={thumb}
                          alt={item.title}
                          width={320}
                          height={200}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover block transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <span
                          className={`absolute right-1.5 top-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-md tabular-nums ${
                            item.isFree ? 'bg-emerald-600/85' : 'bg-black/60'
                          }`}
                        >
                          {item.isFree ? (isEs ? 'GRATIS' : 'FREE') : `$${item.cashPrice}`}
                        </span>
                      </div>
                      <span className="truncate text-[12px] font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </span>
                      <span className="truncate text-[11px] text-muted-foreground tabular-nums">
                        #{item.id} · {item.city}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
