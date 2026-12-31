import { useMemo, useState } from 'react';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  FilterIcon,
  HistoryIcon,
  LayersIcon,
  LockIcon,
  PencilIcon,
  PlusIcon,
  PuzzleIcon,
  RefreshIcon,
  RotateCcwIcon,
  StarIcon,
  TableIcon,
  UserIcon,
} from './Icons';
import { FloorplanCadSvg } from './TakeoffCadCanvas';
import { useLanguage } from '../context/LanguageContext';
import { TOTAL_TAKEOFF_SF, type TakeoffZoneItem } from '../data/planpantherData';

type ScopeFilter = 'all' | 'area' | 'linear';

const SWATCH: Record<string, { fill: string; border: string; hatch: string }> = {
  'EPX-1': { fill: '#D4E7F6', border: '#1F86CD', hatch: '#7EAFD0' },
  'UC-1': { fill: '#F6D3C4', border: '#E87045', hatch: '#E39A7C' },
  'PC-1': { fill: '#F8E6B4', border: '#D4A017', hatch: '#D7B45A' },
  'SC-1': { fill: '#C9EEEF', border: '#16BBBC', hatch: '#6FCBCD' },
};

function downloadTakeoffCsv(zones: TakeoffZoneItem[], filename: string) {
  const header = 'Code,Name,Spec,Area SF,Linear LF';
  const rows = zones.map(
    (zone) =>
      `${zone.code},"${zone.name}","${zone.spec}",${zone.areaSf},${zone.baseLf}`
  );
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function ScopeSwatch({ code }: { code: string }) {
  if (code === 'CB-1') {
    return (
      <span className="mt-1 flex h-7 w-7 shrink-0 flex-col items-center justify-center gap-[3px]" aria-hidden="true">
        <span className="h-[3px] w-6 rounded-full bg-[#9F7ED6]" />
        <span className="h-[3px] w-6 rounded-full bg-[#9F7ED6]" />
      </span>
    );
  }
  if (code === 'JF-1') {
    return (
      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="h-0 w-6 border-t-[2.5px] border-dashed border-[#53BE70]" />
      </span>
    );
  }
  const swatch = SWATCH[code];
  return (
    <span
      className="mt-0.5 size-7 shrink-0 rounded-[6px] border"
      style={{
        backgroundColor: swatch.fill,
        borderColor: swatch.border,
        backgroundImage: `repeating-linear-gradient(135deg, transparent 0 3px, ${swatch.hatch} 3px 4px)`,
      }}
      aria-hidden="true"
    />
  );
}

export function TakeoffPreview() {
  const { lang, data } = useLanguage();
  const sheet = data.takeoffSheet;
  const showcase = data.productShowcase;
  const copy = showcase.takeoff;
  const zones = sheet.zones as TakeoffZoneItem[];
  const [lockedCode, setLockedCode] = useState<string | null>(null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [filter, setFilter] = useState<ScopeFilter>('all');
  const [tableView, setTableView] = useState(false);
  const [showFills, setShowFills] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [scaleQuarter, setScaleQuarter] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const [recalculating, setRecalculating] = useState(false);
  const [status, setStatus] = useState('');
  const [bookmarked, setBookmarked] = useState(false);
  const [tabOpen, setTabOpen] = useState(true);

  const sqFtLabel = lang === 'es' ? 'pies²' : 'sq ft';
  const lfLabel = 'LF';
  const activeCode = lockedCode ?? hoveredCode;
  const linearTotal = useMemo(
    () => zones.filter((zone) => zone.areaSf === 0).reduce((sum, zone) => sum + zone.baseLf, 0),
    [zones]
  );
  const visibleZones = zones.filter((zone) => {
    if (filter === 'area') return zone.areaSf > 0;
    if (filter === 'linear') return zone.areaSf === 0;
    return true;
  });

  const toggleLock = (code: string) => {
    setLockedCode((prev) => (prev === code ? null : code));
  };

  const cycleFilter = () => {
    setFilter((prev) => (prev === 'all' ? 'area' : prev === 'area' ? 'linear' : 'all'));
  };

  const exportCsv = () => {
    downloadTakeoffCsv(zones, 'planpanther-260001-takeoff.csv');
    setStatus(copy.exportReady);
  };

  const resetPreview = () => {
    setLockedCode(null);
    setHoveredCode(null);
    setFilter('all');
    setTableView(false);
    setShowFills(true);
    setShowNotes(true);
    setShowGrid(true);
    setScaleQuarter(false);
    setLayersOpen(false);
    setAuditOpen(false);
    setStatus('');
    setTabOpen(true);
  };

  const recalculate = () => {
    setRecalculating(true);
    setStatus(copy.recalculating);
    window.setTimeout(() => {
      setRecalculating(false);
      setStatus('');
    }, 700);
  };

  const filterLabel =
    filter === 'area' ? copy.filterArea : filter === 'linear' ? copy.filterLinear : copy.filterAll;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white text-[#0B121A] lg:h-full">
      <div className="flex h-9 items-end gap-1 bg-[#DEE1E6] px-2 pt-1.5">
        <div className="mb-2 ml-1 flex items-center gap-1.5" aria-hidden="true">
          <span className="size-[10px] rounded-full bg-[#FF5F57]" />
          <span className="size-[10px] rounded-full bg-[#FEBC2E]" />
          <span className="size-[10px] rounded-full bg-[#28C840]" />
        </div>
        {tabOpen ? (
          <div className="ml-2 flex h-7 min-w-0 max-w-[220px] items-center gap-1.5 rounded-t-[8px] bg-white px-2.5 text-[11px] font-medium text-[#3C4043]">
            <img src="/favicon.png" alt="" width={14} height={14} className="size-3.5 rounded-[3px]" />
            <span className="truncate">{showcase.tabTitle}</span>
            <button
              type="button"
              aria-label={showcase.browserCloseTab}
              onClick={() => setTabOpen(false)}
              className="ml-auto inline-flex size-4 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F1F3F4] cursor-pointer"
            >
              <CloseIcon className="size-2.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setTabOpen(true)}
            className="ml-2 mb-1 h-6 rounded-md bg-white/70 px-2 text-[11px] font-medium text-[#3C4043] cursor-pointer"
          >
            {showcase.tabTitle}
          </button>
        )}
        <button
          type="button"
          aria-label={showcase.browserNewTab}
          onClick={resetPreview}
          className="mb-1 inline-flex size-6 items-center justify-center rounded-full text-[#5F6368] hover:bg-black/5 cursor-pointer"
        >
          <PlusIcon className="size-3.5" aria-hidden="true" />
        </button>
        <span className="mb-1.5 ml-auto inline-flex size-6 items-center justify-center text-[#5F6368]" aria-hidden="true">
          <ChevronDownIcon className="size-3.5" />
        </span>
      </div>

      <div className="flex h-10 items-center gap-1 border-b border-[#E6E8EC] bg-[#F1F3F4] px-2">
        <button type="button" aria-label={showcase.browserBack} onClick={resetPreview} className="inline-flex size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-black/5 cursor-pointer">
          <ChevronLeftIcon className="size-4" aria-hidden="true" />
        </button>
        <button type="button" aria-label={showcase.browserForward} className="inline-flex size-7 items-center justify-center rounded-full text-[#B0B4B8] cursor-default">
          <ChevronRightIcon className="size-4" aria-hidden="true" />
        </button>
        <button type="button" aria-label={showcase.browserReload} onClick={resetPreview} className="inline-flex size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-black/5 cursor-pointer">
          <RefreshIcon className="size-3.5" aria-hidden="true" />
        </button>
        <div className="mx-1 flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-3 text-[12px] text-[#3C4043] shadow-[inset_0_0_0_1px_rgba(60,64,67,0.08)]">
          <LockIcon className="size-3 shrink-0 text-[#5F6368]" aria-hidden="true" />
          <span className="truncate">{showcase.windowTitle}</span>
        </div>
        <button
          type="button"
          aria-label={showcase.browserBookmark}
          aria-pressed={bookmarked}
          onClick={() => setBookmarked((prev) => !prev)}
          className={`inline-flex size-7 items-center justify-center rounded-full cursor-pointer ${bookmarked ? 'text-[#1A73E8]' : 'text-[#5F6368] hover:bg-black/5'}`}
        >
          <StarIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button type="button" aria-label={showcase.browserExtensions} className="hidden size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-black/5 cursor-pointer sm:inline-flex">
          <PuzzleIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button type="button" aria-label={showcase.browserProfile} className="mr-1 inline-flex size-6 items-center justify-center rounded-full bg-[#5F6368] text-white cursor-pointer">
          <UserIcon className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {tabOpen ? (
        <>
          <div className="flex flex-col gap-2 border-b border-[#E6E8EC] px-3 py-2 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="min-w-0 text-[13px] font-semibold leading-snug tracking-[-0.02em] sm:text-[14px]">
              {sheet.sheetCode} — {sheet.title}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[12px] font-medium text-[#5F6B76] tabular-nums">
                {TOTAL_TAKEOFF_SF.toLocaleString()} {sqFtLabel}
              </span>
              <button type="button" onClick={exportCsv} className="inline-flex h-7 items-center gap-1 rounded-md border border-[#D9DEE5] bg-white px-2 text-[11px] font-medium text-[#1F2933] hover:bg-[#F6F7F9] cursor-pointer">
                <DownloadIcon className="size-3" aria-hidden="true" />
                <span>{copy.export}</span>
              </button>
              <button type="button" onClick={() => setScaleQuarter((prev) => !prev)} className="inline-flex h-7 items-center gap-1 rounded-md border border-[#D9DEE5] bg-white px-2 text-[11px] font-medium text-[#1F2933] hover:bg-[#F6F7F9] cursor-pointer">
                <PencilIcon className="size-3" aria-hidden="true" />
                <span>{copy.editScale}</span>
              </button>
              <button
                type="button"
                aria-expanded={layersOpen}
                onClick={() => {
                  setLayersOpen((prev) => !prev);
                  setAuditOpen(false);
                }}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[#D9DEE5] bg-white px-2 text-[11px] font-medium text-[#1F2933] hover:bg-[#F6F7F9] cursor-pointer"
              >
                <LayersIcon className="size-3" aria-hidden="true" />
                <span>{copy.layers}</span>
              </button>
              <button
                type="button"
                aria-expanded={auditOpen}
                onClick={() => {
                  setAuditOpen((prev) => !prev);
                  setLayersOpen(false);
                }}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[#D9DEE5] bg-white px-2 text-[11px] font-medium text-[#1F2933] hover:bg-[#F6F7F9] cursor-pointer"
              >
                <HistoryIcon className="size-3" aria-hidden="true" />
                <span>{copy.auditLog}</span>
              </button>
              <button type="button" onClick={recalculate} className="inline-flex h-7 items-center gap-1 rounded-md border border-[#D9DEE5] bg-white px-2 text-[11px] font-medium text-[#1F2933] hover:bg-[#F6F7F9] cursor-pointer">
                <RotateCcwIcon className="size-3" aria-hidden="true" />
                <span>{recalculating ? copy.recalculating : copy.recalculate}</span>
              </button>
            </div>
          </div>

          {(layersOpen || auditOpen || status) && (
            <div className="border-b border-[#E6E8EC] bg-[#F7F8FA] px-3 py-2 sm:px-4">
              {layersOpen && (
                <div className="flex flex-wrap gap-3 text-[12px]">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={showFills} onChange={() => setShowFills((prev) => !prev)} />
                    {copy.layerFills}
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={showNotes} onChange={() => setShowNotes((prev) => !prev)} />
                    {copy.layerNotes}
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" checked={showGrid} onChange={() => setShowGrid((prev) => !prev)} />
                    {copy.layerGrid}
                  </label>
                </div>
              )}
              {auditOpen && (
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <p className="text-[12px] font-semibold">{copy.auditTitle}</p>
                    <button type="button" onClick={() => setAuditOpen(false)} className="text-[12px] font-medium text-[#0071B6] cursor-pointer">
                      {copy.auditClose}
                    </button>
                  </div>
                  <ul className="text-[12px] text-[#5F6B76]">
                    {copy.auditEntries.map((entry) => (
                      <li key={`${entry.date}-${entry.detail}`}>
                        {entry.date} · {entry.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {status ? (
                <p className="text-[12px] text-[#5F6B76]" aria-live="polite">
                  {status}
                </p>
              ) : null}
            </div>
          )}

          <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,1.42fr)_minmax(400px,1fr)]">
            <div className="flex min-h-0 items-start justify-center bg-white p-1.5 lg:self-start lg:p-2">
              <FloorplanCadSvg
                activeCode={activeCode}
                onHover={setHoveredCode}
                onToggle={toggleLock}
                showFills={showFills}
                showNotes={showNotes}
                showGrid={showGrid}
                scaleLabel={scaleQuarter ? copy.scaleQuarter : copy.scaleEighth}
              />
            </div>

            <aside className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-t border-[#E6E8EC] bg-[#F7F8FA] lg:border-l lg:border-t-0">
              <div className="flex flex-wrap items-start justify-between gap-2 px-3 pt-3">
                <div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.03em]">{copy.measuredAreas}</h3>
                  <p className="mt-0.5 text-[12px] text-[#6B7280] lg:whitespace-nowrap">{copy.measuredSubtitle}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={copy.filter}
                    title={filterLabel}
                    onClick={cycleFilter}
                    className={`inline-flex size-8 items-center justify-center rounded-md border bg-white cursor-pointer ${
                      filter === 'all' ? 'border-[#E1E5EA] text-[#6B7280] hover:bg-[#F3F4F6]' : 'border-[#B9D7EE] bg-[#EAF5FC] text-[#0B121A]'
                    }`}
                  >
                    <FilterIcon className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={tableView ? copy.listView : copy.tableView}
                    aria-pressed={tableView}
                    onClick={() => setTableView((prev) => !prev)}
                    className="inline-flex size-8 items-center justify-center rounded-md border border-[#E1E5EA] bg-white text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    <TableIcon className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={exportCsv}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#E1E5EA] bg-white px-2 text-[12px] font-medium text-[#1F2933] hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    <DownloadIcon className="size-3.5" aria-hidden="true" />
                    <span>{copy.csv}</span>
                  </button>
                </div>
              </div>

              <div className="mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-2" role="group" aria-label={copy.measuredAreas}>
                {visibleZones.map((zone) => {
                  const selected = activeCode === zone.code;
                  const specLine = zone.csi
                    ? `${zone.spec} (${zone.csi})`
                    : `${zone.spec} (${copy.linearScope})`;
                  return (
                    <button
                      key={zone.code}
                      type="button"
                      aria-pressed={lockedCode === zone.code}
                      onMouseEnter={() => setHoveredCode(zone.code)}
                      onMouseLeave={() => setHoveredCode(null)}
                      onClick={() => toggleLock(zone.code)}
                      className={`flex w-full items-center justify-between gap-2 rounded-[12px] border bg-white px-2.5 py-1 text-left shadow-[0_1px_1px_rgba(15,23,42,0.03)] transition-colors cursor-pointer ${
                        selected ? 'border-[#9CC7E6] bg-[#F4FAFE]' : 'border-[#E6E8EC] hover:border-[#D5DBE3]'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <ScopeSwatch code={zone.code} />
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold leading-tight">
                            {zone.code} · {zone.name}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] leading-snug text-[#6B7280]" title={specLine}>{specLine}</p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right tabular-nums">
                        {zone.areaSf > 0 ? (
                          <>
                            <p className="text-[13px] font-semibold">
                              {zone.areaSf.toLocaleString()} {sqFtLabel}
                            </p>
                            <p className="text-[11px] text-[#6B7280]">
                              {zone.baseLf.toLocaleString()} {lfLabel}
                            </p>
                          </>
                        ) : (
                          <p className="text-[13px] font-semibold">
                            {zone.baseLf.toLocaleString()} {lfLabel}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#E6E8EC] bg-[#F7F8FA] px-3 py-2.5">
                <div className="flex flex-col gap-1 text-[12px] sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <p>
                    <span className="text-[#6B7280]">{copy.totalCoated} </span>
                    <span className="font-semibold tabular-nums">
                      {recalculating ? '—' : `${TOTAL_TAKEOFF_SF.toLocaleString()} ${sqFtLabel}`}
                    </span>
                  </p>
                  <p>
                    <span className="text-[#6B7280]">{copy.totalLinear} </span>
                    <span className="font-semibold tabular-nums">
                      {recalculating ? '—' : `${linearTotal.toLocaleString()} ${lfLabel}`}
                    </span>
                  </p>
                </div>
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={exportCsv}
                    className="inline-flex h-8 items-center rounded-md border border-[#D9DEE5] bg-white px-3 text-[12px] font-medium hover:bg-[#F3F4F6] cursor-pointer"
                  >
                    {copy.exportReport}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </>
      ) : (
        <div className="flex flex-1 items-center justify-center bg-white px-6 text-center text-[14px] text-[#5F6B76]">
          <button type="button" onClick={() => setTabOpen(true)} className="font-medium text-[#0071B6] cursor-pointer">
            {showcase.tabTitle}
          </button>
        </div>
      )}
    </div>
  );
}
