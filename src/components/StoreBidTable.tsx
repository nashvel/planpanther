import { BookmarkIcon } from './Icons';
import { STORE_SCOPE_META, type StorePricingView } from './StorePackageCard';
import { useBookmarks } from '../context/BookmarksContext';
import type { CommercialProjectItem } from '../data/planpantherData';

interface StoreBidTableProps {
  projects: CommercialProjectItem[];
  lang: 'en' | 'es';
  pricingView: StorePricingView;
  onOpenProject: (code: string) => void;
}

export function StoreBidTable({
  projects,
  lang,
  pricingView,
  onOpenProject,
}: StoreBidTableProps) {
  const isEs = lang === 'es';
  const { isBookmarked, toggleBookmark } = useBookmarks();

  return (
    <div className="overflow-hidden rounded-[22px] border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border bg-muted/45 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              <th className="py-3.5 pl-5 pr-3">{isEs ? 'Proyecto' : 'Project'}</th>
              <th className="px-3 py-3.5">{isEs ? 'Ubicación' : 'Location'}</th>
              <th className="px-3 py-3.5">{isEs ? 'Alcances' : 'Scopes'}</th>
              <th className="px-3 py-3.5">{isEs ? 'Área / Nivel' : 'Est. SF / Tier'}</th>
              <th className="px-3 py-3.5">{isEs ? 'Cierre' : 'Bid due'}</th>
              <th className="px-3 py-3.5">{isEs ? 'GCs' : 'GCs'}</th>
              <th className="px-3 py-3.5">{isEs ? 'Estado' : 'Status'}</th>
              <th className="px-3 py-3.5">{isEs ? 'Precio' : 'Price'}</th>
              <th className="py-3.5 pl-3 pr-5 text-right">{isEs ? 'Acción' : 'Action'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/75">
            {projects.map((project) => {
              const isFree = Boolean(project.isFree);
              const saved = isBookmarked(project.id);
              const isUnavailable = !project.processed && project.daysUntilDue <= 2;
              const statusClass = isFree
                ? 'bg-success-surface text-success'
                : isUnavailable
                  ? 'bg-destructive/12 text-destructive'
                  : project.processed
                    ? 'bg-success-surface text-success'
                    : 'bg-primary/12 text-primary';
              const statusLabel = isFree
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
                      : '48-hr';

              return (
                <tr
                  key={project.id}
                  className={`transition-colors hover:bg-muted/35 ${
                    isUnavailable ? 'opacity-80' : ''
                  }`}
                >
                  <td className="py-4 pl-5 pr-3 align-top max-w-[270px]">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground tabular-nums">
                      <span className="font-bold text-foreground">#{project.id}</span>
                      <span>·</span>
                      <span className="truncate">{project.sector}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="mt-0.5 text-left text-[13.5px] font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                    <div className="mt-0.5 text-[11.5px] text-muted-foreground">
                      {project.wageType} · {project.projectType}
                    </div>
                  </td>

                  <td className="px-3 py-4 align-top whitespace-nowrap text-muted-foreground">
                    <div className="font-medium text-foreground">{project.city}</div>
                    <div className="text-[11.5px]">{project.county}</div>
                  </td>

                  <td className="px-3 py-4 align-top">
                    <div className="flex flex-wrap gap-1 max-w-[150px]">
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
                          className="inline-flex items-center rounded border border-border/75 bg-muted/55 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-foreground"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-3 py-4 align-top whitespace-nowrap font-mono tabular-nums">
                    <div className="font-semibold text-foreground">
                      ~{project.estimatedSf.toLocaleString()} SF
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {project.cashTier} · {project.deliverableSummary.measuredRooms}{' '}
                      {isEs ? 'áreas' : 'areas'}
                    </div>
                  </td>

                  <td className="px-3 py-4 align-top whitespace-nowrap tabular-nums">
                    <div className="font-medium text-foreground">{project.bidDue}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {project.walkthroughDate}
                    </div>
                  </td>

                  <td className="px-3 py-4 align-top whitespace-nowrap font-mono font-semibold text-foreground tabular-nums">
                    {project.gcCount}
                  </td>

                  <td className="px-3 py-4 align-top whitespace-nowrap">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusClass}`}
                    >
                      {statusLabel}
                    </span>
                  </td>

                  <td className="px-3 py-4 align-top whitespace-nowrap tabular-nums">
                    {isFree ? (
                      <div>
                        <div className="font-bold text-success">{isEs ? 'Gratis' : 'Free'}</div>
                        <div className="text-[11px] text-muted-foreground">
                          {isEs ? '$0 · Abierto' : '$0 · Unlocked'}
                        </div>
                      </div>
                    ) : pricingView === 'subscriber' ? (
                      <div>
                        <div className="font-bold text-primary">
                          {isEs ? '1 crédito' : '1 credit'}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          ${project.cashPrice} {isEs ? 'efec.' : 'cash'}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="font-bold text-foreground">${project.cashPrice}</div>
                        <div className="text-[11px] text-muted-foreground">
                          {isEs ? 'o 1 cr.' : 'or 1 cr.'}
                        </div>
                      </div>
                    )}
                  </td>

                  <td className="py-4 pl-3 pr-5 align-top text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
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
                        className={`inline-flex size-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                          saved
                            ? 'border-primary bg-primary/12 text-primary'
                            : 'border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                        }`}
                      >
                        <BookmarkIcon filled={saved} className="size-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.id)}
                        className={`min-h-9 rounded-full px-3.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                          isUnavailable
                            ? 'border border-border bg-muted text-muted-foreground'
                            : 'bg-foreground text-background hover:opacity-90'
                        }`}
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
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
