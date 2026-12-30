import { lazy, Suspense, useMemo, useState } from 'react';
import {
  ArrowUpRightIcon,
  BuildingIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  LayersIcon,
  MapIcon,
  RulerIcon,
} from './Icons';
import AnimatedContent from './AnimatedContent';
import RisingInk from './RisingInk';
import { useLanguage } from '../context/LanguageContext';
import type { DeliverableCard } from '../data/planpantherData';

const Folder = lazy(() => import('./Folder'));

interface DeliverablePreviewProps {
  onStartProject?: (mode?: 'sourcing' | 'project') => void;
  onViewPricing?: () => void;
}

const DELIVERABLE_ICONS: Record<DeliverableCard['iconName'], typeof FileSpreadsheetIcon> = {
  FileSpreadsheet: FileSpreadsheetIcon,
  Map: MapIcon,
  Building2: BuildingIcon,
  FileText: FileTextIcon,
  Layers: LayersIcon,
  Ruler: RulerIcon,
};

export function DeliverablePreview({ onStartProject, onViewPricing }: DeliverablePreviewProps) {
  const { lang, data } = useLanguage();
  const { deliverablesSection } = data;
  const cards = deliverablesSection.cards as DeliverableCard[];
  const { overflowBanner } = deliverablesSection;

  const [folderOpen, setFolderOpen] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState<number>(0);

  const folderItems = useMemo(
    () => [
      {
        content: (
          <div className="h-full w-full bg-[#F8FAFD] p-3 flex flex-col justify-between text-[#0B121A]">
            <div className="flex items-center justify-between border-b border-[#D3DCE4] pb-1.5">
              <span className="font-mono text-[8px] font-semibold text-[#0071B6]">260001 // REPORT</span>
              <span className="font-mono text-[7px] px-1 py-0.5 rounded bg-[#07101A] text-white">PDF</span>
            </div>
            <div className="my-auto flex flex-col gap-1.5 font-mono text-[8px]">
              <div className="p-1.5 rounded bg-white border border-[#D3DCE4]">
                <div className="text-[#0071B6] font-semibold">EPX-1 · 21,400 SF</div>
                <div className="text-[#465463] text-[7px]">3-Coat Broadcast + 10% waste</div>
              </div>
              <div className="p-1.5 rounded bg-white border border-[#D3DCE4]">
                <div className="text-[#E87045] font-semibold">UC-1 · 9,850 SF</div>
                <div className="text-[#465463] text-[7px]">1/4&quot; Urethane + 6&quot; Cove</div>
              </div>
            </div>
            <div className="font-mono text-[7px] text-[#465463] uppercase">COATINGS REPORT PDF</div>
          </div>
        ),
      },
      {
        image: '/assets/services/service_takeoffs.webp',
        title: cards[0]?.title ?? 'Measured Plans',
        alt: 'Color-coded California floor-coatings takeoff sheet 260001',
      },
      {
        content: (
          <div className="h-full w-full bg-[#F8FAFD] p-3 flex flex-col justify-between text-[#0B121A]">
            <div className="flex items-center justify-between border-b border-[#D3DCE4] pb-1.5">
              <span className="font-mono text-[8px] font-semibold text-[#0071B6]">04 / BIDDERS</span>
              <span className="font-mono text-[7px] px-1 py-0.5 rounded bg-[#0071B6] text-white">CSV</span>
            </div>
            <div className="my-auto flex flex-col gap-1.5 text-[8px]">
              {['Pacific Industrial GC', 'Central Valley Builders', 'Sierra Commercial Co.'].map((gc) => (
                <div
                  key={gc}
                  className="px-1.5 py-1 rounded bg-white border border-[#D3DCE4] flex items-center justify-between"
                >
                  <span className="font-semibold truncate">{gc}</span>
                  <span className="font-mono text-[7px] text-[#0071B6]">✓</span>
                </div>
              ))}
            </div>
            <div className="font-mono text-[7px] text-[#465463] uppercase">CONFIRMED GC LIST</div>
          </div>
        ),
      },
    ],
    [cards]
  );

  const folderHint =
    lang === 'es'
      ? 'Haz clic en la carpeta para abrir · Arrastra hojas afuera · Clic en una hoja para acercar'
      : 'Click folder to open · Drag sheets out · Click any sheet to zoom';

  const toggleLabel = folderOpen
    ? lang === 'es'
      ? 'Cerrar paquete'
      : 'Close package'
    : lang === 'es'
      ? 'Abrir paquete 260001'
      : 'Open 260001 package';

  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="bg-ink py-16 lg:py-24 border-b border-ink-border scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <AnimatedContent
          distance={48}
          duration={0.75}
          stagger={0.07}
          threshold={0.12}
          className="max-w-2xl mb-12"
        >
          <span className="eyebrow text-primary-bright block mb-2">
            {deliverablesSection.eyebrow}
          </span>
          <h2
            id="deliverables-heading"
            className="display text-4xl sm:text-5xl md:text-[52px] text-ink-foreground"
          >
            <RisingInk text={deliverablesSection.headline} tone="dark" maxLift={10} radius={130} />
          </h2>
        </AnimatedContent>

        {/* Interactive 3D Bid Package Folder + 3 Deliverable Cards */}
        <div className="grid grid-cols-12 gap-8 lg:gap-10 items-center mb-12">
          {/* Left: Interactive 3D Glass Folder Stage (floating directly on dark ink) */}
          <AnimatedContent
            distance={55}
            duration={0.8}
            threshold={0.12}
            className="col-span-12 lg:col-span-5"
          >
            <div className="px-2 pt-10 pb-4 flex flex-col items-center justify-center gap-10">
              <div className="flex items-center justify-center pt-6 pb-2">
                <Suspense fallback={<div className="h-[320px] w-[370px]" aria-hidden="true" />}>
                  <Folder
                    mode="flap"
                    variant="glass"
                    layout="spread"
                    color="#0071B6"
                    paperColor="#F8FAFD"
                    label="260001 PKG"
                    tabPosition="left"
                    size={1.65}
                    frost={0.28}
                    theme="dark"
                    open={folderOpen}
                    onOpenChange={setFolderOpen}
                    items={folderItems}
                    onItemClick={(_item: unknown, idx: number) => setActiveCardIdx(idx)}
                  />
                </Suspense>
              </div>

              <div className="flex flex-col items-center gap-3 text-center">
                <button
                  type="button"
                  onClick={() => setFolderOpen((prev) => !prev)}
                  className="px-4 py-2 rounded-md border border-primary-bright/40 bg-primary/15 text-primary-bright text-xs font-semibold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                >
                  {toggleLabel}
                </button>
                <p className="text-xs text-ink-muted max-w-xs leading-relaxed">
                  {folderHint}
                </p>
              </div>
            </div>
          </AnimatedContent>

          {/* Right: 6 Marketplace Deliverable Cards (2-col grid synced with Folder) */}
          <AnimatedContent
            distance={55}
            duration={0.8}
            stagger={0.07}
            threshold={0.12}
            className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {cards.map((card, idx) => {
              const Icon = DELIVERABLE_ICONS[card.iconName];
              const isSelected = activeCardIdx === idx;
              return (
                <article
                  key={card.eyebrow}
                  onClick={() => {
                    setActiveCardIdx(idx);
                    setFolderOpen(true);
                  }}
                  className={`bg-ink-surface border rounded-lg p-5 flex flex-col gap-2.5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-primary-bright shadow-sheet'
                      : 'border-ink-border hover:border-primary-bright/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Icon className="size-5 text-primary-bright shrink-0" aria-hidden="true" />
                      <span className="eyebrow text-primary-bright">{card.eyebrow}</span>
                    </div>
                    <span className="font-mono text-[10px] text-ink-muted uppercase">{card.format}</span>
                  </div>

                  <div>
                    <h3 className="display text-[22px] leading-[1.08] text-ink-foreground mb-1">
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] text-ink-muted leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </AnimatedContent>
        </div>

        {/* Permanent My Projects Access Note */}
        <div className="mb-8 rounded-lg border border-ink-border bg-ink-surface/80 px-5 py-3.5 text-sm text-ink-foreground/90 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#FEF08A] text-[#07101A] font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
            {lang === 'es' ? 'Mis Proyectos' : 'My Projects'}
          </span>
          <span className="text-ink-muted">{deliverablesSection.permanentNote}</span>
        </div>

        {/* Full-Width Blue Subscriber-Services Callout Band */}
        <AnimatedContent
          distance={50}
          duration={0.8}
          threshold={0.12}
          className="bg-primary border border-primary-bright/40 rounded-lg p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <span className="eyebrow text-primary-foreground block mb-1">
              {overflowBanner.eyebrow}
            </span>
            <h3 className="display text-[28px] leading-[1.05] text-primary-foreground mb-1">
              {overflowBanner.headline}
            </h3>
            <p className="text-base text-primary-foreground/95 leading-relaxed">
              {overflowBanner.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => (onViewPricing ? onViewPricing() : onStartProject?.('project'))}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-card text-foreground border border-border text-[15px] font-semibold hover:bg-accent hover:text-accent-foreground transition-colors shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>{overflowBanner.ctaLabel}</span>
            <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </button>
        </AnimatedContent>
      </div>
    </section>
  );
}
