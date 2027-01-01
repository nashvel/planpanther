import { BookmarkIcon } from './Icons';
import { useBookmarks } from '../context/BookmarksContext';
import type { CoatingScopeCode, CommercialProjectItem } from '../data/planpantherData';

export type StorePricingView = 'cash' | 'subscriber';

export const STORE_SCOPE_META: Record<
  CoatingScopeCode,
  { en: string; es: string; dotColor: string }
> = {
  EPX: { en: 'Epoxy', es: 'Epóxico', dotColor: 'var(--finish-1)' },
  UC: { en: 'Urethane Cement', es: 'Cemento Uretano', dotColor: 'var(--finish-4)' },
  PC: { en: 'Polished Concrete', es: 'Concreto Pulido', dotColor: 'var(--finish-3)' },
  SC: { en: 'Sealed Concrete', es: 'Concreto Sellado', dotColor: 'var(--finish-2)' },
};

export const PROJECT_THUMBNAILS: Record<string, string> = {
  '260000': '/assets/services/service_cutsheets.webp',
  '260001': '/assets/marketplace/scope_cold_storage_epoxy.jpg',
  '260002': '/assets/marketplace/scope_brewery_urethane.jpg',
  '260003': '/assets/finishes/finish_epoxy.jpg',
  '260004': '/assets/services/service_takeoffs.webp',
  '260005': '/assets/marketplace/scope_warehouse_polished.jpg',
  '260006': '/assets/finishes/finish_terrazzo.jpg',
  '260007': '/assets/finishes/finish_porcelain.jpg',
  '260008': '/assets/finishes/finish_sheet_vinyl.jpg',
};

function formatCompactSf(sf: number): string {
  if (sf >= 1000) {
    const k = sf / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k SF`;
  }
  return `${sf} SF`;
}

interface StorePackageCardProps {
  project: CommercialProjectItem;
  lang: 'en' | 'es';
  pricingView: StorePricingView;
  onOpenProject: (code: string) => void;
}

export function StorePackageCard({
  project,
  lang,
  pricingView,
  onOpenProject,
}: StorePackageCardProps) {
  const isEs = lang === 'es';
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(project.id);
  const isUnavailable = !project.processed && project.daysUntilDue <= 2;
  const thumbnail =
    PROJECT_THUMBNAILS[project.id] ?? '/assets/marketplace/scope_cold_storage_epoxy.jpg';

  const isFree = Boolean(project.isFree);
  const statusConfig = isFree
    ? {
        dot: 'bg-success',
        label: isEs ? 'Licitación gratis' : 'Free bid',
      }
    : isUnavailable
      ? {
          dot: 'bg-destructive',
          label: isEs ? '≤ 2 días' : 'Unavailable',
        }
      : project.processed
        ? {
            dot: 'bg-success',
            label: isEs ? 'Listo ahora' : 'Ready now',
          }
        : {
            dot: 'bg-primary',
            label: isEs ? '48 h' : '48-hr',
          };

  return (
    <article className={`group flex flex-col gap-2.5 ${isUnavailable ? 'opacity-80' : ''}`}>
      {/* Visual-First Gallery Preview Canvas (21st.dev card proportion) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-border/80 bg-muted transition-all duration-200 group-hover:border-foreground/25 group-hover:shadow-sheet">
        <button
          type="button"
          onClick={() => onOpenProject(project.id)}
          aria-label={
            isEs
              ? `Abrir paquete ${project.id}: ${project.title}`
              : `Open package ${project.id}: ${project.title}`
          }
          className="block h-full w-full cursor-pointer text-left"
        >
          <img
            src={thumbnail}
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

        {/* Top-Left Subtle Status Pill */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <span>{statusConfig.label}</span>
        </div>

        {/* Top-Right Compact Price Pill */}
        <div
          className={`pointer-events-none absolute right-2.5 top-2.5 z-10 inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md tabular-nums ${
            isFree
              ? 'border-emerald-400/40 bg-emerald-600/85 text-white'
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
        </div>

        {/* Bottom Hover Reveal Bar (Package Manifest + Bookmark + Direct Open) */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-10 flex items-center justify-between gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          <span className="truncate rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white/95 backdrop-blur-md tabular-nums">
            {project.deliverableSummary.measuredRooms} {isEs ? 'áreas' : 'areas'} ·{' '}
            {project.deliverableSummary.specPagesReviewed}p ·{' '}
            {project.deliverableSummary.documentCount} {isEs ? 'docs' : 'docs'}
          </span>

          <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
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
              className={`inline-flex size-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${
                saved
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-white/20 bg-black/60 text-white hover:bg-black/80'
              }`}
            >
              <BookmarkIcon filled={saved} className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onOpenProject(project.id)}
              className="inline-flex h-7 items-center rounded-full bg-foreground px-3 text-[11.5px] font-semibold text-background shadow-xs hover:opacity-90 transition-opacity cursor-pointer"
            >
              {isFree
                ? isEs
                  ? 'Abrir gratis'
                  : 'Open free'
                : isUnavailable
                  ? isEs
                    ? 'Detalles'
                    : 'Details'
                  : isEs
                    ? 'Abrir'
                    : 'Open'}
            </button>
          </div>
        </div>

        {/* Always-Visible Subtle Bookmark Indicator When Saved */}
        {saved && (
          <button
            type="button"
            aria-label={isEs ? 'Quitar de guardados' : 'Remove bookmark'}
            onClick={() => toggleBookmark(project.id)}
            className="absolute bottom-2.5 right-2.5 z-10 inline-flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs transition-opacity group-hover:opacity-0 group-focus-within:opacity-0 cursor-pointer"
          >
            <BookmarkIcon filled className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Minimal 2-Line Editorial Caption Below Canvas (Zero Card Chrome) */}
      <div className="px-0.5 flex flex-col gap-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="min-w-0 truncate text-[13.5px] font-semibold leading-snug text-foreground">
            <button
              type="button"
              onClick={() => onOpenProject(project.id)}
              className="truncate text-left hover:text-primary transition-colors cursor-pointer"
            >
              {project.title}
            </button>
          </h2>
          <span className="shrink-0 font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
            {formatCompactSf(project.estimatedSf)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[12px] text-muted-foreground">
          <span className="truncate tabular-nums">
            #{project.id} · {project.city} · {isEs ? 'Cierre' : 'Due'} {project.bidDue} ·{' '}
            {project.gcCount} GCs
          </span>

          <span className="shrink-0 font-mono text-[10.5px] font-semibold text-muted-foreground/90">
            {project.finishes.slice(0, 2).join(' · ')}
          </span>
        </div>
      </div>
    </article>
  );
}
