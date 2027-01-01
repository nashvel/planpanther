import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BrowserSidePanelIcon,
  CloseIcon,
  Cube3dIcon,
  ExportDocIcon,
  HomeOutlineIcon,
  LayersOutlineIcon,
  MeasureAreaIcon,
  MeasurePencilIcon,
  MoreVerticalIcon,
  PlusIcon,
  PrintIcon,
  RefreshIcon,
  SnappingIcon,
  StarIcon,
  StarOutlineIcon,
  TuneIcon,
  UserIcon,
} from './Icons';
import {
  ArchitecturalSheetSvg,
  SCHEDULE_ROWS,
  type ActiveTool,
  type AreaMeasurement,
  type LinearMeasurement,
  type Point2D,
  type SheetLayerState,
} from './ArchitecturalSheetSvg';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_LAYERS: SheetLayerState = {
  fills: true,
  coveBase: true,
  joints: true,
  dimensions: true,
  equipment: true,
  callouts: true,
};

function downloadScheduleCsv() {
  const header = 'Mark,Scope / System,Specification,Area (SF),Perimeter (LF),CSI Code';
  const rows = SCHEDULE_ROWS.map(
    (r) => `"${r.mark}","${r.scope}","${r.spec.replace(/"/g, '""')}",${r.areaSf},${r.perimLf},"${r.csi}"`
  );
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'planpanther-260001-CA-101-schedule.csv';
  link.click();
  URL.revokeObjectURL(url);
}

function downloadSheetSvg(svgEl: SVGSVGElement | null) {
  if (!svgEl) return;
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'planpanther-260001-CA-101.svg';
  link.click();
  URL.revokeObjectURL(url);
}

function printSheetSvg(svgEl: SVGSVGElement | null): boolean {
  if (!svgEl) return false;
  const printWin = window.open('', '_blank', 'width=1200,height=780');
  if (!printWin) return false;
  const serialized = new XMLSerializer().serializeToString(svgEl);
  printWin.document.open();
  printWin.document.write(`<!doctype html>
<html>
<head>
<title>CA-101 · Valley Cold Storage & Logistics (260001)</title>
<style>
  @page { size: landscape; margin: 10mm; }
  body { margin: 0; display: flex; align-items: center; justify-content: center; background: #fff; font-family: system-ui, sans-serif; }
  svg { width: 100%; height: auto; max-height: 96vh; }
</style>
</head>
<body>${serialized}<script>window.onload=function(){window.print();}</script></body>
</html>`);
  printWin.document.close();
  return true;
}

interface Isometric3DViewProps {
  activeCode: string | null;
  onHover: (code: string | null) => void;
  onToggle: (code: string) => void;
  rotationZ: number;
  onRotationChange: (deg: number) => void;
  onExit: () => void;
}

