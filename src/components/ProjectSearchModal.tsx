import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowRightIcon,
  CloseIcon,
  FilterIcon,
  SearchIcon,
} from './Icons';
import { PROJECT_THUMBNAILS, STORE_SCOPE_META } from './StorePackageCard';
import { useLanguage } from '../context/LanguageContext';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';
import type { CoatingScopeCode, CommercialProjectItem } from '../data/planpantherData';

interface ProjectSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
  initialQuery?: string;
  onQuerySync?: (value: string) => void;
}

type ModalCategoryTab = 'all' | 'free' | 'ready' | CoatingScopeCode;

function projectHaystack(project: CommercialProjectItem, lang: 'en' | 'es') {
  const scopes = project.finishes
    .map((code) => `${code} ${STORE_SCOPE_META[code][lang]}`)
    .join(' ');
  return [
    project.id,
    `#${project.id}`,
    project.title,
    project.city,
    project.county,
    project.region,
    project.zip,
    project.sector,
    project.projectType,
    project.wageType,
    project.isFree ? 'free gratis $0' : '',
    scopes,
  ]
    .join(' ')
    .toLowerCase();
}

export function ProjectSearchModal({
  open,
  onClose,
  onNavigate,
  initialQuery = '',
  onQuerySync,
}: ProjectSearchModalProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const copy = data.site.search;
  const projects = data.projectSearchPage.projects as CommercialProjectItem[];

  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<ModalCategoryTab>('all');
  const [closing, setClosing] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useBodyScrollLock(open);

  const finishClose = useCallback(
    (afterClose?: () => void) => {
      if (closing) return;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        onClose();
        afterClose?.();
        return;
      }
      setClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null;
        setClosing(false);
        onClose();
        afterClose?.();
      }, 170);
    },
    [closing, onClose]
  );

  useEffect(() => {
    if (!open) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setClosing(false);
      setActiveTab('all');
      lastFocusedRef.current?.focus();
      lastFocusedRef.current = null;
      return;
    }

    setQuery(initialQuery);
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, initialQuery]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        finishClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, finishClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'free' && Boolean(project.isFree)) ||
        (activeTab === 'ready' && project.processed) ||
        (activeTab !== 'free' &&
          activeTab !== 'ready' &&
          project.finishes.includes(activeTab));
      if (!matchesTab) return false;
      if (!q) return true;
      return projectHaystack(project, lang).includes(q);
    });
  }, [projects, activeTab, query, lang]);

  if (!open) return null;

  const updateQuery = (next: string) => {
    setQuery(next);
    onQuerySync?.(next);
  };

  const openProject = (id: string) => {
    finishClose(() => onNavigate(`/store/${id}`));
  };

  const openAllInStore = () => {
    const q = query.trim();
    onQuerySync?.(q);
    const params = new URLSearchParams();
    if (activeTab === 'EPX' || activeTab === 'UC' || activeTab === 'PC' || activeTab === 'SC') {
      params.set('scope', activeTab);
      params.set('tab', 'all');
    } else if (activeTab === 'free') {
      params.set('tab', 'free');
    } else if (activeTab === 'ready') {
      params.set('tab', 'ready');
    } else {
      params.set('tab', 'all');
    }
    if (q) params.set('q', q);
    finishClose(() => onNavigate(`/store?${params.toString()}`));
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      if (filteredProjects.length === 1) {
        openProject(filteredProjects[0].id);
      } else {
        openAllInStore();
      }
    }
  };

  const tabs: Array<{ id: ModalCategoryTab; label: string }> = [
    { id: 'all', label: isEs ? 'Todo' : 'All' },
    { id: 'free', label: isEs ? 'Licitación gratis' : 'Free bid' },
    { id: 'ready', label: isEs ? 'Listo ahora' : 'Ready now' },
    { id: 'EPX', label: isEs ? 'Epóxico' : 'Epoxy' },
    { id: 'UC', label: isEs ? 'Cemento Uretano' : 'Urethane Cement' },
    { id: 'PC', label: isEs ? 'Concreto Pulido' : 'Polished Concrete' },
    { id: 'SC', label: isEs ? 'Concreto Sellado' : 'Sealed Concrete' },
  ];

  const quickSuggestions = isEs
    ? ['Gratis', 'Sacramento', 'Cuartos fríos', 'Prevailing wage', 'Epóxico', 'San Jose']
    : ['Free bid', 'Sacramento', 'Cold storage', 'Prevailing wage', 'Epoxy', 'San Jose'];

  const isDiscovery = query.trim().length === 0 && activeTab === 'all';
  const gridProjects = filteredProjects.slice(0, 8);

  return (
    <div className="fixed inset-0 z-[75] flex items-start justify-center px-3 pt-4 sm:px-6 sm:pt-7">
      <button
        type="button"
        aria-label={copy.closeHint}
        onClick={() => finishClose()}
        className={`absolute inset-0 bg-ink/45 backdrop-blur-xs cursor-pointer ${
          closing ? 'search-modal-backdrop-closing' : 'search-modal-backdrop'
        }`}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialogLabel}
        className={`no-scrollbar relative z-10 w-full max-w-[740px] max-h-[calc(100vh-2.5rem)] overflow-y-auto rounded-[24px] border border-border bg-card shadow-2xl ${
          closing ? 'search-modal-shrink' : 'search-modal-enlarge'
        }`}
      >
        <div className="p-4 sm:p-5 flex flex-col gap-4">
          {/* Top Enlarged Search Pill + Close Button */}
          <div className="flex items-center gap-2.5">
            <label className="flex h-12 flex-1 items-center gap-3 rounded-full border-2 border-primary/70 bg-background px-4 ring-4 ring-primary/12 transition-shadow">
              <SearchIcon
                className="size-4.5 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  isEs
                    ? 'Buscar epóxico, Sacramento, #260000 o salario...'
                    : 'Search epoxy, Sacramento, #260000, or prevailing wage...'
                }
                aria-label={copy.placeholder}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-base sm:text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    updateQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label={copy.clearLabel}
                  className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                >
                  <CloseIcon className="size-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openAllInStore}
                  aria-label={isEs ? 'Abrir filtros en tienda' : 'Open Store filters'}
                  title={isEs ? 'Ver todos los filtros en Tienda' : 'View all filters in Store'}
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                >
                  <FilterIcon className="size-4" aria-hidden="true" />
                </button>
              )}
            </label>

            <button
              type="button"
              onClick={() => finishClose()}
              aria-label={copy.closeHint}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <CloseIcon className="size-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Category Filter Pills Row */}
          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <div className="flex items-center gap-1" role="tablist" aria-label={isEs ? 'Filtros rápidos' : 'Quick filters'}>
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-muted font-semibold text-foreground'
                        : 'font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    }`}
                  >
                    {tab.id === 'free' && (
                      <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Discovery Suggestions + Quick Prefix Shortcuts (exact 21st.dev rhythm) */}
          {isDiscovery && (
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-[12.5px] font-medium text-muted-foreground mb-2">
                  {isEs ? 'Prueba buscar' : 'Try searching for'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        if (item === 'Free bid' || item === 'Gratis') {
                          setActiveTab('free');
                        } else {
                          updateQuery(item);
                        }
                      }}
                      className="h-8 rounded-full border border-border bg-card px-3.5 text-[12.5px] font-medium text-foreground hover:border-foreground/30 hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => openProject('260000')}
                  className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-left hover:bg-muted/60 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-muted/60 font-mono text-[13px] font-semibold text-foreground">
                      #
                    </span>
                    <span className="truncate text-[13.5px] font-medium text-foreground">
                      {isEs
                        ? 'Abrir licitación gratis o buscar por código de 6 dígitos'
                        : 'Open free sample bid or lookup 6-digit project code'}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted-foreground shrink-0">
                    <span>#260000</span>
                    <ArrowRightIcon className="size-3.5 -rotate-45" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateQuery('NorCal')}
                  className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-left hover:bg-muted/60 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-muted/60 font-mono text-[13px] font-semibold text-foreground">
                      @
                    </span>
                    <span className="truncate text-[13.5px] font-medium text-foreground">
                      {isEs
                        ? 'Explorar regiones de California (NorCal, Valle Central, SoCal)'
                        : 'Browse California regions (NorCal, Central Valley, SoCal)'}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-muted-foreground shrink-0">
                    <span>@NorCal</span>
                    <ArrowRightIcon className="size-3.5 -rotate-45" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Visual 4x2 California Packages Grid (mirrors "Inspiration" + "See all N >") */}
          <div className="pt-1">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[13px] font-medium text-muted-foreground">
                {isDiscovery
                  ? isEs
                    ? 'Paquetes en California'
                    : 'California packages'
                  : isEs
                    ? `${filteredProjects.length} resultados`
                    : `${filteredProjects.length} matching packages`}
              </span>
              <button
                type="button"
                onClick={openAllInStore}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <span>
                  {isEs
                    ? `Ver todos (${filteredProjects.length})`
                    : `See all ${filteredProjects.length}`}
                </span>
                <span aria-hidden="true">›</span>
              </button>
            </div>

            {gridProjects.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {gridProjects.map((project) => {
                  const thumb =
                    PROJECT_THUMBNAILS[project.id] ??
                    '/assets/marketplace/scope_cold_storage_epoxy.jpg';
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => openProject(project.id)}
                      className="group relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-border/80 bg-muted text-left transition-all duration-200 hover:border-foreground/30 hover:shadow-sheet cursor-pointer"
                    >
                      <img
                        src={thumb}
                        alt={project.title}
                        width={320}
                        height={200}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover block transition-transform duration-300 group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/15 to-transparent"
                      />
                      <span
                        className={`absolute right-1.5 top-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-md tabular-nums ${
                          project.isFree ? 'bg-[#047857]/90' : 'bg-black/60'
                        }`}
                      >
                        {project.isFree
                          ? isEs
                            ? 'GRATIS'
                            : 'FREE'
                          : `$${project.cashPrice}`}
                      </span>
                      <div className="absolute inset-x-2 bottom-2 z-10 min-w-0">
                        <div className="truncate text-[11px] font-semibold leading-tight text-white">
                          {project.title}
                        </div>
                        <div className="truncate font-mono text-[9.5px] text-white/80 tabular-nums">
                          #{project.id} · {project.city}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-muted/30 px-4 py-8 text-center">
                <p className="text-[13.5px] font-medium text-foreground">
                  {copy.noResults} "{query.trim()}"
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {quickSuggestions.slice(0, 4).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setActiveTab('all');
                        updateQuery(item === 'Free bid' || item === 'Gratis' ? '' : item);
                        if (item === 'Free bid' || item === 'Gratis') setActiveTab('free');
                      }}
                      className="rounded-full border border-border bg-card px-3 py-1 text-[12px] font-medium text-foreground hover:border-primary cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
