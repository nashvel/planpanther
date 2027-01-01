import { useMemo, useState } from 'react';
import {
  ChevronDownIcon,
  ChevronRightIcon,
  FileTextIcon,
  GlobeIcon,
  LayersIcon,
  MapIcon,
  SearchIcon,
  UsersIcon,
} from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { SectionTitle } from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';
import type { CoatingScopeCode, CommercialProjectItem } from '../data/planpantherData';

interface DeliverablePreviewProps {
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
  onViewPricing?: () => void;
  onOpenProject?: (code: string) => void;
  onBrowseProjects?: () => void;
}

const UNLOCKED_CODES = ['260001', '260002', '260005', '260004'];

type SidebarView =
  | 'unlocked'
  | 'saved'
  | 'plans'
  | 'specs'
  | 'bidders'
  | 'files'
  | 'scopes'
  | 'services';

type DisplayMetric = 'gcs' | 'files' | 'sf';

function LinkChainIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.8 9.2a3 3 0 0 0 4.24 0l1.76-1.76a3 3 0 0 0-4.24-4.24L7.5 4.25" />
      <path d="M9.2 6.8a3 3 0 0 0-4.24 0L3.2 8.56a3 3 0 1 0 4.24 4.24L8.5 11.75" />
    </svg>
  );
}

function BarChartMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M3 13V9.5M6.5 13V6.5M10 13V8M13.5 13V3.5" />
    </svg>
  );
}

function ActivityPulseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 2.5v2M8 11.5v2M2.5 8h2M11.5 8h2M4.1 4.1l1.4 1.4M10.5 10.5l1.4 1.4M11.9 4.1l-1.4 1.4M5.5 10.5l-1.4 1.4" />
    </svg>
  );
}

function FolderMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.25 4.5a1.25 1.25 0 0 1 1.25-1.25h2.6l1.3 1.5h5.1a1.25 1.25 0 0 1 1.25 1.25v5.5a1.25 1.25 0 0 1-1.25 1.25h-9A1.25 1.25 0 0 1 2.25 11.5v-7Z" />
    </svg>
  );
}

function TagMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8.4 2.5H3.75A1.25 1.25 0 0 0 2.5 3.75V8.4c0 .33.13.65.37.88l4.55 4.55a1.25 1.25 0 0 0 1.77 0l4.64-4.64a1.25 1.25 0 0 0 0-1.77L9.28 2.87a1.25 1.25 0 0 0-.88-.37Z" />
      <circle cx="5.5" cy="5.5" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CompassMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" />
      <path d="m10.4 5.6-1.45 3.35-3.35 1.45 1.45-3.35 3.35-1.45Z" />
    </svg>
  );
}

function HubNodesIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="1.75" />
      <circle cx="8" cy="3" r="1" />
      <circle cx="8" cy="13" r="1" />
      <circle cx="3" cy="8" r="1" />
      <circle cx="13" cy="8" r="1" />
      <path d="M8 4v2.25M8 9.75V12M4 8h2.25M9.75 8H12" />
    </svg>
  );
}

function GiftMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="6.5" width="11" height="2.25" rx="0.6" />
      <path d="M3.75 8.75v4a1 1 0 0 0 1 1h6.5a1 1 0 0 0 1-1v-4M8 6.5v7.25M8 6.5H5.75a1.25 1.25 0 1 1 1.25-1.25V6.5Zm0 0h2.25A1.25 1.25 0 1 0 9 5.25V6.5Z" />
    </svg>
  );
}

function HelpCircleMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" />
      <path d="M6.4 6.2a1.65 1.65 0 1 1 2.4 1.48c-.5.28-.8.6-.8 1.22" />
      <circle cx="8" cy="11.2" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CopyMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.4" />
      <path d="M10.5 5.5V4.25A1.25 1.25 0 0 0 9.25 3h-5A1.25 1.25 0 0 0 3 4.25v5A1.25 1.25 0 0 0 4.25 10.5H5.5" />
    </svg>
  );
}

function FilterLinesIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M2.5 4.25h11M4.5 8h7M6.5 11.75h3" />
    </svg>
  );
}

function SlidersMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M2.5 5h4.5M10 5h3.5M2.5 11h7M12.5 11h1" />
      <circle cx="8.5" cy="5" r="1.4" />
      <circle cx="11" cy="11" r="1.4" />
    </svg>
  );
}

function DotsVerticalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="8" cy="3.5" r="1.15" />
      <circle cx="8" cy="8" r="1.15" />
      <circle cx="8" cy="12.5" r="1.15" />
    </svg>
  );
}

function SortChevronsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m5.5 6.25 2.5-2.5 2.5 2.5M5.5 9.75l2.5 2.5 2.5-2.5" />
    </svg>
  );
}

function GridPlusMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="4.25" height="4.25" rx="0.9" />
      <rect x="9.25" y="2.5" width="4.25" height="4.25" rx="0.9" />
      <rect x="2.5" y="9.25" width="4.25" height="4.25" rx="0.9" />
      <path d="M11.4 9.5v3.75M9.5 11.4h3.75" />
    </svg>
  );
}

function CheckMarkMiniIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m3.75 8.25 2.75 2.75 5.75-6" />
    </svg>
  );
}

export function DeliverablePreview({
  onStartProject,
  onViewPricing,
  onOpenProject,
  onBrowseProjects,
}: DeliverablePreviewProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const allProjects = data.projectSearchPage.projects as CommercialProjectItem[];

  const samplePackages = useMemo(
    () =>
      UNLOCKED_CODES.map((code) => allProjects.find((p) => p.id === code)).filter(
        (p): p is CommercialProjectItem => Boolean(p)
      ),
    [allProjects]
  );

  const [activeView, setActiveView] = useState<SidebarView>('unlocked');
  const [scopeFilter, setScopeFilter] = useState<'ALL' | CoatingScopeCode>('ALL');
  const [displayMetric, setDisplayMetric] = useState<DisplayMetric>('gcs');
  const [sortByLargest, setSortByLargest] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState<string>(samplePackages[0]?.id ?? '260001');
  const [customToast, setCustomToast] = useState<{ lang: 'en' | 'es'; text: string } | null>(null);

  const toastMessage =
    customToast && customToast.lang === lang
      ? customToast.text
      : isEs
        ? 'Exportado con éxito'
        : 'Exported successfully';

  const setToastMessage = (text: string) => setCustomToast({ lang, text });

  const highlightedGroup: 'plans' | 'specs' | 'custom' =
    activeView === 'specs' || activeView === 'bidders'
      ? 'specs'
      : activeView === 'files' || activeView === 'services'
        ? 'custom'
        : 'plans';

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = samplePackages.filter((item) => {
      if (scopeFilter !== 'ALL' && !item.finishes.includes(scopeFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.finishes.some((f) => f.toLowerCase().includes(q))
      );
    });
    if (sortByLargest) {
      return [...base].sort((a, b) => b.estimatedSf - a.estimatedSf);
    }
    return base;
  }, [samplePackages, scopeFilter, searchQuery, sortByLargest]);

  const shortTitle = (title: string) => title.split(':')[0];

  const handleCycleScopeFilter = () => {
    const order: Array<'ALL' | CoatingScopeCode> = ['ALL', 'EPX', 'UC', 'PC'];
    const next = order[(order.indexOf(scopeFilter) + 1) % order.length];
    setScopeFilter(next);
    setToastMessage(
      next === 'ALL'
        ? isEs
          ? 'Mostrando todos los alcances CA'
          : 'Showing all CA coating scopes'
        : isEs
          ? `Filtrado por ${next}`
          : `Filtered to ${next} scope`
    );
  };

  const handleCycleDisplay = () => {
    const order: DisplayMetric[] = ['gcs', 'files', 'sf'];
    const next = order[(order.indexOf(displayMetric) + 1) % order.length];
    setDisplayMetric(next);
    setToastMessage(
      next === 'gcs'
        ? isEs
          ? 'Vista: postores confirmados'
          : 'Display: confirmed GC bidders'
        : next === 'files'
          ? isEs
            ? 'Vista: archivos descargables'
            : 'Display: deliverable file count'
          : isEs
            ? 'Vista: pies cuadrados medidos'
            : 'Display: measured square feet'
    );
  };

  const handleCopyCode = (code: string) => {
    setSelectedCode(code);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`planpanther.pro/store/${code}`).catch(() => {});
    }
    setToastMessage(
      isEs ? `Enlace #${code} copiado` : `Copied package #${code}`
    );
  };

  const handleToggleSort = () => {
    setSortByLargest((prev) => {
      const next = !prev;
      setToastMessage(
        next
          ? isEs
            ? 'Ordenado por mayor área (SF)'
            : 'Sorted by largest area (SF)'
          : isEs
            ? 'Ordenado por desbloqueo reciente'
            : 'Sorted by recently unlocked'
      );
      return next;
    });
  };

  const handleViewSelect = (view: SidebarView, toast: string) => {
    setActiveView(view);
    if (view === 'bidders') setDisplayMetric('gcs');
    if (view === 'files') setDisplayMetric('files');
    if (view === 'plans') setDisplayMetric('sf');
    setToastMessage(toast);
  };

  const viewHeadingMap: Record<SidebarView, string> = isEs
    ? {
        unlocked: 'Mis Proyectos',
        saved: 'Búsquedas CA',
        plans: 'Planos medidos',
        specs: 'Resumen técnico',
        bidders: 'Postores GCs',
        files: 'Archivos fuente',
        scopes: 'Alcances CA',
        services: 'Servicios',
      }
    : {
        unlocked: 'My Projects',
        saved: 'Saved Searches',
        plans: 'Measured Plans',
        specs: 'Spec & Addenda',
        bidders: 'Confirmed GCs',
        files: 'Deliverables',
        scopes: 'Coating Scopes',
        services: 'Services',
      };

  const getRowSubtitle = (item: CommercialProjectItem) => {
    if (activeView === 'plans') {
      return isEs
        ? `${item.city} · ${item.deliverableSummary.measuredRooms} áreas · ${item.deliverableSummary.coveBaseLf.toLocaleString()} LF zócalo`
        : `${item.city} · ${item.deliverableSummary.measuredRooms} areas · ${item.deliverableSummary.coveBaseLf.toLocaleString()} LF cove`;
    }
    if (activeView === 'specs' || activeView === 'bidders') {
      return isEs
        ? `${item.city} · ${item.deliverableSummary.specPagesReviewed} pág. · ${item.wageType}`
        : `${item.city} · ${item.deliverableSummary.specPagesReviewed}p spec · ${item.wageType}`;
    }
    if (activeView === 'files' || activeView === 'services') {
      return isEs
        ? `${item.city} · 1 PDF combinado + ${item.deliverableSummary.documentCount} originales`
        : `${item.city} · 1 combined PDF + ${item.deliverableSummary.documentCount} originals`;
    }
    return `${item.city}, CA · ${item.finishes.slice(0, 3).join(' + ')} · 6/6 ${isEs ? 'archivos' : 'files'}`;
  };

  const getMetricLabel = (item: CommercialProjectItem) => {
    if (displayMetric === 'files') {
      return `${item.deliverableSummary.documentCount} ${isEs ? 'archivos' : 'files'}`;
    }
    if (displayMetric === 'sf') {
      return `${Math.round(item.estimatedSf / 1000)}k SF`;
    }
    return `${item.gcCount} GCs`;
  };

  const featureLinks = isEs
    ? [
        {
          id: 'plans' as const,
          icon: MapIcon,
          label: 'Planos medidos y reporte de recubrimientos PDF',
          onClick: () =>
            handleViewSelect('plans', 'Mostrando planos medidos y zócalo LF'),
        },
        {
          id: 'specs' as const,
          icon: FileTextIcon,
          label: 'Resumen de especificaciones y postores confirmados',
          onClick: () =>
            handleViewSelect('specs', 'Mostrando especificaciones y GCs confirmados'),
        },
        {
          id: 'custom' as const,
          icon: LayersIcon,
          label: 'Procesar mi proyecto y plano de visita (suscriptores)',
          onClick: () => {
            handleViewSelect('services', 'Servicios para suscriptores activos');
            onStartProject?.('project');
          },
        },
      ]
    : [
        {
          id: 'plans' as const,
          icon: MapIcon,
          label: 'Measured plans & coatings report PDF',
          onClick: () =>
            handleViewSelect('plans', 'Showing measured areas & cove LF'),
        },
        {
          id: 'specs' as const,
          icon: FileTextIcon,
          label: 'Distilled specs & confirmed GC bidders',
          onClick: () =>
            handleViewSelect('specs', 'Showing spec summaries & confirmed GCs'),
        },
        {
          id: 'custom' as const,
          icon: LayersIcon,
          label: 'Subscriber custom takeoffs & job-walk plans',
          onClick: () => {
            handleViewSelect('services', 'Subscriber custom services selected');
            onStartProject?.('project');
          },
        },
      ];

  const handleStepSelection = (direction: -1 | 1) => {
    if (filteredPackages.length === 0) return;
    const currentIdx = Math.max(
      0,
      filteredPackages.findIndex((item) => item.id === selectedCode)
    );
    const next =
      filteredPackages[
        (currentIdx + direction + filteredPackages.length) % filteredPackages.length
      ];
    setSelectedCode(next.id);
    setToastMessage(
      isEs
        ? `Seleccionado #${next.id} · ${next.city}`
        : `Selected #${next.id} · ${next.city}`
    );
  };

  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="bg-background py-16 lg:py-24 border-b border-border scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.52fr)_minmax(0,0.92fr)] gap-10 lg:gap-12 items-center">
          {/* Left Column: Dub-style PlanPanther "My Projects" Portal UI */}
          <AnimatedContent
            distance={36}
            duration={0.75}
            threshold={0.12}
            className="min-w-0"
          >
            <div className="rounded-[20px] border border-[var(--portal-border)] bg-[var(--portal-rail)] shadow-[0_14px_38px_-20px_rgba(15,23,42,0.16)] overflow-hidden">
              <div className="flex min-h-[472px]">
                {/* Far-left Narrow Icon Rail */}
                <div className="hidden sm:flex w-[46px] shrink-0 flex-col items-center justify-between py-3 px-1.5 bg-[var(--portal-rail)] select-none">
                  <div className="flex flex-col items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleViewSelect(
                          'unlocked',
                          isEs ? 'Mis Proyectos activos' : 'Exported successfully'
                        )
                      }
                      aria-label="Plan Panther"
                      className="inline-flex size-8 items-center justify-center rounded-lg hover:opacity-85 transition-opacity cursor-pointer"
                    >
                      <img
                        src="/apple-touch-icon.png"
                        alt="Plan Panther"
                        width={24}
                        height={24}
                        className="size-6 object-contain"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleViewSelect(
                          'unlocked',
                          isEs ? 'Vista de paquetes desbloqueados' : 'Unlocked packages view'
                        )
                      }
                      aria-label={isEs ? 'Mis Proyectos' : 'My Projects'}
                      className={`inline-flex size-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        activeView === 'unlocked'
                          ? 'bg-[var(--portal-canvas)] text-primary border border-[var(--portal-border)] shadow-2xs'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <FolderMiniIcon className="size-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleViewSelect(
                          'saved',
                          isEs ? 'Búsquedas CA · Lunes 7 AM PT' : 'CA saved searches · Mon 7 AM PT'
                        )
                      }
                      aria-label={isEs ? 'Búsquedas guardadas' : 'Saved searches'}
                      className={`inline-flex size-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        activeView === 'saved'
                          ? 'bg-[var(--portal-canvas)] text-foreground border border-[var(--portal-border)] shadow-2xs'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <HubNodesIcon className="size-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleViewSelect(
                          'plans',
                          isEs ? 'Planos medidos y entregas' : 'Measured plans & deliverables'
                        )
                      }
                      aria-label={isEs ? 'Planos medidos' : 'Measured plans'}
                      className={`inline-flex size-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        activeView !== 'unlocked' && activeView !== 'saved'
                          ? 'bg-[var(--portal-canvas)] text-foreground border border-[var(--portal-border)] shadow-2xs'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <CompassMiniIcon className="size-4" />
                    </button>
                  </div>

                  <div className="flex flex-col items-center gap-2.5 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenProject?.('260000')}
                      aria-label={isEs ? 'Abrir licitación gratis #260000' : 'Open free sample bid #260000'}
                      title={isEs ? 'Licitación gratis #260000' : 'Free sample bid #260000'}
                      className="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      <GiftMiniIcon className="size-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setToastMessage(
                          isEs
                            ? 'Actualizaciones gratis de adendas activas'
                            : 'Free addenda & bidder updates active'
                        )
                      }
                      aria-label={isEs ? 'Ayuda de entregables' : 'Deliverables help'}
                      className="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      <HelpCircleMiniIcon className="size-4" />
                    </button>

                    <img
                      src="/assets/testimonials/avatar-1.jpg"
                      alt={isEs ? 'Perfil del estimador' : 'Estimator profile'}
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="size-7 rounded-full object-cover border border-[var(--portal-border)]"
                    />
                  </div>
                </div>

                {/* Secondary Navigation Sidebar */}
                <aside className="hidden md:flex w-[170px] shrink-0 flex-col justify-between bg-[var(--portal-sidebar)] my-1.5 rounded-[14px] border border-[var(--portal-border)]/70 py-3 px-2.5">
                  <div>
                    <div className="px-2 pb-2.5 text-[13.5px] font-semibold tracking-[-0.015em] text-foreground">
                      {isEs ? 'Mis Proyectos' : 'My Projects'}
                    </div>

                    <nav aria-label={isEs ? 'Navegación del portal' : 'Portal navigation'} className="flex flex-col gap-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'unlocked',
                            isEs ? '4 paquetes permanentes listos' : '4 permanent packages ready'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'unlocked'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <LinkChainIcon className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {isEs ? 'Desbloqueados' : 'Unlocked bids'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'saved',
                            isEs ? 'Alertas Lunes 7 AM PT (75+ mi)' : 'Mon 7 AM PT digest (75+ mi)'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'saved'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <GlobeIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="truncate">
                          {isEs ? 'Búsquedas CA' : 'Saved searches'}
                        </span>
                      </button>

                      <div className="px-2 pt-3 pb-1 text-[10.5px] font-medium text-muted-foreground/85">
                        {isEs ? 'Entregables' : 'Deliverables'}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'plans',
                            isEs ? 'Planos medidos y zócalo LF' : 'Showing measured plans & cove'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'plans'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <BarChartMiniIcon className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {isEs ? 'Planos medidos' : 'Measured plans'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'specs',
                            isEs ? 'Adendas y notas técnicas' : 'Spec notes & addenda synced'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'specs'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <ActivityPulseIcon className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {isEs ? 'Adendas' : 'Addenda'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'bidders',
                            isEs ? 'Postores GCs confirmados' : 'Confirmed GC bidders ready'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'bidders'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <UsersIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="truncate">
                          {isEs ? 'Postores GCs' : 'GC Bidders'}
                        </span>
                      </button>

                      <div className="px-2 pt-3 pb-1 text-[10.5px] font-medium text-muted-foreground/85">
                        {isEs ? 'Biblioteca' : 'Library'}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'files',
                            isEs ? '1 PDF combinado + originales' : '1 combined PDF + originals'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'files'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <FolderMiniIcon className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {isEs ? 'Archivos PDF' : 'Files & PDFs'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveView('scopes');
                          handleCycleScopeFilter();
                        }}
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'scopes'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <TagMiniIcon className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {isEs ? 'Alcances' : 'Scopes'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleViewSelect(
                            'services',
                            isEs ? 'Procesar proyecto y visita' : 'Process project & job-walk'
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] text-left transition-colors cursor-pointer ${
                          activeView === 'services'
                            ? 'bg-[var(--portal-active-bg)] text-[var(--portal-active-fg)] font-medium'
                            : 'text-foreground/80 hover:bg-foreground/[0.04]'
                        }`}
                      >
                        <CompassMiniIcon className="size-3.5 shrink-0" />
                        <span className="truncate">
                          {isEs ? 'Servicios' : 'Services'}
                        </span>
                      </button>
                    </nav>
                  </div>

                  {/* Sidebar Footer: Territory button + Credits Usage + Upgrade CTA */}
                  <div className="mt-4 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setToastMessage(
                          isEs
                            ? 'Radio CA fijado en 75+ millas'
                            : 'Default CA radius set (75+ mi)'
                        )
                      }
                      className="flex w-full items-center gap-1.5 rounded-lg border border-[var(--portal-border)] bg-[var(--portal-canvas)] px-2 py-1.5 text-[10.5px] font-medium text-foreground/80 hover:border-foreground/25 hover:text-foreground transition-colors cursor-pointer"
                    >
                      <GridPlusMiniIcon className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate">
                        {isEs ? 'Fijar radio CA' : 'Set default territory'}
                      </span>
                    </button>

                    <div className="px-1 flex flex-col gap-1 text-[10.5px]">
                      <button
                        type="button"
                        onClick={() => onViewPricing?.()}
                        className="inline-flex items-center gap-0.5 text-left font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        <span>{isEs ? 'Créditos' : 'Usage'}</span>
                        <ChevronRightIcon className="size-3" aria-hidden="true" />
                      </button>

                      <div className="flex items-center justify-between gap-2 text-muted-foreground">
                        <span className="inline-flex items-center gap-1 truncate">
                          <ActivityPulseIcon className="size-3 shrink-0" />
                          <span>{isEs ? 'Créditos' : 'Credits'}</span>
                        </span>
                        <span className="tabular-nums text-foreground/85 font-medium">
                          2 {isEs ? 'de' : 'of'} 4
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-muted-foreground">
                        <span className="inline-flex items-center gap-1 truncate">
                          <LinkChainIcon className="size-3 shrink-0" />
                          <span>{isEs ? 'Paquetes' : 'Unlocked'}</span>
                        </span>
                        <span className="tabular-nums text-foreground/85 font-medium">
                          4 {isEs ? 'de' : 'of'} 9
                        </span>
                      </div>

                      <div className="text-[9.5px] text-muted-foreground/80 pt-0.5">
                        {isEs ? 'Renueva Feb 1, 2027' : 'Usage resets Feb 1, 2027'}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewPricing?.()}
                      className="w-full rounded-lg bg-[var(--portal-ink)] text-[var(--portal-ink-fg)] py-1.5 text-[11.5px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      {isEs ? 'Ver planes' : 'Upgrade plan'}
                    </button>
                  </div>
                </aside>

                {/* Right Inset White Workspace Panel */}
                <div className="flex-1 min-w-0 bg-[var(--portal-canvas)] my-1.5 mx-1.5 rounded-[14px] border border-[var(--portal-border)] flex flex-col justify-between relative">
                  <div>
                    {/* Workspace Header */}
                    <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5">
                      <button
                        type="button"
                        onClick={handleToggleSort}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold tracking-[-0.015em] text-foreground hover:opacity-80 transition-opacity cursor-pointer"
                      >
                        <span>{viewHeadingMap[activeView]}</span>
                        <SortChevronsIcon className="size-3.5 text-muted-foreground" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onBrowseProjects?.()}
                        className="inline-flex items-center gap-2 rounded-lg bg-[var(--portal-ink)] text-[var(--portal-ink-fg)] px-2.5 py-1.5 text-[11.5px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <span>{isEs ? 'Desbloquear' : 'Unlock bid'}</span>
                        <kbd className="rounded bg-[color-mix(in_srgb,var(--portal-ink-fg)_15%,transparent)] px-1.5 py-0.5 font-mono text-[9.5px] leading-none text-current opacity-90">
                          U
                        </kbd>
                      </button>
                    </div>

                    {/* Toolbar Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleCycleScopeFilter}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--portal-border)] bg-[var(--portal-canvas)] px-2.5 py-1 text-[11.5px] font-medium text-foreground/85 hover:bg-[var(--portal-pill-bg)] transition-colors cursor-pointer"
                        >
                          <FilterLinesIcon className="size-3.5 text-muted-foreground" />
                          <span>
                            {scopeFilter === 'ALL'
                              ? isEs
                                ? 'Filtrar'
                                : 'Filter'
                              : scopeFilter}
                          </span>
                          <ChevronDownIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={handleCycleDisplay}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--portal-border)] bg-[var(--portal-canvas)] px-2.5 py-1 text-[11.5px] font-medium text-foreground/85 hover:bg-[var(--portal-pill-bg)] transition-colors cursor-pointer"
                        >
                          <SlidersMiniIcon className="size-3.5 text-muted-foreground" />
                          <span>{isEs ? 'Vista' : 'Display'}</span>
                          <ChevronDownIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 flex-1 sm:flex-initial justify-end">
                        <label className="relative flex items-center w-full max-w-[185px]">
                          <span className="sr-only">
                            {isEs ? 'Buscar por código o ciudad' : 'Search by code or city'}
                          </span>
                          <SearchIcon
                            className="pointer-events-none absolute left-2.5 size-3.5 text-muted-foreground/80"
                            aria-hidden="true"
                          />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={
                              isEs ? 'Buscar código o ciudad' : 'Search code or city'
                            }
                            className="w-full rounded-lg border border-[var(--portal-border)] bg-[var(--portal-canvas)] pl-7 pr-2.5 py-1 text-[16px] sm:text-[11.5px] text-foreground placeholder:text-muted-foreground/75 focus:outline-none focus:border-primary"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() =>
                            setToastMessage(
                              isEs
                                ? 'Exportado paquete PDF y CSV'
                                : 'Exported successfully'
                            )
                          }
                          aria-label={isEs ? 'Exportar paquetes' : 'Export packages'}
                          className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-[var(--portal-border)] bg-[var(--portal-canvas)] text-muted-foreground hover:bg-[var(--portal-pill-bg)] hover:text-foreground transition-colors cursor-pointer"
                        >
                          <DotsVerticalIcon className="size-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Stacked Package Rows */}
                    <div className="px-4 flex flex-col gap-2.5">
                      {filteredPackages.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-[var(--portal-border)] px-4 py-8 text-center text-[12px] text-muted-foreground">
                          <p>
                            {isEs
                              ? 'Sin paquetes con este filtro.'
                              : 'No unlocked packages match this filter.'}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery('');
                              setScopeFilter('ALL');
                            }}
                            className="mt-2 text-[11.5px] font-medium text-primary underline underline-offset-4 cursor-pointer"
                          >
                            {isEs ? 'Restablecer filtros' : 'Reset filters'}
                          </button>
                        </div>
                      ) : (
                        filteredPackages.map((item) => {
                          const isSelected = item.id === selectedCode;
                          return (
                            <div
                              key={item.id}
                              className={`group flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                                isSelected
                                  ? 'border-foreground/25 bg-[var(--portal-canvas)] shadow-[0_1px_4px_rgba(15,23,42,0.04)]'
                                  : 'border-[var(--portal-border)] bg-[var(--portal-canvas)] hover:border-foreground/20'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedCode(item.id);
                                        onOpenProject?.(item.id);
                                      }}
                                      className="truncate text-left text-[12.5px] font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                                    >
                                      #{item.id} · {shortTitle(item.title)}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleCopyCode(item.id)}
                                      aria-label={
                                        isEs
                                          ? `Copiar código #${item.id}`
                                          : `Copy package #${item.id}`
                                      }
                                      className="inline-flex size-5 shrink-0 items-center justify-center rounded text-muted-foreground/75 hover:bg-[var(--portal-pill-bg)] hover:text-foreground transition-colors cursor-pointer"
                                    >
                                      <CopyMiniIcon className="size-3.5" />
                                    </button>
                                  </div>

                                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground min-w-0">
                                    <span className="truncate">
                                      ↳ {getRowSubtitle(item)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCode(item.id);
                                    onOpenProject?.(item.id);
                                  }}
                                  className="inline-flex items-center gap-1 rounded-md border border-[var(--portal-border)] bg-[var(--portal-pill-bg)] px-2 py-1 text-[11px] font-medium text-foreground/85 hover:border-foreground/25 hover:text-foreground transition-colors tabular-nums cursor-pointer"
                                >
                                  <ActivityPulseIcon className="size-3 text-muted-foreground" />
                                  <span>{getMetricLabel(item)}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCode(item.id);
                                    setToastMessage(
                                      isEs
                                        ? `Paquete #${item.id} listo para exportar`
                                        : `Package #${item.id} PDF ready`
                                    );
                                  }}
                                  aria-label={
                                    isEs
                                      ? `Opciones del paquete #${item.id}`
                                      : `Package #${item.id} options`
                                  }
                                  className="inline-flex size-6 items-center justify-center rounded-md text-muted-foreground hover:bg-[var(--portal-pill-bg)] hover:text-foreground transition-colors cursor-pointer"
                                >
                                  <DotsVerticalIcon className="size-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Bottom Pagination Strip + Floating Toast */}
                  <div className="relative px-4 pt-6 pb-3">
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--portal-border)] bg-[var(--portal-canvas)] px-3 py-2 text-[11px] text-muted-foreground">
                      <span className="tabular-nums">
                        {isEs
                          ? `Viendo 1-${filteredPackages.length} de ${samplePackages.length}`
                          : `Viewing 1-${filteredPackages.length} of ${samplePackages.length}`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStepSelection(-1)}
                          className="rounded-md border border-[var(--portal-border)] bg-[var(--portal-pill-bg)] px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        >
                          {isEs ? 'Anterior' : 'Previous'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStepSelection(1)}
                          className="rounded-md border border-[var(--portal-border)] bg-[var(--portal-pill-bg)] px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        >
                          {isEs ? 'Siguiente' : 'Next'}
                        </button>
                      </div>
                    </div>

                    {/* Floating Status Toast (mirrors Dub bottom toast) */}
                    <div
                      aria-live="polite"
                      className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-2.5 z-10 inline-flex max-w-[90%] items-center gap-2 rounded-xl border border-[var(--portal-border)] bg-[var(--portal-canvas)] px-3.5 py-2 text-[11.5px] font-medium text-foreground shadow-[0_10px_28px_-8px_rgba(15,23,42,0.16)]"
                    >
                      <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--portal-ink)] text-[var(--portal-ink-fg)]">
                        <CheckMarkMiniIcon className="size-2.5" />
                      </span>
                      <span className="truncate">{toastMessage}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedContent>

          {/* Right Editorial Column */}
          <AnimatedContent
            distance={36}
            duration={0.7}
            stagger={0.06}
            threshold={0.12}
            className="flex flex-col items-start"
          >
            <SectionTitle
              index="02"
              sectionId="deliverables"
              label={isEs ? 'Lo que desbloqueas' : 'What you unlock'}
              className="mb-4"
            />
            <h2
              id="deliverables-heading"
              className="text-[32px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground text-balance"
            >
              <RisingInk
                text={
                  isEs
                    ? 'Seis entregables. Acceso permanente.'
                    : 'Six deliverables. Permanent access.'
                }
                maxLift={7}
                radius={120}
              />
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground max-w-[440px] text-pretty">
              <span className="text-foreground underline underline-offset-4 decoration-foreground/35">
                {isEs ? 'Mis Proyectos' : 'My Projects'}
              </span>{' '}
              {isEs
                ? 'guarda permanentemente cada paquete desbloqueado como 1 PDF combinado más archivos originales, con adendas, cambios de fecha y nuevos postores sin costo.'
                : 'keeps every unlocked California package permanently downloadable as 1 combined PDF plus original files, with free addenda, due-date changes, and new bidder updates.'}
            </p>

            <ul className="mt-6 flex flex-col gap-2.5 items-start">
              {featureLinks.map((item) => {
                const Icon = item.icon;
                const active = highlightedGroup === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={item.onClick}
                      className="group inline-flex min-h-10 items-center gap-3 text-left text-[15px] transition-colors cursor-pointer"
                    >
                      <Icon
                        className={`size-[18px] shrink-0 transition-colors ${
                          active ? 'text-primary' : 'text-primary/75 group-hover:text-primary'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`underline underline-offset-4 transition-colors ${
                          active
                            ? 'font-semibold text-foreground decoration-primary decoration-2'
                            : 'text-foreground/85 decoration-foreground/30 group-hover:text-foreground group-hover:decoration-primary'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => (onViewPricing ? onViewPricing() : onStartProject?.('project'))}
              className="mt-7 inline-flex min-h-11 items-center gap-1 text-[14.5px] font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <span>
                {isEs ? 'Explorar planes de suscripción' : 'Explore subscriber plans'}
              </span>
              <ChevronRightIcon className="size-4" aria-hidden="true" />
            </button>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
