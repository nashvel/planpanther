import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeftIcon,
  BookmarkIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LockIcon,
  MapPinIcon,
  UsersIcon,
} from './Icons';
import { PROJECT_THUMBNAILS, STORE_SCOPE_META } from './StorePackageCard';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarksContext';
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

export interface SourceRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ProjectDetailPageProps {
  code: string;
  sourceRect?: SourceRect | null;
  isClosing?: boolean;
  onBackToProjects: () => void;
  onOpenProject: (code: string) => void;
  onViewPricing: () => void;
  onSignIn: () => void;
  onSaveSearch?: () => void;
}

export function ProjectDetailPage({
  code,
  sourceRect = null,
  isClosing = false,
  onBackToProjects,
  onOpenProject,
  onViewPricing,
  onSignIn,
}: ProjectDetailPageProps) {
  const { lang, data } = useLanguage();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const isEs = lang === 'es';
  const projects = data.projectSearchPage.projects as CommercialProjectItem[];
  const project = projects.find((p) => p.id === code);
  const saved = project ? isBookmarked(project.id) : false;

  const [stageTab, setStageTab] = useState<'visual' | 'package'>('visual');
  const [selectedFileIdx, setSelectedFileIdx] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedFileIdx(0);
  }, [code]);

  const currentIdx = projects.findIndex((p) => p.id === code);
  const prevProject =
    currentIdx >= 0 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  // Escape exits full-screen theater first; Left/Right arrows cycle packages in full screen
  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setIsFullscreen(false);
      } else if (event.key === 'ArrowLeft' && prevProject) {
        event.preventDefault();
        onOpenProject(prevProject.id);
      } else if (event.key === 'ArrowRight' && nextProject) {
        event.preventDefault();
        onOpenProject(nextProject.id);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isFullscreen, prevProject, nextProject, onOpenProject]);

  // True 1:1 FLIP enlarge effect ONLY on the left preview stage (right sidebar appears cleanly in place)
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el || !sourceRect) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const targetRect = el.getBoundingClientRect();
    if (!targetRect.width || !targetRect.height) return;

    const dx =
      sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
    const dy =
      sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
    const sx = Math.max(0.18, Math.min(1, sourceRect.width / targetRect.width));
    const sy = Math.max(0.18, Math.min(1, sourceRect.height / targetRect.height));

    const animation = el.animate(
      [
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
          borderRadius: '20px',
          opacity: 0.85,
        },
        {
          transform: 'translate3d(0, 0, 0) scale(1, 1)',
          borderRadius: '20px',
          opacity: 1,
        },
      ],
      {
        duration: 360,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    );

    return () => animation.cancel();
  }, [code, sourceRect]);

  useEffect(() => {
    const el = stageRef.current;
    if (!isClosing || !el || !sourceRect) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const targetRect = el.getBoundingClientRect();
    if (!targetRect.width || !targetRect.height) return;

    const dx =
      sourceRect.left + sourceRect.width / 2 - (targetRect.left + targetRect.width / 2);
    const dy =
      sourceRect.top + sourceRect.height / 2 - (targetRect.top + targetRect.height / 2);
    const sx = Math.max(0.18, Math.min(1, sourceRect.width / targetRect.width));
    const sy = Math.max(0.18, Math.min(1, sourceRect.height / targetRect.height));

    const animation = el.animate(
      [
        {
          transform: 'translate3d(0, 0, 0) scale(1, 1)',
          opacity: 1,
        },
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
          opacity: 0.2,
        },
      ],
      {
        duration: 215,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        fill: 'forwards',
      }
    );

    return () => animation.cancel();
  }, [isClosing, sourceRect]);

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
          {/* Left Full-Bleed Visual Stage (ONLY this stage runs the FLIP card enlarge motion) */}
          <div className="min-w-0 flex flex-col gap-5">
            {isFullscreen && (
              <div
                aria-hidden="true"
                className="fixed inset-x-0 top-14 bottom-0 z-[71] bg-background"
              />
            )}
            <div
              ref={stageRef}
              style={{ transformOrigin: 'center center' }}
              className={
                isFullscreen
                  ? 'fixed inset-x-4 top-[70px] bottom-4 sm:inset-x-6 sm:top-[72px] sm:bottom-6 z-[72] overflow-hidden rounded-[22px] border border-border bg-muted/65 flex items-center justify-center'
                  : 'relative overflow-hidden rounded-[20px] border border-border bg-card will-change-transform'
              }
            >
              {/* Full-Screen Side-Gutter Prev/Next Package Carousel Arrows (21st.dev theater) */}
              {isFullscreen && prevProject && nextProject && (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenProject(prevProject.id)}
                    aria-label={isEs ? `Proyecto anterior (#${prevProject.id})` : `Previous project (#${prevProject.id})`}
                    title={`#${prevProject.id} · ${prevProject.city}`}
                    className="absolute left-3.5 sm:left-5 top-1/2 -translate-y-1/2 z-30 inline-flex size-10 items-center justify-center rounded-full bg-foreground/78 text-background shadow-md backdrop-blur-md hover:bg-foreground transition-colors cursor-pointer"
                  >
                    <ChevronLeftIcon className="size-4.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenProject(nextProject.id)}
                    aria-label={isEs ? `Siguiente proyecto (#${nextProject.id})` : `Next project (#${nextProject.id})`}
                    title={`#${nextProject.id} · ${nextProject.city}`}
                    className="absolute right-3.5 sm:right-5 top-1/2 -translate-y-1/2 z-30 inline-flex size-10 items-center justify-center rounded-full bg-foreground/78 text-background shadow-md backdrop-blur-md hover:bg-foreground transition-colors cursor-pointer"
                  >
                    <ChevronRightIcon className="size-4.5" aria-hidden="true" />
                  </button>
                </>
              )}

              {/* Top-Right Floating Controls Pill (adapts cleanly between photo stage, file vault, and theater) */}
              <div
                className={`absolute z-30 flex items-center gap-1.5 ${
                  isFullscreen ? 'right-4 top-3.5 sm:right-5 sm:top-4' : 'right-3.5 top-2.5'
                }`}
              >
                <div
                  className={`inline-flex items-center rounded-full border p-0.5 transition-colors ${
                    stageTab === 'visual' || isFullscreen
                      ? 'border-white/15 bg-black/65 backdrop-blur-md'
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
                        : isFullscreen
                          ? 'text-white/80 hover:text-white'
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
                        ? isFullscreen
                          ? 'bg-white text-[#0B121A]'
                          : 'bg-card text-foreground shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {isEs ? '6 entregables' : '6 deliverables'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  aria-pressed={isFullscreen}
                  aria-label={
                    isFullscreen
                      ? isEs
                        ? 'Salir de pantalla completa'
                        : 'Exit full screen'
                      : isEs
                        ? 'Ver en pantalla completa'
                        : 'Full screen preview'
                  }
                  title={
                    isFullscreen
                      ? isEs
                        ? 'Salir de pantalla completa (Esc)'
                        : 'Exit full screen (Esc)'
                      : isEs
                        ? 'Pantalla completa'
                        : 'Full screen'
                  }
                  className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    stageTab === 'visual' || isFullscreen
                      ? 'border-white/15 bg-black/65 text-white backdrop-blur-md hover:bg-black/85'
                      : 'border-border bg-card text-foreground hover:border-foreground/25'
                  }`}
                >
                  {isFullscreen ? (
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M8 3.5V8H3.5" />
                      <path d="M12 3.5V8h4.5" />
                      <path d="M8 16.5V12H3.5" />
                      <path d="M12 16.5V12h4.5" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <path d="M3.5 8V3.5H8" />
                      <path d="M16.5 8V3.5H12" />
                      <path d="M3.5 12v4.5H8" />
                      <path d="M16.5 12v4.5H12" />
                    </svg>
                  )}
                </button>
              </div>

              <div
                key={project.id}
                className={
                  isFullscreen
                    ? 'no-scrollbar store-detail-swap h-full w-full px-14 sm:px-[11%] lg:px-[14.2%] overflow-y-auto flex flex-col'
                    : 'w-full'
                }
              >
                {stageTab === 'visual' ? (
                  <div
                    className={`relative w-full bg-muted overflow-hidden ${
                      isFullscreen
                        ? 'h-full w-full border-x border-border/80'
                        : 'aspect-[16/10]'
                    }`}
                  >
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
                <div
                  className={`bg-card flex flex-col w-full ${
                    isFullscreen ? 'min-h-full border-x border-border justify-between' : ''
                  }`}
                >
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
                      <CheckCircleIcon className="size-3.5 text-success shrink-0" aria-hidden="true" />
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
            </div>

            {/* Free Basic Info + High-Value Locked Estimating Preview */}
            <div className="rounded-[20px] border border-border bg-card overflow-hidden">
              {/* Top Free Basic Info Header & 4-Column Summary */}
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/80">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    {isFree
                      ? isEs
                        ? 'Resumen de obra y vista previa (Licitación gratis)'
                        : 'Project overview & free bid preview'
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
                          ? 'Inicia sesión gratis ($0) para revelar cantidades y contactos'
                          : 'Sign in free ($0) to reveal full takeoff & GC contacts'}
                      </span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                      <LockIcon className="size-3.5" aria-hidden="true" />
                      <span>
                        {isEs
                          ? 'Mediciones, contactos de GCs y exclusiones bloqueados abajo'
                          : 'Measured takeoff, GC contacts & spec exclusions locked below'}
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
              </div>

              {/* High-Value Estimating Data Section (Teaser + Blurred Locked Data with Big Lock Icon) */}
              <div className="border-t border-border/80 bg-muted/20 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground">
                      {isFree
                        ? isEs
                          ? 'Datos clave de estimación · Vista previa parcial'
                          : 'High-value estimating data · Partial preview'
                        : isEs
                          ? 'Datos clave de estimación · Paquete premium'
                          : 'High-value estimating data · Premium package'}
                    </span>
                    <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10.5px] font-semibold text-muted-foreground tabular-nums">
                      {project.deliverableSummary.measuredRooms} {isEs ? 'áreas' : 'areas'} · {project.gcCount} GCs · {project.deliverableSummary.specPagesReviewed}p
                    </span>
                  </div>
                  <span className="text-[11.5px] font-medium text-muted-foreground">
                    {isFree
                      ? isEs
                        ? '1 área visible · resto bloqueado ($0 al iniciar sesión)'
                        : '1 area unlocked · rest gated ($0 sign-in)'
                      : isEs
                        ? 'Desbloquea con 1 crédito o pago directo'
                        : 'Unlocks with 1 credit or cash tier'}
                  </span>
                </div>

                {/* Free Bid Teaser Row (Sharp & Exciting Above the Gate) */}
                {isFree && unlockedSample && (
                  <div className="mb-4 rounded-xl border border-border bg-card p-3.5 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border/70">
                      <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-success">
                        {isEs ? 'Muestra desbloqueada (Área 1 de 5)' : 'Unlocked sample (Area 1 of 5)'}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {unlockedSample.takeoffRows[0]?.scope} · CSI 09 67 23
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.6fr))] gap-3 items-center text-[12.5px]">
                      <div>
                        <div className="font-semibold text-foreground">
                          {unlockedSample.takeoffRows[0]?.area}
                        </div>
                        <div className="text-[11.5px] text-muted-foreground">
                          {unlockedSample.takeoffRows[0]?.system}
                        </div>
                      </div>
                      <div className="tabular-nums">
                        <div className="text-[10.5px] uppercase text-muted-foreground">
                          {isEs ? 'Área medida' : 'Measured SF'}
                        </div>
                        <div className="font-mono font-semibold text-foreground">
                          {unlockedSample.takeoffRows[0]?.sf.toLocaleString()} SF
                        </div>
                      </div>
                      <div className="tabular-nums">
                        <div className="text-[10.5px] uppercase text-muted-foreground">
                          {isEs ? 'Zócalo' : 'Cove base'}
                        </div>
                        <div className="font-mono font-semibold text-foreground">
                          {unlockedSample.takeoffRows[0]?.coveLf.toLocaleString()} LF
                        </div>
                      </div>
                      <div className="tabular-nums">
                        <div className="text-[10.5px] uppercase text-muted-foreground">
                          {isEs ? 'Juntas' : 'Joint fill'}
                        </div>
                        <div className="font-mono font-semibold text-foreground">
                          {unlockedSample.takeoffRows[0]?.jointsLf.toLocaleString()} LF
                        </div>
                      </div>
                    </div>
                    <p className="mt-2.5 pt-2.5 border-t border-border/60 text-[12px] text-muted-foreground">
                      <strong className="font-semibold text-foreground">
                        {isEs ? 'Nota de especificación:' : 'Spec mandate:'}
                      </strong>{' '}
                      {unlockedSample.specNotes[0]}
                    </p>
                  </div>
                )}

                {/* Locked High-Value Container with Big Lock Icon Overlay */}
                <div className="relative min-h-[350px] sm:min-h-[320px] overflow-hidden rounded-2xl border border-border bg-card">
                  {/* Underlying Blurred Real Estimating Data Grid */}
                  <div
                    aria-hidden="true"
                    className="select-none pointer-events-none p-4 sm:p-5 space-y-4 blur-[5px] opacity-65"
                  >
                    {/* 1. Measured Quantities Table */}
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground mb-2">
                        {isEs ? 'Cantidades medidas por zona (SF / LF)' : 'Measured zone quantities (SF / Cove LF / Joints LF)'}
                      </div>
                      <div className="grid grid-cols-4 gap-2 border-b border-border/70 pb-1.5 text-[11px] font-semibold text-muted-foreground">
                        <span>{isEs ? 'Zona / Sistema' : 'Zone / System'}</span>
                        <span className="text-right">SF</span>
                        <span className="text-right">{isEs ? 'Zócalo LF' : 'Cove LF'}</span>
                        <span className="text-right">{isEs ? 'Juntas LF' : 'Joints LF'}</span>
                      </div>
                      <div className="divide-y divide-border/60 text-[12px] font-mono tabular-nums">
                        {(isFree && unlockedSample
                          ? unlockedSample.takeoffRows.slice(1)
                          : [
                              {
                                area: `Primary ${project.finishes[0] ?? 'EPX'} Floor Zone`,
                                sf: Math.round(project.estimatedSf * 0.52),
                                coveLf: Math.round(project.deliverableSummary.coveBaseLf * 0.55),
                                jointsLf: Math.round(project.deliverableSummary.jointFillLf * 0.5),
                              },
                              {
                                area: `Secondary ${project.finishes[1] ?? project.finishes[0] ?? 'UC'} Process Bay`,
                                sf: Math.round(project.estimatedSf * 0.31),
                                coveLf: Math.round(project.deliverableSummary.coveBaseLf * 0.3),
                                jointsLf: Math.round(project.deliverableSummary.jointFillLf * 0.32),
                              },
                              {
                                area: 'Staging Dock + Moisture Mitigation Alt',
                                sf: Math.round(project.estimatedSf * 0.17),
                                coveLf: Math.round(project.deliverableSummary.coveBaseLf * 0.15),
                                jointsLf: Math.round(project.deliverableSummary.jointFillLf * 0.18),
                              },
                            ]
                        ).map((row) => (
                          <div key={row.area} className="grid grid-cols-4 gap-2 py-2">
                            <span className="font-sans font-semibold text-foreground truncate">
                              {row.area}
                            </span>
                            <span className="text-right text-foreground">
                              {row.sf.toLocaleString()}
                            </span>
                            <span className="text-right text-muted-foreground">
                              {row.coveLf.toLocaleString()}
                            </span>
                            <span className="text-right text-muted-foreground">
                              {row.jointsLf.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2. Confirmed GC Direct Estimator Contacts + Spec Exclusions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-border/70">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground mb-2">
                          {isEs ? 'Contactos directos de GCs confirmados' : 'Confirmed GC direct estimator contacts'}
                        </div>
                        <div className="space-y-2 text-[12px]">
                          {(isFree && unlockedSample
                            ? unlockedSample.bidders.slice(0, 3)
                            : [
                                {
                                  company: 'Pacific Industrial Builders Inc.',
                                  email: 'estimating@pacificbuilders.example',
                                  phone: '(916) 555-0148',
                                },
                                {
                                  company: 'Golden State Commercial GC',
                                  email: 'bids@goldenstategc.example',
                                  phone: '(408) 555-0172',
                                },
                                {
                                  company: 'Sierra Valley Preconstruction',
                                  email: 'quotes@sierravalleygc.example',
                                  phone: '(559) 555-0196',
                                },
                              ]
                          ).map((gc) => (
                            <div
                              key={gc.company}
                              className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-muted/35 px-2.5 py-1.5"
                            >
                              <span className="font-semibold text-foreground truncate">
                                {gc.company}
                              </span>
                              <span className="font-mono text-[11px] text-primary shrink-0">
                                {gc.email} · {gc.phone}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground mb-2">
                          {isEs ? 'Exclusiones críticas, preparación y dirección' : 'Flagged exclusions, slab prep & bid rules'}
                        </div>
                        <div className="space-y-2 text-[12px] text-foreground/90">
                          <div className="rounded-lg border border-border/70 bg-muted/35 px-2.5 py-1.5">
                            CSI 09 67 23 · Shotblast to CSP-3 minimum, ASTM F2170 RH limit 80% max prior to primer.
                          </div>
                          <div className="rounded-lg border border-border/70 bg-muted/35 px-2.5 py-1.5">
                            Exclusions flagged: structural slab leveling beyond 1/8 inch in 10 ft & drain re-setting.
                          </div>
                          <div className="rounded-lg border border-border/70 bg-muted/35 px-2.5 py-1.5">
                            Jobsite address, owner, architect & direct GC bid portal submission instructions.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Screen-reader summary of locked content */}
                  <p className="sr-only">
                    {isFree
                      ? isEs
                        ? 'Cantidades restantes, correos y teléfonos de GCs confirmados, exclusiones de especificaciones y dirección de obra bloqueados hasta iniciar sesión gratis.'
                        : 'Remaining room quantities, confirmed GC estimator emails and phones, flagged spec exclusions, and jobsite address are locked until free sign-in.'
                      : isEs
                        ? 'Cantidades medidas por área, contactos directos de GCs, resumen de especificaciones y archivos fuente están bloqueados en este paquete premium.'
                        : 'Measured room quantities, direct GC estimator contacts, spec exclusions, and source files are locked in this premium package.'}
                  </p>

                  {/* Centered Big Lock Icon Overlay */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-b from-card/55 via-card/80 to-card/92 p-4 sm:p-6">
                    <div className="w-full max-w-[460px] rounded-2xl border border-border bg-card/95 px-5 py-5 sm:px-6 sm:py-6 text-center shadow-[0_18px_40px_-20px_rgba(11,18,26,0.28)] backdrop-blur-md">
                      <div
                        className={`mx-auto mb-3.5 inline-flex size-14 items-center justify-center rounded-2xl border ${
                          isFree
                            ? 'border-[#047857]/25 bg-[#047857]/12 text-[#047857]'
                            : isUnavailable
                              ? 'border-border bg-muted text-muted-foreground'
                              : 'border-primary/25 bg-primary/12 text-primary'
                        }`}
                      >
                        <LockIcon className="size-7" aria-hidden="true" />
                      </div>

                      <h3 className="text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-foreground">
                        {isFree
                          ? isEs
                            ? 'Desbloquea el resto gratis ($0)'
                            : 'Free bid ($0) · Sign in to unblur all data'
                          : isUnavailable
                            ? isEs
                              ? 'Bloqueado por regla de corte (≤ 2 días)'
                              : 'Locked (within 2-day bid cutoff)'
                            : isEs
                              ? 'Datos de estimación bloqueados (Premium)'
                              : 'Premium estimating data locked'}
                      </h3>

                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                        {isFree
                          ? isEs
                            ? `Crea tu cuenta gratis sin tarjeta para ver las ${project.deliverableSummary.measuredRooms - 1} áreas restantes, los ${project.gcCount} correos y teléfonos de GCs, exclusiones críticas y los 6 archivos.`
                            : `No card required. Reveal the remaining ${project.deliverableSummary.measuredRooms - 1} measured zones, ${project.gcCount} direct GC emails & phones, flagged spec exclusions, and all 6 downloads.`
                          : isUnavailable
                            ? isEs
                              ? 'Este proyecto aún no ha sido procesado y cierra en 2 días o menos. No se aceptan desbloqueos para proteger la calidad de licitación.'
                              : 'This unprocessed project bids within 2 days. Unlocks are closed under the 48-hour delivery rule to protect bid quality.'
                            : isEs
                              ? `Desbloquea mediciones de ${project.deliverableSummary.measuredRooms} áreas (~${project.estimatedSf.toLocaleString()} SF), ${project.gcCount} contactos directos de GCs, ${project.deliverableSummary.specPagesReviewed} págs. de especificaciones y ${project.deliverableSummary.documentCount} archivos originales.`
                              : `Unlock ${project.deliverableSummary.measuredRooms} measured zones (~${project.estimatedSf.toLocaleString()} SF), ${project.gcCount} direct GC estimator contacts, ${project.deliverableSummary.specPagesReviewed}p spec exclusions, and ${project.deliverableSummary.documentCount} original files.`}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                        {isFree ? (
                          <button
                            type="button"
                            onClick={onSignIn}
                            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#047857] px-5 text-[13px] font-semibold text-white hover:bg-[#065F46] transition-colors cursor-pointer"
                          >
                            <LockIcon className="size-3.5" aria-hidden="true" />
                            <span>
                              {isEs ? 'Iniciar sesión gratis ($0)' : 'Sign in free ($0) to unlock'}
                            </span>
                          </button>
                        ) : isUnavailable ? (
                          <button
                            type="button"
                            onClick={onBackToProjects}
                            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-muted px-5 text-[13px] font-semibold text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
                          >
                            <span>
                              {isEs ? 'Ver licitaciones listas ahora' : 'Browse Ready Now bids'}
                            </span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={onSignIn}
                              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
                            >
                              <LockIcon className="size-3.5" aria-hidden="true" />
                              <span>
                                {isEs
                                  ? `Desbloquear · 1 crédito o $${project.cashPrice}`
                                  : `Unlock · 1 credit or $${project.cashPrice}`}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={onViewPricing}
                              className="inline-flex min-h-10 items-center rounded-full border border-border bg-card px-4 text-[12.5px] font-semibold text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
                            >
                              {isEs ? 'Ver planes' : 'View plans'}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Coating Scope Chips */}
              <div className="px-5 sm:px-6 py-4 border-t border-border/80 flex flex-wrap items-center gap-2">
                {project.finishes.map((scope) => {
                  const meta = STORE_SCOPE_META[scope];
                  return (
                    <span
                      key={scope}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/45 px-3 py-1 text-[12px] font-medium text-foreground"
                    >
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
          <aside className="w-full lg:sticky lg:top-5 flex flex-col gap-6">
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
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-semibold shrink-0 ${statusConfig.bg}`}
                >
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
                        aria-pressed={saved}
                        onClick={() => toggleBookmark(project.id)}
                        aria-label={
                          saved
                            ? isEs
                              ? 'Quitar de obras guardadas'
                              : 'Remove from saved bids'
                            : isEs
                              ? 'Guardar obra en marcadores'
                              : 'Bookmark this bid'
                        }
                        title={
                          saved
                            ? isEs
                              ? 'Guardado (clic para quitar)'
                              : 'Saved (click to remove)'
                            : isEs
                              ? 'Guardar obra'
                              : 'Save bid'
                        }
                        className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                          saved
                            ? 'border-primary bg-primary/12 text-primary'
                            : 'border-border bg-card text-foreground hover:border-primary hover:text-primary'
                        }`}
                      >
                        <BookmarkIcon filled={saved} className="size-4" aria-hidden="true" />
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
                      aria-pressed={saved}
                      onClick={() => toggleBookmark(project.id)}
                      aria-label={
                        saved
                          ? isEs
                            ? 'Quitar de obras guardadas'
                            : 'Remove from saved bids'
                          : isEs
                            ? 'Guardar obra en marcadores'
                            : 'Bookmark this bid'
                      }
                      title={
                        saved
                          ? isEs
                            ? 'Guardado (clic para quitar)'
                            : 'Saved (click to remove)'
                          : isEs
                            ? 'Guardar obra'
                            : 'Save bid'
                      }
                      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                        saved
                          ? 'border-primary bg-primary/12 text-primary'
                          : 'border-border bg-card text-foreground hover:border-primary hover:text-primary'
                      }`}
                    >
                      <BookmarkIcon filled={saved} className="size-4" aria-hidden="true" />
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