function Isometric3DView({
  activeCode,
  onHover,
  onToggle,
  rotationZ,
  onRotationChange,
  onExit,
}: Isometric3DViewProps) {
  const zones3d = [
    {
      code: 'EPX-1',
      label: 'EPX-1 · 24,800 SF',
      sub: '101 Packaging + Bay',
      left: '0%',
      top: '0%',
      width: '52.7%',
      height: '100%',
      bg: '#CFE2F2',
      border: '#1F86CD',
      wallHeight: 28,
    },
    {
      code: 'UC-1',
      label: 'UC-1 · 11,400 SF',
      sub: '104 Washdown + Cold',
      left: '52.7%',
      top: '0%',
      width: '25.7%',
      height: '100%',
      bg: '#EEA790',
      border: '#D9643A',
      wallHeight: 32,
    },
    {
      code: 'SC-1',
      label: 'SC-1 · 5,600 SF',
      sub: '106 Dry Storage',
      left: '78.4%',
      top: '0%',
      width: '21.6%',
      height: '49%',
      bg: '#B1DFDB',
      border: '#139A9B',
      wallHeight: 24,
    },
    {
      code: 'PC-1',
      label: 'PC-1 · 6,200 SF',
      sub: '107 Showroom + Lobby',
      left: '78.4%',
      top: '49%',
      width: '21.6%',
      height: '51%',
      bg: '#F4DCA8',
      border: '#C9961A',
      wallHeight: 22,
    },
  ];

  const activeRow = activeCode ? SCHEDULE_ROWS.find((r) => r.mark === activeCode) : null;

  return (
    <div className="relative flex min-h-[420px] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#EEF2F7] px-6 py-10 sm:min-h-[520px]">
      {/* Subtle Blueprint Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Floating 3D Controls */}
      <div className="relative z-20 mb-4 flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#D1D5DB] bg-white/95 px-4 py-1.5 text-[12px] shadow-sm backdrop-blur-sm">
        <span className="font-semibold text-[#111827]">3D Isometric Massing · CA-101</span>
        <span className="h-3.5 w-px bg-[#E5E7EB]" aria-hidden="true" />
        <label className="inline-flex items-center gap-2 text-[#4B5563]">
          <span>Orbit</span>
          <input
            type="range"
            min={-55}
            max={15}
            value={rotationZ}
            onChange={(e) => onRotationChange(Number(e.target.value))}
            className="h-1.5 w-24 accent-[#0071B6] cursor-pointer"
          />
        </label>
        <button
          type="button"
          onClick={onExit}
          className="rounded-full bg-[#111827] px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-[#0071B6] transition-colors cursor-pointer"
        >
          Back to 2D Plan
        </button>
      </div>

      {/* 3D Extruded Building Stage */}
      <div
        className="relative z-10 flex w-full max-w-[780px] items-center justify-center py-8"
        style={{ perspective: '1200px' }}
      >
        <div
          className="relative aspect-[148/68] w-[86%] transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(56deg) rotateZ(${rotationZ}deg)`,
            transformStyle: 'preserve-3d',
            boxShadow: '26px 32px 46px rgba(15, 23, 42, 0.22)',
          }}
        >
          {/* Concrete Slab Extrusion Base */}
          <div
            className="absolute inset-0 rounded-[2px] border-2 border-[#334155] bg-[#CBD5E1]"
            style={{ transform: 'translateZ(-14px)' }}
          />

          {/* Interactive Extruded Zones */}
          {zones3d.map((z) => {
            const isSelected = activeCode === z.code;
            const lift = isSelected ? 22 : 6;
            return (
              <button
                key={z.code}
                type="button"
                onMouseEnter={() => onHover(z.code)}
                onMouseLeave={() => onHover(null)}
                onClick={() => onToggle(z.code)}
                className="absolute flex flex-col items-center justify-center border-2 text-center transition-all duration-200 cursor-pointer"
                style={{
                  left: z.left,
                  top: z.top,
                  width: z.width,
                  height: z.height,
                  backgroundColor: z.bg,
                  borderColor: isSelected ? '#0071B6' : z.border,
                  opacity: isSelected ? 1 : 0.52,
                  transform: `translateZ(${lift}px)`,
                  boxShadow: isSelected
                    ? `0 18px 28px rgba(0, 113, 182, 0.28), inset 0 0 0 2px #0071B6`
                    : `0 10px 16px rgba(15, 23, 42, 0.14)`,
                }}
              >
                <span className="rounded bg-white/85 px-2 py-0.5 text-[11px] font-bold text-[#111827] shadow-xs">
                  {z.label}
                </span>
                <span className="mt-0.5 text-[9.5px] font-semibold text-[#334155]">{z.sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Interactive Scope Legend */}
      <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-1.5">
        {SCHEDULE_ROWS.map((row) => {
          const isSelected = activeCode === row.mark;
          return (
            <button
              key={row.mark}
              type="button"
              onMouseEnter={() => onHover(row.mark)}
              onMouseLeave={() => onHover(null)}
              onClick={() => onToggle(row.mark)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#0071B6] bg-[#EDF6FD] text-[#0071B6]'
                  : 'border-[#D1D5DB] bg-white text-[#1F2937] hover:bg-[#F9FAFB]'
              }`}
            >
              <span
                className="size-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: row.markBg }}
              />
              <span>{row.mark}</span>
              <span className="font-normal text-[#6B7280]">
                {row.areaSf > 0 ? row.areaLabel : row.perimLabel}
              </span>
            </button>
          );
        })}
      </div>

      {activeRow && (
        <p className="relative z-20 mt-2 text-[12px] font-medium text-[#374151]">
          <span className="font-bold text-[#111827]">{activeRow.mark}</span> · {activeRow.scope}: {activeRow.spec} ({activeRow.csi})
        </p>
      )}
    </div>
  );
}

export function TakeoffPreview() {
  const { data } = useLanguage();
  const showcase = data.productShowcase;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [tabOpen, setTabOpen] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);

  const [lockedCode, setLockedCode] = useState<string | null>(null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const [layersOpen, setLayersOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [layers, setLayers] = useState<SheetLayerState>(DEFAULT_LAYERS);

  const [activeTool, setActiveTool] = useState<ActiveTool>('select');
  const [snapping, setSnapping] = useState(false);
  const [view3D, setView3D] = useState(false);
  const [rotationZ, setRotationZ] = useState(-24);

  const [measurements, setMeasurements] = useState<LinearMeasurement[]>([]);
  const [areaMeasurements, setAreaMeasurements] = useState<AreaMeasurement[]>([]);
  const [draftStart, setDraftStart] = useState<Point2D | null>(null);
  const [cursorPoint, setCursorPoint] = useState<Point2D | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeCode = lockedCode ?? hoveredCode;
  const activeRow = activeCode ? SCHEDULE_ROWS.find((r) => r.mark === activeCode) ?? null : null;

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDraftStart(null);
        setActiveTool('select');
        setLayersOpen(false);
        setExportOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleLock = (code: string) => {
    setLockedCode((prev) => (prev === code ? null : code));
  };

  const resetAll = () => {
    setTabOpen(true);
    setLockedCode(null);
    setHoveredCode(null);
    setLayers(DEFAULT_LAYERS);
    setLayersOpen(false);
    setExportOpen(false);
    setActiveTool('select');
    setSnapping(false);
    setView3D(false);
    setRotationZ(-24);
    setMeasurements([]);
    setAreaMeasurements([]);
    setDraftStart(null);
    setCursorPoint(null);
    setToast(null);
  };

  const handleToggleTool = (tool: 'measure' | 'area') => {
    setView3D(false);
    setLayersOpen(false);
    setExportOpen(false);
    setDraftStart(null);
    setActiveTool((prev) => (prev === tool ? 'select' : tool));
  };

  const handleCanvasClick = (point: Point2D) => {
    if (activeTool === 'select') return;
    if (!draftStart) {
      setDraftStart(point);
      return;
    }
    if (activeTool === 'measure') {
      setMeasurements((prev) => [
        ...prev,
        { id: `${Date.now()}-${prev.length}`, start: draftStart, end: point },
      ]);
      setDraftStart(null);
    } else if (activeTool === 'area') {
      setAreaMeasurements((prev) => [
        ...prev,
        { id: `${Date.now()}-${prev.length}`, start: draftStart, end: point },
      ]);
      setDraftStart(null);
    }
  };

  const handlePrint = () => {
    setLayersOpen(false);
    setExportOpen(false);
    if (view3D) {
      setView3D(false);
      setToast('Switched to 2D sheet CA-101. Click Print again to print.');
      return;
    }
    const opened = printSheetSvg(svgRef.current);
    setToast(
      opened
        ? 'Prepared CA-101 Floor Coatings Plan for printing.'
        : 'Pop-up blocked. Allow pop-ups or export SVG/CSV.'
    );
  };

  const toggleLayer = (key: keyof SheetLayerState) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toolbarBtnBase =
    'inline-flex h-[32px] items-center gap-1.5 rounded-[7px] border px-2 xl:px-2.5 text-[11.5px] xl:text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shadow-[0_1px_1px_rgba(15,23,42,0.03)]';
  const toolbarBtnIdle = 'border-[#D1D5DB] bg-white text-[#1F2937] hover:bg-[#F9FAFB] hover:border-[#BFC6D0]';
  const toolbarBtnActive = 'border-[#0071B6] bg-[#EDF6FD] text-[#0071B6]';

  const totalUserMarks = measurements.length + areaMeasurements.length;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white text-[#111827]">
      {/* =================================================================== */}
      {/* 1. BROWSER TAB STRIP                                                */}
      {/* =================================================================== */}
      <div className="flex h-[34px] items-end gap-1 bg-[#DCE5F4] px-3 pt-1.5">
        <div className="mb-2 flex items-center gap-[7px]" aria-hidden="true">
          <span className="size-[11px] rounded-full bg-[#FF5F56] ring-1 ring-black/10" />
          <span className="size-[11px] rounded-full bg-[#FFBD2E] ring-1 ring-black/10" />
          <span className="size-[11px] rounded-full bg-[#27C93F] ring-1 ring-black/10" />
        </div>

        {tabOpen ? (
          <div className="ml-2.5 flex h-[28px] w-[178px] min-w-0 items-center gap-2 rounded-t-[9px] bg-white px-2.5 text-[11.5px] font-medium text-[#202124] shadow-[0_-1px_2px_rgba(15,23,42,0.04)]">
            <span
              className="inline-flex size-3.5 shrink-0 items-center justify-center rounded-[3px] bg-[#111827] text-[9px] font-extrabold leading-none text-white"
              aria-hidden="true"
            >
              P
            </span>
            <span className="truncate">{showcase.tabTitle}</span>
            <button
              type="button"
              aria-label={showcase.browserCloseTab}
              onClick={() => setTabOpen(false)}
              className="ml-auto inline-flex size-4 shrink-0 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#E8EAED] cursor-pointer"
            >
              <CloseIcon className="size-2.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setTabOpen(true)}
            className="mb-1 ml-2.5 h-6 rounded-md bg-white/75 px-2.5 text-[11.5px] font-medium text-[#3C4043] hover:bg-white cursor-pointer"
          >
            {showcase.tabTitle}
          </button>
        )}

        <button
          type="button"
          aria-label={showcase.browserNewTab}
          title="Reset sample preview"
          onClick={resetAll}
          className="mb-1 ml-0.5 inline-flex size-6 items-center justify-center rounded-full text-[#5F6368] hover:bg-black/5 cursor-pointer"
        >
          <PlusIcon className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* =================================================================== */}
      {/* 2. BROWSER ADDRESS BAR                                              */}
      {/* =================================================================== */}
      <div className="flex h-[38px] items-center gap-1.5 border-b border-[#E5E7EB] bg-white px-2.5">
        <button
          type="button"
          aria-label={showcase.browserBack}
          onClick={resetAll}
          className="inline-flex size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F1F3F4] cursor-pointer"
        >
          <ArrowLeftIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={showcase.browserForward}
          className="inline-flex size-7 items-center justify-center rounded-full text-[#C4C7C5] cursor-default"
        >
          <ArrowRightIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={showcase.browserReload}
          onClick={resetAll}
          className="inline-flex size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F1F3F4] cursor-pointer"
        >
          <RefreshIcon className="size-3.5" aria-hidden="true" />
        </button>

        {/* Pill URL Field */}
        <div className="mx-1 flex h-[27px] min-w-0 flex-1 items-center gap-2 rounded-full bg-[#EFF2F6] px-3 text-[12px] text-[#3C4043]">
          <TuneIcon className="size-3.5 shrink-0 text-[#5F6368]" aria-hidden="true" />
          <span className="truncate font-normal tracking-[-0.005em]">{showcase.windowTitle}</span>
          <button
            type="button"
            aria-label={showcase.browserBookmark}
            aria-pressed={bookmarked}
            onClick={() => setBookmarked((prev) => !prev)}
            className={`ml-auto inline-flex size-5 shrink-0 items-center justify-center rounded-full cursor-pointer ${
              bookmarked ? 'text-[#1A73E8]' : 'text-[#5F6368] hover:text-[#202124]'
            }`}
          >
            {bookmarked ? (
              <StarIcon className="size-3.5" aria-hidden="true" />
            ) : (
              <StarOutlineIcon className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <button
          type="button"
          aria-label={showcase.browserExtensions}
          onClick={() => {
            setLayersOpen((prev) => !prev);
            setExportOpen(false);
          }}
          className="hidden size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F1F3F4] cursor-pointer sm:inline-flex"
        >
          <BrowserSidePanelIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={showcase.browserProfile}
          className="inline-flex size-6 items-center justify-center rounded-full bg-[#D3E3FD] text-[#1A73E8] cursor-pointer"
        >
          <UserIcon className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Browser menu"
          onClick={resetAll}
          className="hidden size-7 items-center justify-center rounded-full text-[#5F6368] hover:bg-[#F1F3F4] cursor-pointer sm:inline-flex"
        >
          <MoreVerticalIcon className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {tabOpen ? (
        <>
          {/* =================================================================== */}
          {/* 3. APPLICATION TOOLBAR BAR                                          */}
          {/* =================================================================== */}
          <div className="relative z-20 flex flex-col gap-2 border-b border-[#E5E7EB] bg-white px-3.5 py-2.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Left Project Title + Area */}
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Reset view"
                title="Reset CA-101 view"
                onClick={resetAll}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer"
              >
                <HomeOutlineIcon className="size-[18px]" aria-hidden="true" />
              </button>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[13.5px] font-semibold tracking-[-0.015em] text-[#111827] sm:text-[14.5px]">
                  260001 · Valley Cold Storage &amp; Logistics: Refrigerated Expansion
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12px] font-medium text-[#6B7280] tabular-nums">
                  <span>48,000 sq ft</span>
                  {activeRow && (
                    <span className="inline-flex items-center gap-1.5 text-[#0071B6]">
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold">
                        {activeRow.mark}: {activeRow.areaSf > 0 ? activeRow.areaLabel : activeRow.perimLabel}
                      </span>
                      {lockedCode && (
                        <button
                          type="button"
                          onClick={() => setLockedCode(null)}
                          className="rounded px-1 text-[10.5px] text-[#4B5563] underline hover:text-[#111827] cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Right 7 Action Buttons */}
            <div className="relative flex flex-wrap items-center gap-1.5">
              {/* 1. Layers */}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={layersOpen}
                  onClick={() => {
                    setLayersOpen((prev) => !prev);
                    setExportOpen(false);
                  }}
                  className={`${toolbarBtnBase} ${layersOpen ? toolbarBtnActive : toolbarBtnIdle}`}
                >
                  <LayersOutlineIcon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Layers</span>
                </button>

                {layersOpen && (
                  <div className="absolute right-0 top-[calc(100%+6px)] z-40 w-[216px] rounded-[10px] border border-[#D1D5DB] bg-white p-2.5 text-[12px] shadow-[0_12px_28px_rgba(15,23,42,0.14)] lg:left-0 lg:right-auto">
                    <div className="mb-2 flex items-center justify-between border-b border-[#F1F5F9] pb-1.5">
                      <span className="font-semibold text-[#111827]">CAD Sheet Layers</span>
                      <button
                        type="button"
                        onClick={() => setLayers(DEFAULT_LAYERS)}
                        className="text-[11px] font-medium text-[#0071B6] hover:underline cursor-pointer"
                      >
                        Show all
                      </button>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {(
                        [
                          ['fills', 'Coating Fills (EPX/UC/SC/PC)'],
                          ['coveBase', 'Integral Cove Base (CB-1)'],
                          ['joints', 'Control Joints (JF-1)'],
                          ['dimensions', 'Dimensions & Grid'],
                          ['equipment', 'Equipment & Fixtures'],
                          ['callouts', 'Room & Scope Callouts'],
                        ] as [keyof SheetLayerState, string][]
                      ).map(([key, label]) => (
                        <label
                          key={key}
                          className="flex items-center gap-2 rounded px-1 py-0.5 text-[#374151] hover:bg-[#F8FAFC] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={layers[key]}
                            onChange={() => toggleLayer(key)}
                            className="size-3.5 accent-[#0071B6] cursor-pointer"
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Measure */}
              <button
                type="button"
                aria-pressed={activeTool === 'measure'}
                onClick={() => handleToggleTool('measure')}
                className={`${toolbarBtnBase} ${activeTool === 'measure' ? toolbarBtnActive : toolbarBtnIdle}`}
              >
                <MeasurePencilIcon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Measure</span>
              </button>

              {/* 3. Measure Area */}
              <button
                type="button"
                aria-pressed={activeTool === 'area'}
                onClick={() => handleToggleTool('area')}
                className={`${toolbarBtnBase} ${activeTool === 'area' ? toolbarBtnActive : toolbarBtnIdle}`}
              >
                <MeasureAreaIcon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Measure Area</span>
              </button>

              {/* 4. Snapping */}
              <button
                type="button"
                aria-pressed={snapping}
                onClick={() => {
                  setSnapping((prev) => {
                    const next = !prev;
                    setToast(next ? 'CAD grid & vertex snapping enabled.' : 'Snapping disabled.');
                    return next;
                  });
                }}
                className={`${toolbarBtnBase} ${snapping ? toolbarBtnActive : toolbarBtnIdle}`}
              >
                <SnappingIcon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Snapping</span>
              </button>

              {/* 5. Export PDF/CAD */}
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={exportOpen}
                  onClick={() => {
                    setExportOpen((prev) => !prev);
                    setLayersOpen(false);
                  }}
                  className={`${toolbarBtnBase} ${exportOpen ? toolbarBtnActive : toolbarBtnIdle}`}
                >
                  <ExportDocIcon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Export PDF/CAD</span>
                </button>

                {exportOpen && (
                  <div className="absolute right-0 top-[calc(100%+6px)] z-40 w-[210px] rounded-[10px] border border-[#D1D5DB] bg-white p-1.5 text-[12px] shadow-[0_12px_28px_rgba(15,23,42,0.14)]">
                    <button
                      type="button"
                      onClick={() => {
                        downloadScheduleCsv();
                        setExportOpen(false);
                        setToast('Downloaded Floor Coatings Schedule (CSV).');
                      }}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-medium text-[#1F2937] hover:bg-[#F3F4F6] cursor-pointer"
                    >
                      <span>Coatings Schedule</span>
                      <span className="font-mono text-[10px] text-[#6B7280]">CSV</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        downloadSheetSvg(svgRef.current);
                        setExportOpen(false);
                        setToast('Downloaded Vector CAD Sheet CA-101 (SVG).');
                      }}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-medium text-[#1F2937] hover:bg-[#F3F4F6] cursor-pointer"
                    >
                      <span>CAD Sheet CA-101</span>
                      <span className="font-mono text-[10px] text-[#6B7280]">SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-medium text-[#1F2937] hover:bg-[#F3F4F6] cursor-pointer"
                    >
                      <span>Print / Save as PDF</span>
                      <span className="font-mono text-[10px] text-[#6B7280]">PDF</span>
                    </button>
                  </div>
                )}
              </div>

              {/* 6. View 3D */}
              <button
                type="button"
                aria-pressed={view3D}
                onClick={() => {
                  setView3D((prev) => !prev);
                  setLayersOpen(false);
                  setExportOpen(false);
                  setActiveTool('select');
                  setDraftStart(null);
                }}
                className={`${toolbarBtnBase} ${view3D ? toolbarBtnActive : toolbarBtnIdle}`}
              >
                <Cube3dIcon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>View 3D</span>
              </button>

              {/* 7. Print */}
              <button
                type="button"
                onClick={handlePrint}
                className={`${toolbarBtnBase} ${toolbarBtnIdle}`}
              >
                <PrintIcon className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* =================================================================== */}
          {/* 4. SHEET VIEWPORT (LIGHT GRAY CANVAS MARGIN + WHITE CA-101 SHEET)   */}
          {/* =================================================================== */}
          <div className="relative flex-1 bg-[#F3F4F6] p-2.5 sm:p-3">
            <div className="relative overflow-x-auto rounded-[6px] bg-white shadow-[0_1px_4px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.06]">
              {view3D ? (
                <Isometric3DView
                  activeCode={activeCode}
                  onHover={setHoveredCode}
                  onToggle={toggleLock}
                  rotationZ={rotationZ}
                  onRotationChange={setRotationZ}
                  onExit={() => setView3D(false)}
                />
              ) : (
                <div className="min-w-[820px] w-full">
                  <ArchitecturalSheetSvg
                    svgRef={svgRef}
                    activeCode={activeCode}
                    lockedCode={lockedCode}
                    onHover={setHoveredCode}
                    onToggle={toggleLock}
                    onClearSelection={() => {
                      setLockedCode(null);
                      setHoveredCode(null);
                    }}
                    layers={layers}
                    activeTool={activeTool}
                    snapping={snapping}
                    measurements={measurements}
                    areaMeasurements={areaMeasurements}
                    draftStart={draftStart}
                    cursorPoint={cursorPoint}
                    onCanvasClick={handleCanvasClick}
                    onCanvasMove={setCursorPoint}
                  />
                </div>
              )}
            </div>

            {/* Contextual Floating HUD ONLY when Measure / Area tool or user marks are active */}
            {!view3D && (activeTool !== 'select' || totalUserMarks > 0) && (
              <div className="pointer-events-auto absolute bottom-5 left-5 z-30 flex flex-wrap items-center gap-2 rounded-full border border-[#D1D5DB] bg-white/95 px-3 py-1.5 text-[11.5px] font-medium text-[#1F2937] shadow-md backdrop-blur-sm">
                <span className="size-2 rounded-full bg-[#0071B6]" aria-hidden="true" />
                <span>
                  {activeTool === 'measure'
                    ? draftStart
                      ? 'Click second point to finish measurement'
                      : 'Measure mode: click two points on plan'
                    : activeTool === 'area'
                      ? draftStart
                        ? 'Click opposite corner to finish area box'
                        : 'Area mode: click two corners on plan'
                      : `${totalUserMarks} measurement${totalUserMarks === 1 ? '' : 's'} placed`}
                </span>
                {totalUserMarks > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMeasurements([]);
                      setAreaMeasurements([]);
                      setDraftStart(null);
                    }}
                    className="rounded-full border border-[#E5E7EB] px-2 py-0.5 text-[11px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                {activeTool !== 'select' && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTool('select');
                      setDraftStart(null);
                    }}
                    className="rounded-full bg-[#111827] px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-[#0071B6] cursor-pointer"
                  >
                    Done
                  </button>
                )}
              </div>
            )}

            {/* Ephemeral Toast Notification (only appears briefly on toolbar action) */}
            {toast && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute bottom-5 right-5 z-30 rounded-lg bg-[#111827]/92 px-3 py-1.5 text-[12px] font-medium text-white shadow-lg"
              >
                {toast}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="flex min-h-[360px] flex-1 items-center justify-center bg-[#F3F4F6] px-6 text-center text-[14px] text-[#5F6B76]">
          <button
            type="button"
            onClick={() => setTabOpen(true)}
            className="rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 font-medium text-[#0071B6] shadow-xs hover:bg-[#F9FAFB] cursor-pointer"
          >
            Reopen {showcase.tabTitle} (Sheet CA-101)
          </button>
        </div>
      )}
    </div>
  );
}
