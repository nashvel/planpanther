import { useRef } from 'react';
import {
  ArrowRightIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from './Icons';
import {
  PROJECT_THUMBNAILS,
  STORE_SCOPE_META,
  type StorePricingView,
} from './StorePackageCard';
import type { CommercialProjectItem } from '../data/planpantherData';

export type StoreGeneralTab =
  | 'home'
  | 'all'
  | 'free'
  | 'ready'
  | 'queue'
  | 'prevailing'
  | 'private'
  | 'services';

interface StoreHomeViewProps {
  projects: CommercialProjectItem[];
  lang: 'en' | 'es';
  pricingView: StorePricingView;
  bannerVisible: boolean;
  onDismissBanner: () => void;
  onOpenProject: (code: string) => void;
  onSelectTab: (tab: StoreGeneralTab) => void;
  onSaveSearch: () => void;
}

function formatCompactSf(sf: number): string {
  if (sf >= 1000) {
    const k = sf / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k SF`;
  }
  return `${sf} SF`;
}

export function StoreHomeView({
  projects,
  lang,
  pricingView,
  bannerVisible,
  onDismissBanner,
  onOpenProject,
  onSelectTab,
  onSaveSearch,
}: StoreHomeViewProps) {
  const isEs = lang === 'es';
  const rankedRailRef = useRef<HTMLDivElement>(null);

  // Ranked Top Bids (Free Bid #1 + highest-activity eligible California bids)
  const rankedProjects = [...projects]
    .filter((p) => p.processed || p.daysUntilDue > 2)
    .sort((a, b) => {
      const aFree = a.isFree ? 0 : 1;
      const bFree = b.isFree ? 0 : 1;
      if (aFree !== bFree) return aFree - bFree;
      const aReady = a.processed ? 0 : 1;
      const bReady = b.processed ? 0 : 1;
      if (aReady !== bReady) return aReady - bReady;
      return b.gcCount - a.gcCount;
    })
    .slice(0, 6);

  // Curated Horizontal Shelves grounded in Client Product Vision PDF
  const readyNowShelf = projects
    .filter((p) => p.processed && !p.isFree)
    .slice(0, 3);

  const prevailingShelf = projects
    .filter((p) => p.wageType !== 'Private')
    .slice(0, 3);

  const industrialFoodShelf = projects
    .filter(
      (p) =>
        p.sector.toLowerCase().includes('cold') ||
        p.sector.toLowerCase().includes('food') ||
        p.sector.toLowerCase().includes('alimentos') ||
        p.sector.toLowerCase().includes('industrial') ||
        p.sector.toLowerCase().includes('cuartos') ||
        p.sector.toLowerCase().includes('agri')
    )
    .slice(0, 3);

  const scrollRanked = (direction: 'prev' | 'next') => {
    const el = rankedRailRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const renderShelf = (
    title: string,
    subtitle: string,
    items: CommercialProjectItem[],
    targetTab: StoreGeneralTab
  ) => {
    if (items.length === 0) return null;
    return (
      <section className="flex flex-col gap-3.5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.02em] text-foreground">
              {title}
            </h2>
            <p className="text-[12.5px] text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab(targetTab)}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer shrink-0"
          >
            <span>{isEs ? 'Ver todo' : 'View all'}</span>
            <ChevronRightIcon className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((project) => {
            const isFree = Boolean(project.isFree);
            const isUnavailable = !project.processed && project.daysUntilDue <= 2;
            const thumb =
              PROJECT_THUMBNAILS[project.id] ??
              '/assets/marketplace/scope_cold_storage_epoxy.jpg';

            return (
              <article
                key={project.id}
                className="group flex flex-col gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border/80 bg-muted p-0 text-left transition-all duration-200 group-hover:border-foreground/25 group-hover:shadow-sheet cursor-pointer"
                >
                  <img
                    src={thumb}
                    alt={project.title}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/15 opacity-75 transition-opacity duration-200 group-hover:opacity-95"
                  />

                  <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    <span
                      className={`size-1.5 rounded-full ${
                        isUnavailable
                          ? 'bg-destructive'
                          : project.processed
                            ? 'bg-success'
                            : 'bg-primary'
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {isFree
                        ? isEs
                          ? 'Gratis'
                          : 'Free bid'
                        : isUnavailable
                          ? isEs
                            ? '≤ 2 días'
                            : 'Unavailable'
                          : project.processed
                            ? isEs
                              ? 'Listo ahora'
                              : 'Ready now'
                            : isEs
                              ? '48 h'
                              : '48-hr'}
                    </span>
                  </span>

                  <span
                    className={`pointer-events-none absolute right-3 top-3 inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md tabular-nums ${
                      isFree
                        ? 'border-emerald-400/40 bg-[#047857]/90 text-white'
                        : 'border-white/15 bg-black/55 text-white'
                    }`}
                  >
                    {isFree
                      ? isEs
                        ? 'GRATIS'
                        : 'FREE'
                      : pricingView === 'subscriber'
                        ? isEs
                          ? '1 crédito'
                          : '1 credit'
                        : `$${project.cashPrice}`}
                  </span>
                </button>

                <div className="flex items-center justify-between gap-3 px-0.5">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-foreground/90 font-mono text-[10px] font-bold text-background"
                    >
                      {project.id.slice(-3)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[13.5px] font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </div>
                      <div className="truncate text-[12px] text-muted-foreground tabular-nums">
                        {project.city} · {project.wageType} · {isEs ? 'Cierre' : 'Due'}{' '}
                        {project.bidDue}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {formatCompactSf(project.estimatedSf)}
                    </span>
                    <div className="flex items-center gap-1">
                      {project.finishes.map((code) => (
                        <span
                          key={code}
                          title={
                            STORE_SCOPE_META[code]
                              ? isEs
                                ? STORE_SCOPE_META[code].es
                                : STORE_SCOPE_META[code].en
                              : code
                          }
                          className="size-2 rounded-full"
                          style={{
                            backgroundColor:
                              STORE_SCOPE_META[code]?.dotColor ?? 'var(--primary)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="w-full px-4 pt-5 pb-12 sm:px-6 lg:px-8 flex flex-col gap-10">
      {/* Slim Dismissible Weekly Digest Banner (21st.dev Home top strip) */}
      {bannerVisible && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-muted/45 px-4 py-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center -space-x-2 shrink-0" aria-hidden="true">
              <img
                src="/assets/marketplace/scope_cold_storage_epoxy.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full border-2 border-card object-cover"
              />
              <img
                src="/assets/marketplace/scope_brewery_urethane.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full border-2 border-card object-cover"
              />
              <img
                src="/assets/marketplace/scope_warehouse_polished.jpg"
                alt=""
                width={28}
                height={28}
                className="size-7 rounded-full border-2 border-card object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13.5px] font-semibold text-foreground">
                {isEs
                  ? 'Resumen semanal de California cada lunes 7 AM PT'
                  : 'Monday 7 AM PT California bid digest is ready'}
              </p>
              <p className="truncate text-[12px] text-muted-foreground">
                {isEs
                  ? `${projects.length} paquetes de recubrimientos activos · Incluye 1 licitación gratis (#260000) y radio de 75+ millas.`
                  : `${projects.length} active floor-coating packages · Includes 1 free sample bid (#260000) and free 75+ mile ZIP alerts.`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onSaveSearch}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-[12px] font-semibold text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <BookmarkIcon className="size-3.5" aria-hidden="true" />
              <span>{isEs ? 'Guardar búsqueda' : 'Save search'}</span>
            </button>
            <button
              type="button"
              onClick={onDismissBanner}
              aria-label={isEs ? 'Ocultar aviso' : 'Dismiss banner'}
              className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <CloseIcon className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Ranked Top Shelf (1, 2, 3, 4 with glossy blue numeral hover matching 21st.dev "Top today") */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] text-foreground">
            {isEs ? 'Destacados hoy en California' : 'Top bids today'}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectTab('all')}
              className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer px-1.5"
            >
              {isEs ? 'Ver todos' : 'View all'}
            </button>
            <div className="hidden sm:inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollRanked('prev')}
                aria-label={isEs ? 'Anterior' : 'Previous top bids'}
                className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronLeftIcon className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRanked('next')}
                aria-label={isEs ? 'Siguiente' : 'Next top bids'}
                className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={rankedRailRef}
          className="no-scrollbar grid grid-flow-col auto-cols-[84%] sm:auto-cols-[47%] lg:auto-cols-[24.2%] gap-4 overflow-x-auto pb-2 scroll-smooth"
        >
          {rankedProjects.map((project, idx) => {
            const isFree = Boolean(project.isFree);
            const thumb =
              PROJECT_THUMBNAILS[project.id] ??
              '/assets/marketplace/scope_cold_storage_epoxy.jpg';

            return (
              <article
                key={project.id}
                className="ranked-bid-card group relative pl-7 sm:pl-8 flex flex-col gap-2.5"
              >
                {/* Oversized Left-Edge Rank Numeral (gray at rest -> glossy blue on card hover) */}
                <span
                  aria-hidden="true"
                  className="ranked-bid-numeral pointer-events-none absolute left-0 top-[39%] -translate-y-1/2 z-0"
                >
                  {idx + 1}
                </span>

                <button
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                  className="relative z-10 overflow-hidden rounded-[18px] border border-border/80 bg-card p-1.5 text-left transition-all duration-200 group-hover:border-foreground/25 group-hover:shadow-sheet cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[13px] bg-muted">
                    <img
                      src={thumb}
                      alt={project.title}
                      width={520}
                      height={325}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"
                    />
                    <span
                      className={`pointer-events-none absolute right-2 top-2 inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10.5px] font-semibold backdrop-blur-md tabular-nums ${
                        isFree
                          ? 'border-emerald-400/40 bg-[#047857]/90 text-white'
                          : 'border-white/15 bg-black/55 text-white'
                      }`}
                    >
                      {isFree
                        ? isEs
                          ? 'GRATIS'
                          : 'FREE'
                        : pricingView === 'subscriber'
                          ? isEs
                            ? '1 cr.'
                            : '1 credit'
                          : `$${project.cashPrice}`}
                    </span>
                  </div>
                </button>

                {/* Minimal Single-Row Caption matching Image 3 */}
                <div className="relative z-10 flex items-center justify-between gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-foreground font-mono text-[9.5px] font-bold text-background"
                    >
                      {project.id.slice(-2)}
                    </span>
                    <span className="truncate text-[13px] font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </span>
                  </button>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                    {project.gcCount} GCs
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Curated Horizontal Shelves */}
      {renderShelf(
        isEs ? 'Listos ahora (Descarga inmediata)' : 'Ready now (Instant unlock)',
        isEs
          ? 'Paquetes ya medidos y procesados: desbloquea con 1 crédito o pago por proyecto.'
          : 'Measured and summarized ahead of time so you can download all 6 files immediately.',
        readyNowShelf,
        'ready'
      )}

      {renderShelf(
        isEs ? 'Salario prevaleciente y obras públicas' : 'Prevailing wage & institutional',
        isEs
          ? 'Proyectos con salario prevaleciente, Davis-Bacon y sindicato en California.'
          : 'Prevailing wage, Davis-Bacon, and union projects across California.',
        prevailingShelf,
        'prevailing'
      )}

      {renderShelf(
        isEs ? 'Industrial, cuartos fríos y alimentos' : 'Industrial, cold storage & food/beverage',
        isEs
          ? 'Sistemas de cemento uretano, epóxico y concreto pulido de alto desempeño.'
          : 'High-build epoxy, thermal-shock urethane cement, and large-slab polished concrete scopes.',
        industrialFoodShelf,
        'private'
      )}

      {/* Subscriber Services Callout Strip (PDF Page 6) */}
      <section className="rounded-[22px] border border-border/80 bg-muted/35 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
            {isEs ? 'SOLO SUSCRIPTORES · 1 CRÉDITO' : 'SUBSCRIBERS ONLY · 1 CREDIT'}
          </span>
          <h3 className="mt-1 text-[17px] font-bold text-foreground">
            {isEs
              ? '¿Tienes tus propios planos o una visita de obra?'
              : 'Have your own bid invite or a job-walk sketch?'}
          </h3>
          <p className="mt-1 text-[13px] text-muted-foreground">
            {isEs
              ? 'Usa 1 crédito mensual para Procesar mi proyecto (privado) o Planos y propuesta de visita de obra con entrega garantizada en 48 horas.'
              : 'Spend 1 monthly credit on Process my project (private upload) or Job-walk plan and proposal with 48-hour delivery.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelectTab('services')}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer shrink-0"
        >
          <span>{isEs ? 'Ver servicios de suscriptor' : 'View subscriber services'}</span>
          <ArrowRightIcon className="size-3.5" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
