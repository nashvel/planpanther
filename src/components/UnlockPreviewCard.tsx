import { useState } from 'react';
import { ArrowRightIcon, CheckIcon, LockIcon, MapPinIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import type { CommercialProjectItem, FinishChipItem } from '../data/planpantherData';

interface UnlockPreviewCardProps {
  onOpenProject: (code: string) => void;
  onBrowseProjects: () => void;
}

const FEATURED_CODES = ['260001', '260002', '260006'];

export function UnlockPreviewCard({ onOpenProject, onBrowseProjects }: UnlockPreviewCardProps) {
  const { lang, data } = useLanguage();
  const isEs = lang === 'es';
  const preview = data.hero.unlockPreview;
  const showcasePreview = data.productShowcase.preview;
  const allProjects = data.projectSearchPage.projects as CommercialProjectItem[];
  const featuredProjects = FEATURED_CODES.map((code) =>
    allProjects.find((p) => p.id === code)
  ).filter((p): p is CommercialProjectItem => Boolean(p));

  const [selectedCode, setSelectedCode] = useState<string>(
    featuredProjects[0]?.id ?? allProjects[0]?.id ?? '260001'
  );
  const [viewMode, setViewMode] = useState<'free' | 'unlocked'>('free');

  const project =
    featuredProjects.find((p) => p.id === selectedCode) ?? allProjects[0];
  const finishes = data.servicesSection.supportedFinishes as FinishChipItem[];
  const isUnlockedPreview = viewMode === 'unlocked';

  const wageLabels: Record<CommercialProjectItem['wageType'], string> = isEs
    ? {
        Private: 'Privado',
        'Prevailing wage': 'Salario prevaleciente',
        'Davis-Bacon': 'Davis-Bacon',
        Union: 'Sindical',
      }
    : {
        Private: 'Private',
        'Prevailing wage': 'Prevailing wage',
        'Davis-Bacon': 'Davis-Bacon',
        Union: 'Union',
      };

  const deliverableRows = isEs
    ? [
        {
          title: 'Planos medidos',
          detail: `${project.deliverableSummary.measuredRooms} áreas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF zócalo`,
        },
        {
          title: 'Reporte de recubrimientos (PDF)',
          detail: `${project.deliverableSummary.jointFillLf.toLocaleString()} LF juntas + desperdicio`,
        },
        {
          title: 'Resumen de especificaciones',
          detail: `${project.deliverableSummary.specPagesReviewed} páginas revisadas`,
        },
        {
          title: 'Lista de postores',
          detail: `${project.gcCount} GCs confirmados`,
        },
        {
          title: 'Detalles del proyecto',
          detail: 'Dirección, dueño y visita',
        },
        {
          title: 'Documentos del proyecto',
          detail: `${project.deliverableSummary.documentCount} archivos fuente`,
        },
      ]
    : [
        {
          title: 'Measured plans',
          detail: `${project.deliverableSummary.measuredRooms} areas · ${project.deliverableSummary.coveBaseLf.toLocaleString()} LF cove`,
        },
        {
          title: 'Coatings report (PDF)',
          detail: `${project.deliverableSummary.jointFillLf.toLocaleString()} LF joints + waste`,
        },
        {
          title: 'Spec summary',
          detail: `${project.deliverableSummary.specPagesReviewed} pages reviewed`,
        },
        {
          title: 'Bidder list',
          detail: `${project.gcCount} confirmed GCs`,
        },
        {
          title: 'Project details',
          detail: 'Address, owner & walk',
        },
        {
          title: 'Project documents',
          detail: `${project.deliverableSummary.documentCount} source files`,
        },
      ];

  return (
    <div className="w-full overflow-hidden rounded-[24px] border border-border bg-card shadow-xs">
      {/* Interactive Lead Switcher + Free/Unlocked Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/35 px-5 py-3 sm:px-7">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={isEs ? 'Leads de muestra en California' : 'Sample California leads'}
        >
          {featuredProjects.map((item) => {
            const active = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCode(item.id)}
                className={`min-h-10 rounded-full px-3.5 text-[12.5px] font-semibold transition-all cursor-pointer tabular-nums ${
                  active
                    ? 'bg-card text-foreground border border-primary/35 shadow-xs'
                    : 'border border-transparent text-muted-foreground hover:text-foreground hover:bg-card/55'
                }`}
              >
                #{item.id} · {item.city}
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex items-center rounded-full border border-border/80 bg-muted/70 p-1"
          role="group"
          aria-label={isEs ? 'Modo de vista del paquete' : 'Package visibility preview'}
        >
          <button
            type="button"
            aria-pressed={!isUnlockedPreview}
            onClick={() => setViewMode('free')}
            className={`min-h-9 rounded-full px-3.5 text-[12px] font-semibold transition-all cursor-pointer ${
              !isUnlockedPreview
                ? 'bg-card text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isEs ? 'Vista gratis' : 'Free view'}
          </button>
          <button
            type="button"
            aria-pressed={isUnlockedPreview}
            onClick={() => setViewMode('unlocked')}
            className={`min-h-9 rounded-full px-3.5 text-[12px] font-semibold transition-all cursor-pointer ${
              isUnlockedPreview
                ? 'bg-card text-primary shadow-xs'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isEs ? 'Vista desbloqueada' : 'Unlocked preview'}
          </button>
        </div>
      </div>

      {/* Main Editorial 2-Column Split (Light Surface, Zero Heavy Black Box) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] divide-y lg:divide-y-0 lg:divide-x divide-border">
        {/* Left Pane: Free Basic Info */}
        <div className="bg-card p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-muted-foreground tabular-nums">
                #{project.id} · {project.sector}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-[12px] font-semibold ${
                  project.processed
                    ? 'bg-success-surface text-success'
                    : 'bg-muted text-foreground'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 rounded-full ${
                    project.processed ? 'bg-success' : 'bg-muted-foreground'
                  }`}
                />
                <span>
                  {project.processed
                    ? preview.statusReady
                    : isEs
                      ? 'Entrega en 48 h'
                      : '48-hr turnaround'}
                </span>
              </span>
            </div>

            <div>
              <h3 className="text-[24px] sm:text-[28px] font-bold leading-[1.14] tracking-[-0.025em] text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] text-muted-foreground">
                <MapPinIcon className="size-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  {project.city}, {project.county}, {project.state}
                </span>
              </p>
            </div>

            {/* Interactive Locked vs Unlocked Address & Owner Row */}
            {isUnlockedPreview ? (
              <div
                aria-live="polite"
                className="rounded-xl border border-primary/25 bg-primary/[0.06] px-4 py-3.5 text-[13px] leading-relaxed"
              >
                <div className="flex items-center gap-1.5 font-semibold text-primary">
                  <CheckIcon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isEs
                      ? 'Detalles desbloqueados (muestra)'
                      : 'Unlocked details (sample preview)'}
                  </span>
                </div>
                {project.id === '260001' ? (
                  <p className="mt-1 text-foreground">
                    {showcasePreview.address} · {showcasePreview.owner} ·{' '}
                    {showcasePreview.architect}
                  </p>
                ) : (
                  <p className="mt-1 text-foreground">
                    {isEs
                      ? `Dirección completa en ${project.city}, propietario, arquitecto e instrucciones exactas de entrega disponibles en la descarga.`
                      : `Full ${project.city} street address, owner & architect contacts, and bid submission instructions included in download.`}
                  </p>
                )}
              </div>
            ) : (
              <div
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/35 px-4 py-3 text-[13px] text-muted-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <LockIcon className="size-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                  <span>{preview.noAddress}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setViewMode('unlocked')}
                  className="text-[12.5px] font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                >
                  {isEs ? 'Ver ejemplo desbloqueado' : 'Preview unlocked'}
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5">
            {/* Clean 4-Cell Spec Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 border-t border-border/80 pt-5 text-[13.5px]">
              <div>
                <dt className="text-[11.5px] font-medium text-muted-foreground">
                  {preview.dueLabel}
                </dt>
                <dd className="mt-1 font-semibold text-foreground tabular-nums">
                  {project.bidDue}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-medium text-muted-foreground">
                  {preview.wageLabel}
                </dt>
                <dd className="mt-1 font-semibold text-foreground">
                  {wageLabels[project.wageType]}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-medium text-muted-foreground">
                  {preview.gcCountLabel}
                </dt>
                <dd className="mt-1 font-semibold text-foreground tabular-nums">
                  {project.gcCount} {isEs ? 'confirmados' : 'confirmed'}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-medium text-muted-foreground">
                  {isEs ? 'Área estimada' : 'Est. scope area'}
                </dt>
                <dd className="mt-1 font-semibold text-foreground tabular-nums">
                  ~{project.estimatedSf.toLocaleString()} {isEs ? 'SF' : 'sq ft'}
                </dd>
              </div>
            </dl>

            {/* Theme-Safe Finish-Dot Scope Tags */}
            <div className="flex flex-wrap items-center gap-2">
              {project.finishes.map((code) => {
                const match = finishes.find((finish) => finish.code === code);
                return (
                  <span
                    key={code}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border/75 bg-muted/55 px-2.5 py-1 text-[12px] font-medium text-foreground"
                  >
                    {match?.colorVar && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: match.colorVar }}
                      />
                    )}
                    <span>{match?.label ?? code}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Pane: 6 Deliverables Manifest & Unlock CTA */}
        <div className="bg-muted/30 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-muted-foreground">
                {isUnlockedPreview
                  ? isEs
                    ? 'Paquete desbloqueado'
                    : 'Unlocked package'
                  : isEs
                    ? 'Incluido al desbloquear'
                    : 'Included on unlock'}
              </span>
              <span className="text-[13px] font-semibold text-primary">
                {isEs ? '6 entregables' : '6 deliverables'}
              </span>
            </div>

            <ul className="mt-4 border-t border-border/80 text-[13.5px]">
              {deliverableRows.map((item, idx) => (
                <li
                  key={item.title}
                  className={`flex items-center justify-between gap-3 py-3 ${
                    idx < deliverableRows.length - 1
                      ? 'border-b border-dashed border-border/80'
                      : ''
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 font-medium text-foreground min-w-0">
                    {isUnlockedPreview ? (
                      <CheckIcon
                        className="size-3.5 text-success shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <LockIcon
                        className="size-3.5 text-muted-foreground shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">{item.title}</span>
                  </span>
                  <span
                    className={`text-[12px] tabular-nums shrink-0 text-right ${
                      isUnlockedPreview
                        ? 'font-medium text-foreground'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-border/80 pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-[24px] font-bold leading-none tracking-[-0.03em] text-foreground tabular-nums">
                  {preview.creditLabel}
                </span>
                <span className="text-[13.5px] text-muted-foreground tabular-nums">
                  {preview.orCash} ${project.cashPrice} {isEs ? 'efectivo' : 'cash'}
                </span>
              </div>
              <span className="text-[12px] font-medium text-muted-foreground">
                {project.processed
                  ? isEs
                    ? 'Descarga inmediata'
                    : 'Instant download'
                  : isEs
                    ? 'Entrega en 48 h'
                    : '48-hr turnaround'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenProject(project.id)}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-[14.5px] font-semibold text-primary-foreground whitespace-nowrap hover:opacity-92 active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>
                {isEs ? `Ver paquete #${project.id}` : `Open package #${project.id}`}
              </span>
              <ArrowRightIcon className="size-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onBrowseProjects}
              className="min-h-10 text-center text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {preview.browseCta}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
