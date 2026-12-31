import { useMemo, useState } from 'react';
import {
  DownloadIcon,
  FilterIcon,
  HistoryIcon,
  LayersIcon,
  PencilIcon,
  RotateCcwIcon,
  TableIcon,
} from './Icons';
import { FloorplanCadSvg } from './TakeoffCadCanvas';
import { useLanguage } from '../context/LanguageContext';
import { TOTAL_TAKEOFF_SF, type TakeoffZoneItem } from '../data/planpantherData';

type ScopeFilter = 'all' | 'area' | 'linear';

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

export function TakeoffPreview() {
  const { lang, data } = useLanguage();
  const sheet = data.takeoffSheet;
  const copy = data.productShowcase.takeoff;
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
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-card text-foreground">
      <div className="flex flex-col gap-2 border-b border-border px-3 py-2.5 sm:px-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="min-w-0 text-[13px] font-semibold leading-snug tracking-[-0.02em] sm:text-[14px]">
          {sheet.sheetCode} — {sheet.title}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[12px] font-medium text-muted-foreground tabular-nums">
            {TOTAL_TAKEOFF_SF.toLocaleString()} {sqFtLabel}
          </span>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-[12px] font-medium text-foreground hover:bg-muted cursor-pointer"
          >
            <DownloadIcon className="size-3.5" aria-hidden="true" />
            <span>{copy.export}</span>
          </button>
          <button
            type="button"
            onClick={() => setScaleQuarter((prev) => !prev)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-[12px] font-medium text-foreground hover:bg-muted cursor-pointer"
          >
            <PencilIcon className="size-3.5" aria-hidden="true" />
            <span>{copy.editScale}</span>
          </button>
          <button
            type="button"
            aria-expanded={layersOpen}
            onClick={() => {
              setLayersOpen((prev) => !prev);
              setAuditOpen(false);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-[12px] font-medium text-foreground hover:bg-muted cursor-pointer"
          >
            <LayersIcon className="size-3.5" aria-hidden="true" />
            <span>{copy.layers}</span>
          </button>
          <button
            type="button"
            aria-expanded={auditOpen}
            onClick={() => {
              setAuditOpen((prev) => !prev);
              setLayersOpen(false);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-[12px] font-medium text-foreground hover:bg-muted cursor-pointer"
          >
            <HistoryIcon className="size-3.5" aria-hidden="true" />
            <span>{copy.auditLog}</span>
          </button>
          <button
            type="button"
            onClick={recalculate}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-[12px] font-medium text-foreground hover:bg-muted cursor-pointer"
          >
            <RotateCcwIcon className="size-3.5" aria-hidden="true" />
            <span>{recalculating ? copy.recalculating : copy.recalculate}</span>
          </button>
        </div>
      </div>

      {(layersOpen || auditOpen || status) && (
        <div className="border-b border-border bg-muted/40 px-3 py-2 sm:px-4">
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
                <button
                  type="button"
                  onClick={() => setAuditOpen(false)}
                  className="text-[12px] font-medium text-primary cursor-pointer"
                >
                  {copy.auditClose}
                </button>
              </div>
              <ul className="text-[12px] text-muted-foreground">
                {copy.auditEntries.map((entry) => (
                  <li key={`${entry.date}-${entry.detail}`}>
                    {entry.date} · {entry.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {status ? (
            <p className="text-[12px] text-muted-foreground" aria-live="polite">
              {status}
            </p>
          ) : null}
        </div>
      )}

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.95fr)]">
        <div className="flex h-[320px] min-h-0 items-center justify-center bg-card p-2 sm:h-[420px] sm:p-3 lg:h-auto lg:self-center">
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

        <aside className="flex min-h-0 flex-1 flex-col border-t border-border lg:border-l lg:border-t-0">
          <div className="flex items-start justify-between gap-2 px-4 pt-4">
            <div>
              <h3 className="text-[18px] font-semibold tracking-[-0.03em]">{copy.measuredAreas}</h3>
              <p className="mt-0.5 text-[12px] text-muted-foreground">{copy.measuredSubtitle}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={copy.filter}
                title={filterLabel}
                onClick={cycleFilter}
                className={`inline-flex size-8 items-center justify-center rounded-md border cursor-pointer ${
                  filter === 'all' ? 'border-border text-muted-foreground hover:bg-muted' : 'border-primary/30 bg-accent text-foreground'
                }`}
              >
                <FilterIcon className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={tableView ? copy.listView : copy.tableView}
                aria-pressed={tableView}
                onClick={() => setTableView((prev) => !prev)}
                className="inline-flex size-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted cursor-pointer"
              >
                <TableIcon className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-border px-2 text-[12px] font-medium text-foreground hover:bg-muted cursor-pointer"
              >
                <DownloadIcon className="size-3.5" aria-hidden="true" />
                <span>{copy.csv}</span>
              </button>
            </div>
          </div>

          <div className="mt-3 min-h-0 flex-1 overflow-y-auto px-3 pb-3" role="group" aria-label={copy.measuredAreas}>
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
                  className={`mb-1 flex w-full items-start justify-between gap-3 rounded-lg px-2 py-2.5 text-left transition-colors cursor-pointer ${
                    selected ? 'bg-accent' : 'hover:bg-muted/70'
                  } ${tableView ? 'border border-border' : ''}`}
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    {zone.areaSf > 0 ? (
                      <span
                        className="mt-0.5 size-7 shrink-0 rounded-[6px]"
                        style={{ backgroundColor: zone.colorVar }}
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="mt-3 h-0.5 w-7 shrink-0 rounded-full" style={{ backgroundColor: zone.colorVar }} aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold leading-tight">
                        {zone.code} · {zone.name}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{specLine}</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right tabular-nums">
                    {zone.areaSf > 0 ? (
                      <>
                        <p className="text-[13px] font-semibold">
                          {zone.areaSf.toLocaleString()} {sqFtLabel}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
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

          <div className="border-t border-border px-4 py-3">
            <div className="flex items-center justify-between gap-3 text-[13px]">
              <p>
                <span className="text-muted-foreground">{copy.totalCoated} </span>
                <span className="font-semibold tabular-nums">
                  {recalculating ? '—' : `${TOTAL_TAKEOFF_SF.toLocaleString()} ${sqFtLabel}`}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">{copy.totalLinear} </span>
                <span className="font-semibold tabular-nums">
                  {recalculating ? '—' : `${linearTotal.toLocaleString()} ${lfLabel}`}
                </span>
              </p>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex h-9 items-center rounded-md border border-border px-3 text-[12px] font-medium hover:bg-muted cursor-pointer"
              >
                {copy.exportReport}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
