import { useState, type ComponentType } from 'react';
import {
  ArrowRightIcon,
  BuildingIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  LayersIcon,
  MapIcon,
  RulerIcon,
  type IconProps,
} from './Icons';
import { TakeoffWorkspace } from './TakeoffWorkspace';
import AnimatedContent from './AnimatedContent';
import { useLanguage } from '../context/LanguageContext';
import type { TakeoffZoneItem } from '../data/planpantherData';

const RAIL_ICONS: Record<string, ComponentType<IconProps>> = {
  plans: MapIcon,
  report: FileSpreadsheetIcon,
  specs: FileTextIcon,
  bidders: BuildingIcon,
  details: RulerIcon,
  docs: LayersIcon,
};

interface ProductShowcaseProps {
  onOpenProject: (code: string) => void;
}

export function ProductShowcase({ onOpenProject }: ProductShowcaseProps) {
  const { data } = useLanguage();
  const showcase = data.productShowcase;
  const preview = showcase.preview;
  const zones = data.takeoffSheet.zones as TakeoffZoneItem[];
  const project = data.projectSearchPage.projects[0];
  const [activeId, setActiveId] = useState(showcase.rail[0]?.id ?? 'plans');
  const [mascotHop, setMascotHop] = useState(0);
  const activeCard = data.deliverablesSection.cards.find((_, index) => showcase.rail[index]?.id === activeId);
  const summary = project.deliverableSummary;
  const areaZones = zones.filter((zone) => zone.areaSf > 0);
  const linearZones = zones.filter((zone) => zone.areaSf === 0);
  const wasteRate = 0.1;

  return (
    <section
      id="takeoff"
      aria-labelledby="takeoff-heading"
      className="relative z-10 overflow-x-clip bg-transparent px-5 sm:px-8 xl:px-20 pt-20 pb-16 sm:pt-24 lg:-mt-56 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-[1760px]">
        <AnimatedContent distance={36} duration={0.75} threshold={0.08} className="w-full">
          <div className="relative mx-auto w-full">
            <button
              type="button"
              aria-label={showcase.mascotAction}
              onClick={() => setMascotHop((count) => count + 1)}
              className="absolute left-[4%] top-0 z-20 w-[72px] -translate-y-[89.6%] cursor-pointer border-0 bg-transparent p-0 sm:left-[9%] sm:w-[88px] lg:w-[104px]"
            >
              <img
                key={mascotHop}
                src="/assets/mascot/panther_peek.png"
                alt={showcase.mascotAlt}
                width={587}
                height={577}
                className={`block h-auto w-full select-none ${mascotHop > 0 ? 'animate-panther-hop' : ''}`}
              />
            </button>
          <div className="relative z-10 mx-auto w-full overflow-hidden rounded-[28px] bg-showcase xl:rounded-[48px] lg:h-[880px]">
            <p className="px-5 pt-8 text-center text-[13px] font-medium text-foreground/70 sm:pt-5 lg:pt-6">
              {showcase.tryLabel}
            </p>

            <div className="relative flex flex-col gap-4 px-4 pb-5 pt-4 lg:h-[calc(880px-52px)] lg:flex-row lg:items-stretch lg:px-0 lg:pb-8 lg:pt-5">
              <div
                role="tablist"
                aria-label={showcase.railLabel}
                className="flex gap-2 overflow-x-auto lg:absolute lg:left-0 lg:top-1/2 lg:z-20 lg:w-[67px] lg:-translate-y-1/2 lg:flex-col lg:rounded-r-[24px] lg:bg-showcase-rail lg:px-3 lg:py-4"
              >
                {showcase.rail.map((item, index) => {
                  const Icon = RAIL_ICONS[item.id] ?? MapIcon;
                  const selected = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveId(item.id)}
                      aria-label={data.deliverablesSection.cards[index]?.title ?? item.label}
                      className={`flex min-w-[64px] flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium transition-colors cursor-pointer lg:min-w-0 ${
                        selected
                          ? 'bg-card text-foreground shadow-sm'
                          : 'text-showcase-rail-foreground hover:bg-card/70'
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mx-auto flex h-[640px] w-full max-w-[1464px] flex-col overflow-hidden rounded-[20px] bg-card shadow-[0_18px_40px_rgba(7,16,26,0.16)] lg:h-[768px]">
                <div className="flex h-10 items-center justify-between border-b border-border bg-background px-4 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="size-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="text-[12px] font-medium text-muted-foreground">
                    {showcase.windowTitle}
                  </span>
                  <span className="w-12" />
                </div>

                <div className="min-h-0 flex-1">
                  {activeId === 'plans' ? (
                    <TakeoffWorkspace embedded />
                  ) : (
                    <div className="h-full overflow-y-auto p-5 sm:p-7">
                      <p className="eyebrow text-primary mb-2">{activeCard?.eyebrow}</p>
                      <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground mb-2">
                        {activeCard?.title}
                      </h3>
                      <p className="text-[15px] text-muted-foreground leading-relaxed max-w-2xl mb-6">
                        {activeCard?.description}
                      </p>

                      {activeId === 'report' && (
                        <div className="flex flex-col gap-5">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            <div className="rounded-xl border border-border p-4">
                              <p className="text-xs text-muted-foreground">{preview.wasteLabel}</p>
                              <p className="mt-1 text-lg font-semibold">{preview.wasteValue}</p>
                            </div>
                            <div className="rounded-xl border border-border p-4">
                              <p className="text-xs text-muted-foreground">{preview.jointFillLabel}</p>
                              <p className="mt-1 text-lg font-semibold tabular-nums">
                                {summary.jointFillLf.toLocaleString()} LF
                              </p>
                            </div>
                          </div>
                          <ul className="divide-y divide-border border-y border-border">
                            {areaZones.map((zone) => (
                              <li key={zone.code} className="py-3 flex items-start justify-between gap-4">
                                <div>
                                  <p className="text-sm font-semibold text-foreground">{zone.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {preview.materialNotesLabel}: {zone.spec}
                                  </p>
                                </div>
                                <div className="text-right tabular-nums shrink-0">
                                  <p className="text-sm font-semibold text-foreground">
                                    {Math.round(zone.areaSf * (1 + wasteRate)).toLocaleString()} {preview.orderLabel}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {zone.areaSf.toLocaleString()} {preview.netLabel}
                                  </p>
                                </div>
                              </li>
                            ))}
                            {linearZones.map((zone) => (
                              <li key={zone.code} className="py-3 flex items-start justify-between gap-4">
                                <div>
                                  <p className="text-sm font-semibold text-foreground">{zone.name}</p>
                                  <p className="text-xs text-muted-foreground">{zone.spec}</p>
                                </div>
                                <p className="text-sm font-semibold tabular-nums text-foreground">
                                  {zone.baseLf.toLocaleString()} LF
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {activeId === 'specs' && (
                        <div className="flex flex-col gap-5">
                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-border p-4">
                              <dt className="text-xs text-muted-foreground">{preview.specSourceLabel}</dt>
                              <dd className="mt-1 text-sm font-semibold text-foreground">{preview.specSource}</dd>
                            </div>
                            <div className="rounded-xl border border-border p-4">
                              <dt className="text-xs text-muted-foreground">{showcase.specPagesLabel}</dt>
                              <dd className="mt-1 text-lg font-semibold tabular-nums">{summary.specPagesReviewed}</dd>
                            </div>
                            <div className="rounded-xl border border-border p-4 sm:col-span-2">
                              <dt className="text-xs text-muted-foreground">{showcase.wageLabel}</dt>
                              <dd className="mt-1 text-lg font-semibold">{project.wageType}</dd>
                            </div>
                          </dl>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">
                              {preview.legendLabel}
                            </p>
                            <ul className="divide-y divide-border border-y border-border">
                              {areaZones.map((zone) => (
                                <li key={zone.code} className="py-2.5">
                                  <p className="text-sm font-semibold text-foreground">
                                    {zone.code} · {zone.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">{zone.spec}</p>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">
                              {preview.requirementsLabel}
                            </p>
                            <ul className="list-disc pl-5 text-sm text-foreground space-y-1">
                              {preview.requirements.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">
                              {preview.scopeNotesLabel}
                            </p>
                            <ul className="text-sm text-foreground space-y-1">
                              {areaZones.map((zone) => (
                                <li key={zone.code}>
                                  {zone.name}: {zone.spec}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-2">
                              {preview.exclusionsLabel}
                            </p>
                            <ul className="list-disc pl-5 text-sm text-foreground space-y-1">
                              {preview.exclusions.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {activeId === 'bidders' && (
                        <div className="flex flex-col gap-4">
                          <p className="text-sm text-muted-foreground">
                            {project.gcCount} {showcase.biddersLabel}. {preview.biddersNote}
                          </p>
                          <ul className="divide-y divide-border border-y border-border">
                            {preview.bidders.map((bidder) => (
                              <li key={bidder.company} className="py-3">
                                <p className="text-sm font-semibold text-foreground">{bidder.company}</p>
                                <p className="text-xs text-muted-foreground">
                                  {bidder.contact} · {bidder.detail}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {activeId === 'details' && (
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="rounded-xl border border-border p-4 sm:col-span-2">
                            <dt className="text-xs text-muted-foreground">{preview.addressLabel}</dt>
                            <dd className="mt-1 text-lg font-semibold">{preview.address}</dd>
                          </div>
                          <div className="rounded-xl border border-border p-4">
                            <dt className="text-xs text-muted-foreground">{preview.ownerLabel}</dt>
                            <dd className="mt-1 text-lg font-semibold">{preview.owner}</dd>
                          </div>
                          <div className="rounded-xl border border-border p-4">
                            <dt className="text-xs text-muted-foreground">{preview.architectLabel}</dt>
                            <dd className="mt-1 text-lg font-semibold">{preview.architect}</dd>
                          </div>
                          <div className="rounded-xl border border-border p-4">
                            <dt className="text-xs text-muted-foreground">{showcase.walkLabel}</dt>
                            <dd className="mt-1 text-lg font-semibold">{project.walkthroughDate}</dd>
                          </div>
                          <div className="rounded-xl border border-border p-4">
                            <dt className="text-xs text-muted-foreground">{showcase.dueLabel}</dt>
                            <dd className="mt-1 text-lg font-semibold">{project.bidDue}</dd>
                          </div>
                          <div className="rounded-xl border border-border p-4 sm:col-span-2">
                            <dt className="text-xs text-muted-foreground">{preview.instructionsLabel}</dt>
                            <dd className="mt-1 text-sm font-semibold leading-relaxed">{preview.instructions}</dd>
                          </div>
                        </dl>
                      )}

                      {activeId === 'docs' && (
                        <div className="flex flex-col gap-4">
                          <p className="text-sm text-muted-foreground">{preview.shareNote}</p>
                          <ul className="divide-y divide-border border-y border-border">
                            {preview.documents.map((doc) => (
                              <li key={doc.name} className="py-3 flex items-center justify-between gap-4">
                                <p className="text-sm font-semibold text-foreground">{doc.name}</p>
                                <p className="text-xs text-muted-foreground">{doc.kind}</p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 id="takeoff-heading" className="text-[22px] font-semibold tracking-[-0.03em] text-foreground">
                {showcase.name}
              </h2>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                {showcase.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenProject('260001')}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
            >
              <span>{showcase.cta}</span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
