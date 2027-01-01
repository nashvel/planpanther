import { useRef } from 'react';
import {
  ArrowRightIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from './Icons';
import {
  PROJECT_THUMBNAILS,
  STORE_SCOPE_META,
  type StorePricingView,
} from './StorePackageCard';
import { useBookmarks } from '../context/BookmarksContext';
import type { CoatingScopeCode, CommercialProjectItem } from '../data/planpantherData';

export type StoreGeneralTab =
  | 'home'
  | 'all'
  | 'saved'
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
  onSelectScope: (scope: CoatingScopeCode) => void;
  onSaveSearch: () => void;
}

const QUICK_SCOPES: Array<{
  code: CoatingScopeCode;
  csi: string;
  image: string;
  surfaceClass: string;
  metaClass: string;
}> = [
  {
    code: 'EPX',
    csi: 'CSI 09 67 23',
    image: '/assets/store/scope-3d-epoxy.jpg',
    surfaceClass: 'bg-[#0471B2] text-white border-[#0471B2]',
    metaClass: 'text-white/80',
  },
  {
    code: 'UC',
    csi: 'CSI 09 67 23',
    image: '/assets/store/scope-3d-urethane.jpg',
    surfaceClass: 'bg-[#FFFFFF] text-[#0B121A] border-border/90 shadow-xs',
    metaClass: 'text-[#465463]',
  },
  {
    code: 'PC',
    csi: 'CSI 03 35 43',
    image: '/assets/store/scope-3d-polished.jpg',
    surfaceClass: 'bg-[#EBF0F3] text-[#0B121A] border-border/80',
    metaClass: 'text-[#465463]',
  },
  {
    code: 'SC',
    csi: 'CSI 03 35 00',
    image: '/assets/store/scope-3d-sealed.jpg',
    surfaceClass: 'bg-[#0E151B] text-white border-white/10',
    metaClass: 'text-white/75',
  },
];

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
  onOpenProject,
  onSelectTab,
  onSelectScope,
  onSaveSearch,
}: StoreHomeViewProps) {
  const isEs = lang === 'es';
  const rankedRailRef = useRef<HTMLDivElement>(null);
  const { bookmarkedIds, isBookmarked, toggleBookmark } = useBookmarks();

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

  const readyNowShelf = projects.filter((p) => p.processed && !p.isFree).slice(0, 3);
  const prevailingShelf = projects.filter((p) => p.wageType !== 'Private').slice(0, 3);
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
    ctaLabel: string,
    items: CommercialProjectItem[],
    targetTab: StoreGeneralTab
  ) => {
    if (items.length === 0) return null;
    return (
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[19px] sm:text-[20px] font-bold tracking-[-0.02em] text-foreground">
              {title}
            </h2>
            <p className="text-[12.5px] text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab(targetTab)}
            className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer shrink-0"
          >
            <span>{ctaLabel}</span>
            <ArrowRightIcon className="size-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((project) => {
            const isFree = Boolean(project.isFree);
            const isUnavailable = !project.processed && project.daysUntilDue <= 2;
            const saved = isBookmarked(project.id);
            const thumb =
              PROJECT_THUMBNAILS[project.id] ??
              '/assets/marketplace/scope_cold_storage_epoxy.jpg';

            return (
              <article key={project.id} className="group flex flex-col gap-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border/80 bg-muted transition-all duration-200 group-hover:border-foreground/25 group-hover:shadow-sheet">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    aria-label={`${isEs ? 'Abrir' : 'Open'} ${project.title}`}
                    className="block h-full w-full p-0 text-left cursor-pointer"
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
                  </button>

                  <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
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

                  {/* Bookmark Toggle on Shelf Card */}
                  <button
                    type="button"
                    aria-pressed={saved}
                    aria-label={
                      saved
                        ? isEs
                          ? `Quitar ${project.id} de guardados`
                          : `Remove ${project.id} from saved bids`
                        : isEs
                          ? `Guardar proyecto ${project.id}`
                          : `Bookmark project ${project.id}`
                    }
                    onClick={() => toggleBookmark(project.id)}
                    className={`absolute bottom-3 right-3 z-10 inline-flex size-8 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer ${
                      saved
                        ? 'border-primary bg-primary text-primary-foreground opacity-100'
                        : 'border-white/20 bg-black/55 text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-black/80'
                    }`}
                  >
                    <BookmarkIcon filled={saved} className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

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
                    <span className="font-mono text-[10.5px] font-semibold text-muted-foreground/90">
                      {project.finishes.slice(0, 2).join(' · ')}
                    </span>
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
    <div className="w-full px-4 pt-5 pb-14 sm:px-6 lg:px-8 flex flex-col gap-10">
      {/* Ranked Top Shelf (1, 2, 3, 4 with glossy blue numeral hover) */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] text-foreground">
              {isEs ? 'Destacados hoy en California' : 'Top bids today'}
            </h2>
            <p className="text-[12.5px] text-muted-foreground">
              {isEs
                ? 'Selección destacada · Explora el catálogo completo para filtrar por alcance, condado y radio.'
                : 'Curated highlights · Open All Bids for the full sidebar with scope, county, and ZIP radius filters.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectTab('all')}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
            >
              <span>
                {isEs ? `Ver las ${projects.length} obras` : `View all ${projects.length} bids`}
              </span>
              <ArrowRightIcon className="size-3.5" aria-hidden="true" />
            </button>
            <div className="hidden sm:inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollRanked('prev')}
                aria-label={isEs ? 'Anterior' : 'Previous top bids'}
                className="inline-flex size-8.5 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronLeftIcon className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRanked('next')}
                aria-label={isEs ? 'Siguiente' : 'Next top bids'}
                className="inline-flex size-8.5 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronRightIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={rankedRailRef}
          className="no-scrollbar -ml-3 pl-3 pt-1 pb-3 grid grid-flow-col auto-cols-[84%] sm:auto-cols-[47%] lg:auto-cols-[24.2%] gap-4 overflow-x-auto scroll-smooth"
        >
          {rankedProjects.map((project, idx) => {
            const isFree = Boolean(project.isFree);
            const saved = isBookmarked(project.id);
            const thumb =
              PROJECT_THUMBNAILS[project.id] ??
              '/assets/marketplace/scope_cold_storage_epoxy.jpg';

            return (
              <article
                key={project.id}
                className="ranked-bid-card group relative pl-8 sm:pl-9 flex flex-col gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="ranked-bid-numeral pointer-events-none absolute left-1 top-[39%] -translate-y-1/2 z-0"
                >
                  {idx + 1}
                </span>

                <div className="relative z-10 overflow-hidden rounded-[18px] border border-border/80 bg-card p-1.5 transition-all duration-200 group-hover:border-foreground/25 group-hover:shadow-sheet">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    aria-label={`${isEs ? 'Abrir' : 'Open'} ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-[13px] bg-muted text-left cursor-pointer"
                  >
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
                  </button>

                  <button
                    type="button"
                    aria-pressed={saved}
                    aria-label={
                      saved
                        ? isEs
                          ? `Quitar ${project.id} de guardados`
                          : `Remove ${project.id} from saved bids`
                        : isEs
                          ? `Guardar proyecto ${project.id}`
                          : `Bookmark project ${project.id}`
                    }
                    onClick={() => toggleBookmark(project.id)}
                    className={`absolute bottom-3.5 right-3.5 z-20 inline-flex size-7 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer ${
                      saved
                        ? 'border-primary bg-primary text-primary-foreground opacity-100'
                        : 'border-white/20 bg-black/60 text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-black/85'
                    }`}
                  >
                    <BookmarkIcon filled={saved} className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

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

      {/* 50/50 Split: 2x2 Illustrated Coating Scopes (Left) + Monday 7 AM Digest & Store Overview (Right) */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch">
        {/* Left 50%: Compact 2x2 Illustrated Coating Scope Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {QUICK_SCOPES.map(({ code, csi, image, surfaceClass, metaClass }) => {
            const meta = STORE_SCOPE_META[code];
            const scopeCount = projects.filter((p) => p.finishes.includes(code)).length;
            const title = isEs ? meta.es : meta.en;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onSelectScope(code)}
                className={`group relative overflow-hidden rounded-[20px] border min-h-[158px] sm:min-h-[168px] p-5 flex flex-col justify-between text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer ${surfaceClass}`}
              >
                <div className="relative z-10 max-w-[62%]">
                  <div className="text-[19px] sm:text-[21px] font-bold tracking-[-0.025em] leading-tight">
                    {title}
                  </div>
                  <div className={`mt-1 font-mono text-[11px] font-medium tabular-nums ${metaClass}`}>
                    {csi} · {scopeCount} {isEs ? 'obras' : 'bids'}
                  </div>
                </div>

                <div className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.06em]">
                  <span className="underline underline-offset-4 decoration-current/55 group-hover:decoration-current transition-colors">
                    {isEs ? `Ver ${scopeCount} obras` : `Browse ${scopeCount} bids`}
                  </span>
                  <ArrowRightIcon
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>

                <img
                  src={image}
                  alt={title}
                  width={320}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none select-none absolute right-1 sm:right-2 bottom-0 h-[82%] sm:h-[88%] w-auto aspect-square object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06] group-hover:-translate-y-1 [mask-image:linear-gradient(to_right,transparent_0%,black_20%)]"
                />
              </button>
            );
          })}
        </div>

        {/* Right 50%: Weekly Digest + Browse by Coating Scope Intro */}
        <div className="rounded-[22px] border border-border/80 bg-card p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
                <img
                  src="/assets/marketplace/scope_cold_storage_epoxy.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-full border-2 border-card object-cover"
                />
                <img
                  src="/assets/marketplace/scope_brewery_urethane.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-full border-2 border-card object-cover"
                />
                <img
                  src="/assets/marketplace/scope_warehouse_polished.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-full border-2 border-card object-cover"
                />
              </div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                {isEs ? 'Resumen semanal · Lunes 7 AM PT' : 'Weekly digest · Monday 7 AM PT'}
              </span>
            </div>

            <div>
              <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] leading-tight text-foreground text-balance">
                {isEs
                  ? 'Resumen semanal de California listo. Explora por alcance.'
                  : 'Monday 7 AM PT California bid digest is ready.'}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground text-pretty">
                {isEs
                  ? `${projects.length} paquetes activos de recubrimientos · Incluye 1 licitación gratis (#260000) y alertas gratis en radio de 75+ millas. Inicio muestra destacados; elige un oficio a la izquierda o abre todo el catálogo.`
                  : `${projects.length} active floor-coating packages · Includes 1 free sample bid (#260000) and free 75+ mile ZIP alerts. Home shows curated highlights only. Pick a trade on the left or open the full catalog for sector, size tier, and radius filters.`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-border/70">
            <button
              type="button"
              onClick={() => onSelectTab('all')}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground hover:opacity-92 transition-opacity cursor-pointer"
            >
              <span>
                {isEs
                  ? `Todas las ${projects.length} obras + filtros`
                  : `All ${projects.length} bids + filters`}
              </span>
              <ArrowRightIcon className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onSaveSearch}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-muted/40 px-4 text-[13px] font-semibold text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <BookmarkIcon className="size-3.5" aria-hidden="true" />
              <span>{isEs ? 'Alertas lunes 7 AM' : 'Monday 7 AM alerts'}</span>
            </button>

            {bookmarkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => onSelectTab('saved')}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[13px] font-semibold text-foreground hover:border-foreground/35 transition-colors cursor-pointer"
              >
                <BookmarkIcon filled className="size-3.5 text-primary" aria-hidden="true" />
                <span>
                  {isEs ? `Guardados (${bookmarkedIds.length})` : `Saved (${bookmarkedIds.length})`}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Curated Horizontal Shelves */}
      {renderShelf(
        isEs ? 'Listos ahora (Descarga inmediata)' : 'Ready now (Instant unlock)',
        isEs
          ? 'Paquetes ya medidos y procesados: desbloquea con 1 crédito o pago por proyecto.'
          : 'Measured and summarized ahead of time so you can download all 6 files immediately.',
        isEs ? 'Ver todos los listos' : 'Browse all ready now',
        readyNowShelf,
        'ready'
      )}

      {renderShelf(
        isEs ? 'Salario prevaleciente y obras públicas' : 'Prevailing wage & institutional',
        isEs
          ? 'Proyectos con salario prevaleciente, Davis-Bacon y sindicato en California.'
          : 'Prevailing wage, Davis-Bacon, and union projects across California.',
        isEs ? 'Ver obras prevalecientes' : 'Browse prevailing & union',
        prevailingShelf,
        'prevailing'
      )}

      {renderShelf(
        isEs ? 'Industrial, cuartos fríos y alimentos' : 'Industrial, cold storage & food/beverage',
        isEs
          ? 'Sistemas de cemento uretano, epóxico y concreto pulido de alto desempeño.'
          : 'High-build epoxy, thermal-shock urethane cement, and large-slab polished concrete scopes.',
        isEs ? 'Ver comercial privado' : 'Browse private commercial',
        industrialFoodShelf,
        'private'
      )}

      {/* Subscriber Services Callout Strip */}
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
