import { type KeyboardEvent, type MouseEvent, type RefObject, useMemo } from 'react';

export interface SheetLayerState {
  fills: boolean;
  coveBase: boolean;
  joints: boolean;
  dimensions: boolean;
  equipment: boolean;
  callouts: boolean;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface LinearMeasurement {
  id: string;
  start: Point2D;
  end: Point2D;
}

export interface AreaMeasurement {
  id: string;
  start: Point2D;
  end: Point2D;
}

export type ActiveTool = 'select' | 'measure' | 'area';

export interface ArchitecturalSheetSvgProps {
  svgRef?: RefObject<SVGSVGElement | null>;
  activeCode: string | null;
  lockedCode: string | null;
  onHover: (code: string | null) => void;
  onToggle: (code: string) => void;
  onClearSelection: () => void;
  layers: SheetLayerState;
  activeTool: ActiveTool;
  snapping: boolean;
  measurements: LinearMeasurement[];
  areaMeasurements: AreaMeasurement[];
  draftStart: Point2D | null;
  cursorPoint: Point2D | null;
  onCanvasClick: (point: Point2D) => void;
  onCanvasMove: (point: Point2D | null) => void;
}

// Floor plan calibration:
// Building width: x = 98..858 (760px) = 148'-0" -> 5.135135 px/ft
// Building height: y = 114..480 (366px) = 68'-0" -> 5.382353 px/ft
export const PLAN_BOUNDS = {
  x1: 98,
  x2: 858,
  y1: 114,
  y2: 480,
  pxPerFtX: 760 / 148,
  pxPerFtY: 366 / 68,
};

const SNAP_POINTS: Point2D[] = [
  // Exterior corners & bay intersections
  { x: 98, y: 114 },
  { x: 314, y: 114 },
  { x: 499, y: 114 },
  { x: 694, y: 114 },
  { x: 858, y: 114 },
  { x: 98, y: 211 },
  { x: 314, y: 211 },
  { x: 499, y: 211 },
  { x: 694, y: 211 },
  { x: 858, y: 211 },
  { x: 98, y: 298 },
  { x: 314, y: 298 },
  { x: 499, y: 298 },
  { x: 694, y: 298 },
  { x: 858, y: 298 },
  { x: 98, y: 394 },
  { x: 314, y: 394 },
  { x: 499, y: 394 },
  { x: 694, y: 394 },
  { x: 858, y: 394 },
  { x: 98, y: 480 },
  { x: 314, y: 480 },
  { x: 499, y: 480 },
  { x: 694, y: 480 },
  { x: 858, y: 480 },
  // Control joint intersections
  { x: 204, y: 114 },
  { x: 204, y: 211 },
  { x: 204, y: 394 },
  { x: 204, y: 480 },
  { x: 408, y: 114 },
  { x: 408, y: 211 },
  { x: 408, y: 394 },
  { x: 408, y: 480 },
];

export interface ScheduleRowData {
  mark: string;
  scope: string;
  spec: string;
  areaLabel: string;
  perimLabel: string;
  csi: string;
  markBg: string;
  accent: string;
  areaSf: number;
  perimLf: number;
}

export const SCHEDULE_ROWS: ScheduleRowData[] = [
  {
    mark: 'EPX-1',
    scope: 'Epoxy Coating',
    spec: '3-Coat Broadcast - 1/8" High-Build',
    areaLabel: '24,800 SF',
    perimLabel: '1,840 LF',
    csi: '09 67 23',
    markBg: '#CFE3F4',
    accent: '#1F86CD',
    areaSf: 24800,
    perimLf: 1840,
  },
  {
    mark: 'UC-1',
    scope: 'Urethane Cement',
    spec: '1/4" Thermal-Shock - 6" Cant Cove',
    areaLabel: '11,400 SF',
    perimLabel: '1,120 LF',
    csi: '09 67 13',
    markBg: '#F1C5B4',
    accent: '#D9643A',
    areaSf: 11400,
    perimLf: 1120,
  },
  {
    mark: 'PC-1',
    scope: 'Polished Concrete',
    spec: '800-Grit Salt & Pepper - Densified',
    areaLabel: '6,200 SF',
    perimLabel: '640 LF',
    csi: '09 61 19',
    markBg: '#F5E0AC',
    accent: '#C9961A',
    areaSf: 6200,
    perimLf: 640,
  },
  {
    mark: 'SC-1',
    scope: 'Sealed Concrete',
    spec: 'Clear Silicate Densifier & Sealer',
    areaLabel: '5,600 SF',
    perimLabel: '520 LF',
    csi: '09 61 00',
    markBg: '#BDE6E2',
    accent: '#139A9B',
    areaSf: 5600,
    perimLf: 520,
  },
  {
    mark: 'CB-1',
    scope: 'Integral Cove Base',
    spec: '6" Epoxy / Urethane Cant Cove',
    areaLabel: '-',
    perimLabel: '1,180 LF',
    csi: '09 67 23.11',
    markBg: '#DDD2F2',
    accent: '#7C54C4',
    areaSf: 0,
    perimLf: 1180,
  },
  {
    mark: 'JF-1',
    scope: 'Polyurea Joint Fill',
    spec: 'Saw-Cut Control & Construction Joints',
    areaLabel: '-',
    perimLabel: '1,940 LF',
    csi: '07 92 16',
    markBg: '#CCEBD5',
    accent: '#2E8B57',
    areaSf: 0,
    perimLf: 1940,
  },
];

function formatFeetInches(feet: number): string {
  const wholeFeet = Math.floor(feet);
  const inches = Math.round((feet - wholeFeet) * 12);
  if (inches === 12) return `${wholeFeet + 1}'-0"`;
  return `${wholeFeet}'-${inches}"`;
}

function distanceFeet(a: Point2D, b: Point2D): number {
  const dxFt = (b.x - a.x) / PLAN_BOUNDS.pxPerFtX;
  const dyFt = (b.y - a.y) / PLAN_BOUNDS.pxPerFtY;
  return Math.hypot(dxFt, dyFt);
}

function snapPoint(raw: Point2D, snapping: boolean): { point: Point2D; snapped: boolean } {
  if (!snapping) return { point: raw, snapped: false };
  let best = raw;
  let minDist = 14;
  let snapped = false;
  for (const sp of SNAP_POINTS) {
    const d = Math.hypot(sp.x - raw.x, sp.y - raw.y);
    if (d < minDist) {
      minDist = d;
      best = sp;
      snapped = true;
    }
  }
  if (!snapped) {
    // Snap to 10px CAD sub-grid inside building bounds
    const gx = Math.round((raw.x - PLAN_BOUNDS.x1) / 10) * 10 + PLAN_BOUNDS.x1;
    const gy = Math.round((raw.y - PLAN_BOUNDS.y1) / 10) * 10 + PLAN_BOUNDS.y1;
    if (Math.hypot(gx - raw.x, gy - raw.y) < 6) {
      return { point: { x: gx, y: gy }, snapped: true };
    }
  }
  return { point: best, snapped };
}

function ForkliftIcon({
  x,
  y,
  rotation = 0,
}: {
  x: number;
  y: number;
  rotation?: number;
}) {
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotation})`}
      fill="none"
      stroke="#748495"
      strokeWidth="0.9"
      pointerEvents="none"
    >
      {/* Forks */}
      <line x1="-6" y1="-22" x2="-6" y2="-9" strokeWidth="1.2" />
      <line x1="6" y1="-22" x2="6" y2="-9" strokeWidth="1.2" />
      {/* Mast */}
      <rect x="-9" y="-9" width="18" height="3.5" fill="#DCE8F3" />
      {/* Body */}
      <rect x="-10" y="-5.5" width="20" height="20" rx="2.5" fill="#DCE8F3" />
      {/* Overhead cage */}
      <rect x="-7" y="-2.5" width="14" height="12" rx="1" />
      <line x1="-7" y1="-2.5" x2="7" y2="9.5" strokeOpacity="0.45" />
      <line x1="7" y1="-2.5" x2="-7" y2="9.5" strokeOpacity="0.45" />
      {/* Seat / steering */}
      <circle cx="0" cy="2" r="2.2" />
      {/* Counterweight rear */}
      <path d="M -9 14.5 Q 0 18.5 9 14.5" />
    </g>
  );
}

function PalletRackArray({ x, y, cols = 7 }: { x: number; y: number; cols?: number }) {
  const cellW = 14.5;
  const cellH = 11.5;
  const cells = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x + c * (cellW + 2)}
          y={y + r * (cellH + 3)}
          width={cellW}
          height={cellH}
          fill="#C2D8EC"
          fillOpacity="0.55"
          stroke="#7C8FA3"
          strokeWidth="0.7"
        />
      );
    }
  }
  return <g pointerEvents="none">{cells}</g>;
}

export function ArchitecturalSheetSvg({
  svgRef,
  activeCode,
  lockedCode,
  onHover,
  onToggle,
  onClearSelection,
  layers,
  activeTool,
  snapping,
  measurements,
  areaMeasurements,
  draftStart,
  cursorPoint,
  onCanvasClick,
  onCanvasMove,
}: ArchitecturalSheetSvgProps) {
  const isMeasuring = activeTool === 'measure' || activeTool === 'area';

  const getSvgPoint = (event: MouseEvent<SVGSVGElement>): Point2D | null => {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((event.clientX - rect.left) / rect.width) * 1360;
    const y = ((event.clientY - rect.top) / rect.height) * 600;
    return { x, y };
  };

  const handleSvgMouseMove = (event: MouseEvent<SVGSVGElement>) => {
    if (!isMeasuring) return;
    const pt = getSvgPoint(event);
    if (!pt) return;
    const insidePlan =
      pt.x >= PLAN_BOUNDS.x1 - 14 &&
      pt.x <= PLAN_BOUNDS.x2 + 14 &&
      pt.y >= PLAN_BOUNDS.y1 - 14 &&
      pt.y <= PLAN_BOUNDS.y2 + 14;
    if (!insidePlan) {
      onCanvasMove(null);
      return;
    }
    const { point } = snapPoint(pt, snapping);
    onCanvasMove(point);
  };

  const handleSvgClick = (event: MouseEvent<SVGSVGElement>) => {
    if (!isMeasuring) return;
    const pt = getSvgPoint(event);
    if (!pt) return;
    const insidePlan =
      pt.x >= PLAN_BOUNDS.x1 - 14 &&
      pt.x <= PLAN_BOUNDS.x2 + 14 &&
      pt.y >= PLAN_BOUNDS.y1 - 14 &&
      pt.y <= PLAN_BOUNDS.y2 + 14;
    if (!insidePlan) return;
    const { point } = snapPoint(pt, snapping);
    onCanvasClick(point);
  };

  const snapHighlight = useMemo(() => {
    if (!isMeasuring || !cursorPoint || !snapping) return null;
    return snapPoint(cursorPoint, true);
  }, [isMeasuring, cursorPoint, snapping]);

  const zoneOpacity = (code: string) => {
    if (!layers.fills) return 0;
    return activeCode === code ? 1 : 0.28;
  };

  const zoneHandlers = (code: string) => ({
    role: 'button' as const,
    tabIndex: 0,
    onMouseEnter: () => {
      if (!isMeasuring) onHover(code);
    },
    onMouseLeave: () => {
      if (!isMeasuring) onHover(null);
    },
    onClick: (event: MouseEvent<SVGElement>) => {
      if (isMeasuring) return;
      event.stopPropagation();
      onToggle(code);
    },
    onKeyDown: (event: KeyboardEvent<SVGElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onToggle(code);
      }
    },
  });

  const detailActiveBorder = (code: string) =>
    activeCode === code ? '#0071B6' : '#CBD5E1';
  const detailActiveBg = (code: string) =>
    activeCode === code ? '#F4FAFE' : '#FFFFFF';

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1360 600"
      className={`block h-auto w-full select-none ${isMeasuring ? 'cursor-crosshair' : ''}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="CA-101 Floor Coatings Plan: Valley Cold Storage & Logistics Refrigerated Expansion"
      onMouseMove={handleSvgMouseMove}
      onMouseLeave={() => onCanvasMove(null)}
      onClick={handleSvgClick}
    >
      <defs>
        {/* Fine architectural hatch for EPX-1 (light blue diagonal) */}
        <pattern id="caEpxHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#CFE2F2" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#B7D2E9" strokeWidth="1" />
        </pattern>

        {/* Terracotta salmon diamond cross-hatch for UC-1 */}
        <pattern id="caUcHatch" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#EEA790" />
          <path d="M 0 0 L 10 10 M 10 0 L 0 10" stroke="#D57D63" strokeWidth="0.7" strokeOpacity="0.8" />
        </pattern>

        {/* Subtle mint-teal architectural grid for SC-1 */}
        <pattern id="caScHatch" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#B1DFDB" />
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#99CFCB" strokeWidth="0.55" />
        </pattern>

        {/* Warm sand / polished concrete stipple for PC-1 */}
        <pattern id="caPcHatch" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#F4DCA8" />
          <circle cx="3" cy="4" r="0.55" fill="#D5B87A" />
          <circle cx="10" cy="9" r="0.6" fill="#D5B87A" />
          <circle cx="7" cy="12" r="0.45" fill="#D5B87A" />
        </pattern>

        {/* Detail A concrete/wall diagonal section hatch */}
        <pattern id="detailWallHatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#EFEFEF" />
          <line x1="0" y1="0" x2="0" y2="5" stroke="#9CA3AF" strokeWidth="0.9" />
        </pattern>

        {/* Detail B concrete aggregate dots */}
        <pattern id="detailConcrete" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#D7DBE0" />
          <circle cx="2.5" cy="3" r="0.6" fill="#8D96A0" />
          <circle cx="8" cy="2" r="0.5" fill="#707984" />
          <circle cx="5.5" cy="8" r="0.7" fill="#8D96A0" />
          <circle cx="10" cy="10" r="0.55" fill="#64748B" />
          <polygon points="3,10 4.5,9.5 4,11" fill="#94A3B8" />
        </pattern>

        {/* Trench drain grate hatch */}
        <pattern id="drainGrate" width="4" height="6" patternUnits="userSpaceOnUse">
          <rect width="4" height="6" fill="#B5745F" />
          <line x1="2" y1="0" x2="2" y2="6" stroke="#5E352A" strokeWidth="0.9" />
        </pattern>

        {/* Arrowhead markers */}
        <marker id="dimArrowStart" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 8 1.5 L 0 4 L 8 6.5 Z" fill="#334155" />
        </marker>
        <marker id="dimArrowEnd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1.5 L 8 4 L 0 6.5 Z" fill="#334155" />
        </marker>
        <marker id="leaderArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1.5 L 8 4 L 0 6.5 Z" fill="#334155" />
        </marker>
        <marker id="purpleArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1.5 L 8 4 L 0 6.5 Z" fill="#7C54C4" />
        </marker>
        <marker id="greenArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1.5 L 8 4 L 0 6.5 Z" fill="#2E8B57" />
        </marker>
        <marker id="measureArrowStart" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 8 1.5 L 0 4 L 8 6.5 Z" fill="#0071B6" />
        </marker>
        <marker id="measureArrowEnd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1.5 L 8 4 L 0 6.5 Z" fill="#0071B6" />
        </marker>
      </defs>

      {/* Sheet Paper Background */}
      <rect
        x="0"
        y="0"
        width="1360"
        height="600"
        fill="#FFFFFF"
        onClick={() => {
          if (!isMeasuring && lockedCode) onClearSelection();
        }}
      />

      {/* Outer Architectural Grid Indices (A-E Top, 1-4 Left) */}
      <g fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif" fontSize="9.5" fontWeight="600" fill="#374151" textAnchor="middle">
        {[
          { label: 'A', x: 122 },
          { label: 'B', x: 306 },
          { label: 'C', x: 492 },
          { label: 'D', x: 676 },
          { label: 'E', x: 862 },
        ].map((item) => (
          <text key={item.label} x={item.x} y="14.5">{item.label}</text>
        ))}
        {[214, 399, 584, 769, 954].map((tx) => (
          <line key={tx} x1={tx} y1="6" x2={tx} y2="20" stroke="#CBD5E1" strokeWidth="0.9" />
        ))}

        {[
          { label: '1', y: 92 },
          { label: '2', y: 242 },
          { label: '3', y: 386 },
          { label: '4', y: 530 },
        ].map((item) => (
          <text key={item.label} x="14" y={item.y}>{item.label}</text>
        ))}
        {[164, 314, 460].map((ty) => (
          <line key={ty} x1="10" y1={ty} x2="26" y2={ty} stroke="#CBD5E1" strokeWidth="0.9" />
        ))}
      </g>

      {/* Main Crisp Black Sheet Border */}
      <rect x="26" y="20" width="1320" height="568" fill="none" stroke="#111827" strokeWidth="1.5" />

      {/* ===================================================================== */}
      {/* LEFT SECTION: ARCHITECTURAL FLOOR PLAN                                */}
      {/* ===================================================================== */}

      {/* Dimension Lines & Column Grid Markers */}
      {layers.dimensions && (
        <g fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif" fill="#1F2937">
          {/* Top Overall Dimension: 148'-0" */}
          <line x1="98" y1="45" x2="98" y2="108" stroke="#94A3B8" strokeWidth="0.65" />
          <line x1="858" y1="45" x2="858" y2="108" stroke="#94A3B8" strokeWidth="0.65" />
          <line
            x1="100"
            y1="52"
            x2="856"
            y2="52"
            stroke="#334155"
            strokeWidth="0.85"
            markerStart="url(#dimArrowStart)"
            markerEnd="url(#dimArrowEnd)"
          />
          <text x="478" y="48.5" textAnchor="middle" fontSize="9.2" fontWeight="600">148&apos;-0&quot;</text>

          {/* Top Bay Dimensions: 42'-0", 36'-0", 38'-0", 32'-0" */}
          {[314, 499, 694].map((bx) => (
            <line key={bx} x1={bx} y1="62" x2={bx} y2="108" stroke="#94A3B8" strokeWidth="0.65" />
          ))}
          {[
            { x1: 100, x2: 312, label: "42'-0\"" },
            { x1: 316, x2: 497, label: "36'-0\"" },
            { x1: 501, x2: 692, label: "38'-0\"" },
            { x1: 696, x2: 856, label: "32'-0\"" },
          ].map((bay) => (
            <g key={bay.label}>
              <line
                x1={bay.x1}
                y1="68"
                x2={bay.x2}
                y2="68"
                stroke="#334155"
                strokeWidth="0.8"
                markerStart="url(#dimArrowStart)"
                markerEnd="url(#dimArrowEnd)"
              />
              <text x={(bay.x1 + bay.x2) / 2} y="64.5" textAnchor="middle" fontSize="8.5" fontWeight="500">
                {bay.label}
              </text>
            </g>
          ))}

          {/* Left Overall Dimension: 68'-0" */}
          <line x1="42" y1="114" x2="92" y2="114" stroke="#94A3B8" strokeWidth="0.65" />
          <line x1="42" y1="480" x2="92" y2="480" stroke="#94A3B8" strokeWidth="0.65" />
          <line
            x1="48"
            y1="116"
            x2="48"
            y2="478"
            stroke="#334155"
            strokeWidth="0.85"
            markerStart="url(#dimArrowStart)"
            markerEnd="url(#dimArrowEnd)"
          />
          <rect x="37" y="278" width="18" height="38" fill="#FFFFFF" />
          <text x="45.5" y="297" textAnchor="middle" fontSize="9.2" fontWeight="600" transform="rotate(-90 45.5 297)">
            68&apos;-0&quot;
          </text>

          {/* Left Bay Dimensions: 18'-0", 16'-0", 18'-0", 12'-0" */}
          {[211, 298, 394].map((by) => (
            <line key={by} x1="60" y1={by} x2="92" y2={by} stroke="#94A3B8" strokeWidth="0.65" />
          ))}
          {[
            { y1: 116, y2: 209, label: "18'-0\"" },
            { y1: 213, y2: 296, label: "16'-0\"" },
            { y1: 300, y2: 392, label: "18'-0\"" },
            { y1: 396, y2: 478, label: "12'-0\"" },
          ].map((bay, idx) => (
            <g key={`${bay.label}-${idx}`}>
              <line
                x1="65"
                y1={bay.y1}
                x2="65"
                y2={bay.y2}
                stroke="#334155"
                strokeWidth="0.8"
                markerStart="url(#dimArrowStart)"
                markerEnd="url(#dimArrowEnd)"
              />
              <text
                x="61.5"
                y={(bay.y1 + bay.y2) / 2}
                textAnchor="middle"
                fontSize="8.3"
                fontWeight="500"
                transform={`rotate(-90 61.5 ${(bay.y1 + bay.y2) / 2})`}
              >
                {bay.label}
              </text>
            </g>
          ))}

          {/* Column Grid Tags */}
          <g fontSize="8.5" fontWeight="700" fill="#334155">
            <text x="86" y="126" textAnchor="end">C1</text>
            <text x="86" y="214" textAnchor="end">C2</text>
            <text x="86" y="301" textAnchor="end">C3</text>
            <text x="86" y="397" textAnchor="end">C4</text>
            <text x="86" y="476" textAnchor="end">C1</text>
            <text x="322" y="108" textAnchor="start">C2</text>
            <text x="506" y="108" textAnchor="start">C3</text>
            <text x="701" y="108" textAnchor="start">C4</text>
            <text x="868" y="214" textAnchor="start">C10</text>
            <text x="868" y="301" textAnchor="start">C15</text>
            <text x="868" y="388" textAnchor="start">C16</text>
          </g>
        </g>
      )}

      {/* ---------------- 4 COATING ZONE FILLS (INTERACTIVE) ---------------- */}
      <g>
        {/* EPX-1: Packaging + Bay */}
        <rect
          {...zoneHandlers('EPX-1')}
          aria-label="EPX-1 Epoxy Coating, 24,800 SF"
          x="102"
          y="118"
          width="394"
          height="358"
          fill="url(#caEpxHatch)"
          fillOpacity={zoneOpacity('EPX-1')}
          stroke={activeCode === 'EPX-1' ? '#0071B6' : 'none'}
          strokeWidth={activeCode === 'EPX-1' ? 2.5 : 0}
          className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer transition-opacity duration-150'}
        />

        {/* UC-1: Washdown + Cold */}
        <rect
          {...zoneHandlers('UC-1')}
          aria-label="UC-1 Urethane Cement, 11,400 SF"
          x="502"
          y="118"
          width="189"
          height="358"
          fill="url(#caUcHatch)"
          fillOpacity={zoneOpacity('UC-1')}
          stroke={activeCode === 'UC-1' ? '#D9643A' : 'none'}
          strokeWidth={activeCode === 'UC-1' ? 2.5 : 0}
          className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer transition-opacity duration-150'}
        />

        {/* SC-1: Dry Storage */}
        <rect
          {...zoneHandlers('SC-1')}
          aria-label="SC-1 Sealed Concrete, 5,600 SF"
          x="697"
          y="118"
          width="157"
          height="177"
          fill="url(#caScHatch)"
          fillOpacity={zoneOpacity('SC-1')}
          stroke={activeCode === 'SC-1' ? '#139A9B' : 'none'}
          strokeWidth={activeCode === 'SC-1' ? 2.5 : 0}
          className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer transition-opacity duration-150'}
        />

        {/* PC-1: Showroom + Lobby */}
        <rect
          {...zoneHandlers('PC-1')}
          aria-label="PC-1 Polished Concrete, 6,200 SF"
          x="697"
          y="301"
          width="157"
          height="175"
          fill="url(#caPcHatch)"
          fillOpacity={zoneOpacity('PC-1')}
          stroke={activeCode === 'PC-1' ? '#C9961A' : 'none'}
          strokeWidth={activeCode === 'PC-1' ? 2.5 : 0}
          className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer transition-opacity duration-150'}
        />
      </g>

      {/* ---------------- INTERIOR EQUIPMENT, RACKS, DRAINS & FURNITURE ---------------- */}
      {layers.equipment && (
        <g pointerEvents="none">
          {/* EPX-1 Interior Details */}
          {/* Top-left staging / bay stub partition */}
          <line x1="103" y1="168" x2="152" y2="168" stroke="#64748B" strokeWidth="2.4" />
          <line x1="152" y1="118" x2="152" y2="148" stroke="#64748B" strokeWidth="2.4" />
          {/* Door swing on stub wall */}
          <path d="M 152 148 A 18 18 0 0 1 134 166" fill="none" stroke="#64748B" strokeWidth="0.9" />
          <line x1="152" y1="148" x2="134" y2="148" stroke="#64748B" strokeWidth="0.9" />

          {/* Top dashed dock staging bays */}
          <rect x="174" y="122" width="44" height="32" fill="none" stroke="#7A8FA3" strokeWidth="0.85" strokeDasharray="3.5 2.5" />
          <rect x="230" y="122" width="44" height="32" fill="none" stroke="#7A8FA3" strokeWidth="0.85" strokeDasharray="3.5 2.5" />

          {/* 4 Forklifts inside EPX-1 */}
          <ForkliftIcon x={228} y={176} rotation={0} />
          <ForkliftIcon x={278} y={176} rotation={0} />
          <ForkliftIcon x={138} y={356} rotation={90} />
          <ForkliftIcon x={174} y={422} rotation={0} />

          {/* 3 Pallet Rack Double-Rows (right half of EPX-1) */}
          <PalletRackArray x={364} y={182} cols={7} />
          <PalletRackArray x={364} y={248} cols={7} />
          <PalletRackArray x={364} y={316} cols={7} />

          {/* 3 Bottom Dock Leveler Pits */}
          <rect x="160" y="440" width="38" height="34" fill="none" stroke="#7A8FA3" strokeWidth="0.9" strokeDasharray="3.5 2.5" />
          <rect x="210" y="440" width="38" height="34" fill="none" stroke="#7A8FA3" strokeWidth="0.9" strokeDasharray="3.5 2.5" />
          <rect x="260" y="440" width="38" height="34" fill="none" stroke="#7A8FA3" strokeWidth="0.9" strokeDasharray="3.5 2.5" />

          {/* UC-1 Interior Details: 4 Trench Drains + 2 Sump Pits */}
          {[160, 250, 342, 434].map((dy) => (
            <g key={dy}>
              <rect x="550" y={dy} width="88" height="7" fill="url(#drainGrate)" stroke="#6B3D30" strokeWidth="0.9" />
            </g>
          ))}
          {/* 2 Sump Pits */}
          <g fill="#D5866E" stroke="#5E352A" strokeWidth="0.9">
            <rect x="582" y="182" width="11" height="11" />
            <line x1="582" y1="182" x2="593" y2="193" strokeWidth="0.6" />
            <line x1="593" y1="182" x2="582" y2="193" strokeWidth="0.6" />
            <rect x="598" y="182" width="11" height="11" />
            <line x1="598" y1="182" x2="609" y2="193" strokeWidth="0.6" />
            <line x1="609" y1="182" x2="598" y2="193" strokeWidth="0.6" />
          </g>

          {/* SC-1 Interior Details: Dry Storage Shelving Racks */}
          <g fill="#9FD4D0" fillOpacity="0.45" stroke="#6FA6A2" strokeWidth="0.75">
            {[132, 152, 174, 240, 260].map((ry) => (
              <g key={ry}>
                <rect x="708" y={ry} width="134" height="13" />
                {[730, 752, 774, 796, 818].map((rx) => (
                  <line key={rx} x1={rx} y1={ry} x2={rx} y2={ry + 13} />
                ))}
              </g>
            ))}
          </g>

          {/* PC-1 Interior Details: Showroom, Reception, Restrooms & Conference Room */}
          <g fill="none" stroke="#85704F" strokeWidth="1.05">
            {/* Reception desk near top of PC-1 */}
            <rect x="742" y="318" width="46" height="11" fill="#EBD095" />
            <rect x="752" y="310" width="8" height="6" rx="1" />
            <rect x="770" y="310" width="8" height="6" rx="1" />

            {/* Top-right enclosed restroom */}
            <polyline points="814,301 814,344 854,344" strokeWidth="1.8" stroke="#6B5A40" />
            <circle cx="842" cy="316" r="4.5" fill="#EFE0BA" />
            <rect x="836" y="328" width="12" height="8" rx="2" fill="#EFE0BA" />
            {/* Door swing into restroom */}
            <path d="M 814 344 A 14 14 0 0 1 800 330" strokeWidth="0.8" />
            <line x1="814" y1="330" x2="800" y2="330" strokeWidth="0.8" />

            {/* Bottom-left enclosed restroom / utility */}
            <polyline points="698,434 744,434 744,476" strokeWidth="1.8" stroke="#6B5A40" />
            <circle cx="712" cy="462" r="4.5" fill="#EFE0BA" />
            <rect x="722" y="458" width="10" height="8" rx="2" fill="#EFE0BA" />
            <path d="M 744 434 A 14 14 0 0 1 758 448" strokeWidth="0.8" />
            <line x1="744" y1="448" x2="758" y2="448" strokeWidth="0.8" />

            {/* Bottom-right conference / meeting room */}
            <polyline points="804,418 854,418" strokeWidth="1.8" stroke="#6B5A40" />
            <polyline points="804,436 804,476" strokeWidth="1.8" stroke="#6B5A40" />
            {/* Door swing */}
            <path d="M 804 418 A 16 16 0 0 0 820 434" strokeWidth="0.8" />
            <line x1="804" y1="418" x2="804" y2="434" strokeWidth="0.8" />
            {/* Conference Table + 6 Chairs */}
            <rect x="820" y="434" width="22" height="30" rx="2" fill="#EBD095" />
            {[438, 449, 460].map((cy) => (
              <g key={cy}>
                <rect x="814" y={cy} width="4" height="6" rx="1" fill="#EBD095" />
                <rect x="844" y={cy} width="4" height="6" rx="1" fill="#EBD095" />
              </g>
            ))}
          </g>
        </g>
      )}

      {/* ---------------- CONTROL JOINTS (JF-1) - GREEN DASHED LINES ---------------- */}
      {layers.joints && (
        <g>
          <g
            fill="none"
            stroke="#2E8B57"
            strokeWidth={activeCode === 'JF-1' ? 3 : 1.75}
            strokeDasharray="6 4"
            opacity={activeCode === 'JF-1' ? 0.98 : 0.35}
            pointerEvents="none"
          >
            <line x1="104" y1="211" x2="495" y2="211" />
            <line x1="104" y1="394" x2="495" y2="394" />
            <line x1="204" y1="120" x2="204" y2="474" />
            <line x1="408" y1="120" x2="408" y2="474" />
          </g>
          {/* Wide invisible hit target for JF-1 */}
          <path
            {...zoneHandlers('JF-1')}
            aria-label="JF-1 Polyurea Joint Fill, 1,940 LF"
            d="M 104 211 H 495 M 104 394 H 495 M 204 120 V 474 M 408 120 V 474"
            fill="none"
            stroke="transparent"
            strokeWidth="12"
            className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer'}
          />
        </g>
      )}

      {/* ---------------- INTEGRAL COVE BASE (CB-1) - PURPLE PERIMETER ---------------- */}
      {layers.coveBase && (
        <g>
          <g
            fill="none"
            stroke="#7C54C4"
            strokeWidth={activeCode === 'CB-1' ? 3.8 : 2.35}
            opacity={activeCode === 'CB-1' ? 0.98 : 0.35}
            pointerEvents="none"
          >
            {/* EPX-1 interior cove perimeter */}
            <rect x="104" y="120" width="390" height="354" />
            {/* UC-1 interior cove perimeter */}
            <rect x="504" y="120" width="185" height="354" />
            {/* SC-1 interior cove perimeter */}
            <rect x="699" y="120" width="153" height="173" />
          </g>
          {/* Wide invisible hit target for CB-1 */}
          <path
            {...zoneHandlers('CB-1')}
            aria-label="CB-1 Integral Cove Base, 1,180 LF"
            d="M 104 120 H 494 V 474 H 104 Z M 504 120 H 689 V 474 H 504 Z M 699 120 H 852 V 293 H 699 Z"
            fill="none"
            stroke="transparent"
            strokeWidth="10"
            className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer'}
          />
        </g>
      )}

      {/* ---------------- STRUCTURAL WALLS, COLUMNS, DOORS & STAIRS ---------------- */}
      <g pointerEvents="none">
        {/* Thick Architectural Exterior & Demising Walls */}
        <g fill="none" stroke="#4B5563" strokeLinecap="square">
          {/* Outer double wall */}
          <rect x="98" y="114" width="760" height="366" strokeWidth="5.2" stroke="#9CA3AF" />
          <rect x="95.5" y="111.5" width="765" height="371" strokeWidth="1" stroke="#334155" />
          <rect x="100.5" y="116.5" width="755" height="361" strokeWidth="0.9" stroke="#334155" />

          {/* Demising wall EPX-1 / UC-1 */}
          <line x1="499" y1="114" x2="499" y2="480" strokeWidth="4.4" stroke="#9CA3AF" />
          <line x1="496.8" y1="114" x2="496.8" y2="480" strokeWidth="0.85" stroke="#334155" />
          <line x1="501.2" y1="114" x2="501.2" y2="480" strokeWidth="0.85" stroke="#334155" />

          {/* Demising wall UC-1 / SC-1 + PC-1 */}
          <line x1="694" y1="114" x2="694" y2="480" strokeWidth="4.4" stroke="#9CA3AF" />
          <line x1="691.8" y1="114" x2="691.8" y2="480" strokeWidth="0.85" stroke="#334155" />
          <line x1="696.2" y1="114" x2="696.2" y2="480" strokeWidth="0.85" stroke="#334155" />

          {/* Demising wall SC-1 / PC-1 */}
          <line x1="694" y1="298" x2="858" y2="298" strokeWidth="4" stroke="#9CA3AF" />
          <line x1="694" y1="296" x2="858" y2="296" strokeWidth="0.85" stroke="#334155" />
          <line x1="694" y1="300" x2="858" y2="300" strokeWidth="0.85" stroke="#334155" />
        </g>

        {/* Door Openings & Swing Arcs */}
        <g fill="none" stroke="#334155" strokeWidth="0.9">
          {/* Top-left exterior door */}
          <rect x="136" y="111" width="18" height="6" fill="#FFFFFF" stroke="none" />
          <path d="M 136 114 A 18 18 0 0 1 154 96" />
          <line x1="154" y1="114" x2="154" y2="96" />

          {/* Top-mid exterior door */}
          <rect x="448" y="111" width="18" height="6" fill="#FFFFFF" stroke="none" />
          <path d="M 448 114 A 18 18 0 0 1 466 96" />
          <line x1="466" y1="114" x2="466" y2="96" />

          {/* 3 Double-Swing Doors between EPX-1 and UC-1 */}
          {[162, 280, 420].map((dy) => (
            <g key={dy}>
              <rect x="495" y={dy - 14} width="8" height="28" fill="#CFE2F2" stroke="none" />
              <path d={`M 498 ${dy - 14} A 14 14 0 0 0 484 ${dy}`} />
              <line x1="498" y1={dy - 14} x2="484" y2={dy - 14} />
              <path d={`M 498 ${dy + 14} A 14 14 0 0 1 484 ${dy}`} />
              <line x1="498" y1={dy + 14} x2="484" y2={dy + 14} />
            </g>
          ))}

          {/* Door between SC-1 and PC-1 */}
          <rect x="712" y="295" width="18" height="6" fill="#B1DFDB" stroke="none" />
          <path d="M 730 298 A 18 18 0 0 0 712 280" />
          <line x1="712" y1="298" x2="712" y2="280" />

          {/* Door between UC-1 and PC-1 */}
          <rect x="691" y="362" width="6" height="18" fill="#F4DCA8" stroke="none" />
          <path d="M 694 362 A 18 18 0 0 1 712 380" />
          <line x1="694" y1="380" x2="712" y2="380" />

          {/* Bottom-right EPX-1 double exit door */}
          <rect x="374" y="477" width="24" height="6" fill="#FFFFFF" stroke="none" />
          <path d="M 374 480 A 12 12 0 0 0 386 492" />
          <line x1="374" y1="480" x2="374" y2="492" />
          <path d="M 398 480 A 12 12 0 0 1 386 492" />
          <line x1="398" y1="480" x2="398" y2="492" />

          {/* Bottom-left Exterior Stairs */}
          <rect x="108" y="482" width="38" height="20" fill="#F8FAFC" stroke="#334155" strokeWidth="0.9" />
          <line x1="117" y1="482" x2="117" y2="502" />
          <line x1="126" y1="482" x2="126" y2="502" />
          <line x1="135" y1="482" x2="135" y2="502" />
        </g>

        {/* Structural Column Grid Line C2 inside EPX-1 */}
        <line x1="314" y1="118" x2="314" y2="476" stroke="#94A3B8" strokeWidth="0.6" strokeDasharray="4 4" opacity="0.65" />

        {/* Structural Column Piers */}
        <g fill="#94A3B8" stroke="#334155" strokeWidth="0.9">
          {/* Left exterior columns */}
          {[114, 211, 298, 394, 480].map((cy) => (
            <rect key={`lc-${cy}`} x="93" y={cy - 5} width="10" height="10" />
          ))}
          {/* Top & bottom bay columns */}
          {[314, 499, 694, 858].map((cx) => (
            <g key={`tb-${cx}`}>
              <rect x={cx - 5} y="109" width="10" height="10" />
              <rect x={cx - 5} y="475" width="10" height="10" />
            </g>
          ))}
          {/* Right wall intermediate columns */}
          <rect x="853" y="206" width="10" height="10" />
          <rect x="853" y="293" width="10" height="10" />
          <rect x="853" y="382" width="10" height="10" />
          {/* Interior EPX-1 steel columns */}
          <rect x="309" y="206" width="10" height="10" fill="#64748B" />
          <rect x="309" y="389" width="10" height="10" fill="#64748B" />
        </g>
      </g>

      {/* ---------------- ROOM LABELS & LEADER CALLOUTS ---------------- */}
      {layers.callouts && (
        <g fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif">
          {/* EPX-1 Room Tag */}
          <g pointerEvents="none" textAnchor="middle">
            <rect x="234" y="274" width="136" height="32" rx="3" fill="#CFE2F2" fillOpacity="0.88" />
            <text x="302" y="288" fontSize="11.5" fontWeight="700" fill="#111827">EPX-1 • 24,800 SF</text>
            <text x="302" y="300" fontSize="8.3" fontWeight="500" fill="#374151">(101 PACKAGING + BAY)</text>
          </g>

          {/* UC-1 Room Tag */}
          <g pointerEvents="none" textAnchor="middle">
            <rect x="530" y="274" width="132" height="32" rx="3" fill="#EEA790" fillOpacity="0.9" />
            <text x="596" y="288" fontSize="11.5" fontWeight="700" fill="#111827">UC-1 • 11,400 SF</text>
            <text x="596" y="300" fontSize="8.3" fontWeight="500" fill="#374151">(104 WASHDOWN + COLD)</text>
          </g>

          {/* SC-1 Room Tag */}
          <g pointerEvents="none" textAnchor="middle">
            <rect x="716" y="198" width="122" height="30" rx="3" fill="#B1DFDB" fillOpacity="0.92" />
            <text x="777" y="211" fontSize="11" fontWeight="700" fill="#111827">SC-1 • 5,600 SF</text>
            <text x="777" y="223" fontSize="8.1" fontWeight="500" fill="#374151">(106 DRY STORAGE)</text>
          </g>

          {/* PC-1 Room Tag */}
          <g pointerEvents="none" textAnchor="middle">
            <rect x="712" y="374" width="132" height="30" rx="3" fill="#F4DCA8" fillOpacity="0.92" />
            <text x="778" y="387" fontSize="11" fontWeight="700" fill="#111827">PC-1 • 6,200 SF</text>
            <text x="778" y="399" fontSize="8.1" fontWeight="500" fill="#374151">(107 SHOWROOM + LOBBY)</text>
          </g>

          {/* Sump Pits & Trench Drain Leader Callouts inside UC-1 */}
          <g pointerEvents="none" fontSize="8" fontWeight="600" fill="#3F241D">
            <text x="630" y="195">Sump Pits</text>
            <polyline points="627,192 618,192 611,188" fill="none" stroke="#3F241D" strokeWidth="0.75" markerEnd="url(#leaderArrow)" />
            <text x="616" y="227">Trench Drain</text>
            <polyline points="613,225 604,225 593,247" fill="none" stroke="#3F241D" strokeWidth="0.75" markerEnd="url(#leaderArrow)" />
          </g>

          {/* Exterior Architectural Leaders: DOCK & DOCK LEVELER */}
          <g pointerEvents="none" fontSize="8.3" fontWeight="600" fill="#334155">
            <text x="242" y="96">DOCK</text>
            <polyline points="240,93 233,93 224,113" fill="none" stroke="#334155" strokeWidth="0.8" markerEnd="url(#leaderArrow)" />

            <text x="240" y="505">DOCK LEVELER</text>
            <polyline points="237,502 229,502 224,479" fill="none" stroke="#334155" strokeWidth="0.8" markerEnd="url(#leaderArrow)" />
          </g>

          {/* Top Purple CB-1 Interactive Callout */}
          <g
            {...zoneHandlers('CB-1')}
            aria-label="CB-1 Integral Cove Base, 1,180 LF"
            className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer'}
          >
            <rect
              x="546"
              y="74"
              width="104"
              height="28"
              rx="4"
              fill={activeCode === 'CB-1' ? '#F3EEFB' : 'transparent'}
              stroke={activeCode === 'CB-1' ? '#7C54C4' : 'none'}
              strokeWidth="1"
            />
            <text x="598" y="86.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6D3FC0">
              CB-1 • 1,180 LF
            </text>
            <text x="598" y="97.5" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4B5563">
              (105 6&quot; COVE BASE)
            </text>
            <polyline
              points="555,86 544,86 534,117"
              fill="none"
              stroke="#7C54C4"
              strokeWidth="0.95"
              markerEnd="url(#purpleArrow)"
            />
          </g>

          {/* Bottom Green JF-1 Interactive Callout */}
          <g
            {...zoneHandlers('JF-1')}
            aria-label="JF-1 Polyurea Joint Fill, 1,940 LF"
            className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer'}
          >
            <rect
              x="422"
              y="494"
              width="112"
              height="28"
              rx="4"
              fill={activeCode === 'JF-1' ? '#EAF8EE' : 'transparent'}
              stroke={activeCode === 'JF-1' ? '#2E8B57' : 'none'}
              strokeWidth="1"
            />
            <text x="478" y="506.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#237A48">
              JF-1 • 1,940 LF
            </text>
            <text x="478" y="517.5" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4B5563">
              (110 CONTROL JOINTS)
            </text>
            <polyline
              points="431,506 420,506 409,476"
              fill="none"
              stroke="#2E8B57"
              strokeWidth="0.95"
              markerEnd="url(#greenArrow)"
            />
          </g>

          {/* Bottom Purple CB-1 Interactive Callout */}
          <g
            {...zoneHandlers('CB-1')}
            aria-label="CB-1 Integral Cove Base, 1,180 LF"
            className={isMeasuring ? 'cursor-crosshair' : 'cursor-pointer'}
          >
            <rect
              x="546"
              y="494"
              width="104"
              height="28"
              rx="4"
              fill={activeCode === 'CB-1' ? '#F3EEFB' : 'transparent'}
              stroke={activeCode === 'CB-1' ? '#7C54C4' : 'none'}
              strokeWidth="1"
            />
            <text x="598" y="506.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6D3FC0">
              CB-1 • 1,180 LF
            </text>
            <text x="598" y="517.5" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4B5563">
              (105 6&quot; COVE BASE)
            </text>
            <polyline
              points="555,506 544,506 534,476"
              fill="none"
              stroke="#7C54C4"
              strokeWidth="0.95"
              markerEnd="url(#purpleArrow)"
            />
          </g>
        </g>
      )}

      {/* ---------------- LIVE CAD MEASURE & AREA OVERLAY LAYER ---------------- */}
      <g pointerEvents="none" fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif">
        {/* Completed Linear Measurements */}
        {measurements.map((m) => {
          const dist = distanceFeet(m.start, m.end);
          const midX = (m.start.x + m.end.x) / 2;
          const midY = (m.start.y + m.end.y) / 2;
          const label = formatFeetInches(dist);
          return (
            <g key={m.id}>
              <line
                x1={m.start.x}
                y1={m.start.y}
                x2={m.end.x}
                y2={m.end.y}
                stroke="#0071B6"
                strokeWidth="1.8"
                markerStart="url(#measureArrowStart)"
                markerEnd="url(#measureArrowEnd)"
              />
              <circle cx={m.start.x} cy={m.start.y} r="3" fill="#FFFFFF" stroke="#0071B6" strokeWidth="1.5" />
              <circle cx={m.end.x} cy={m.end.y} r="3" fill="#FFFFFF" stroke="#0071B6" strokeWidth="1.5" />
              <rect x={midX - 24} y={midY - 10} width="48" height="17" rx="4" fill="#0071B6" />
              <text x={midX} y={midY + 1.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">
                {label}
              </text>
            </g>
          );
        })}

        {/* Completed Area Measurements */}
        {areaMeasurements.map((a) => {
          const rx = Math.min(a.start.x, a.end.x);
          const ry = Math.min(a.start.y, a.end.y);
          const rw = Math.abs(a.end.x - a.start.x);
          const rh = Math.abs(a.end.y - a.start.y);
          const wFt = rw / PLAN_BOUNDS.pxPerFtX;
          const hFt = rh / PLAN_BOUNDS.pxPerFtY;
          const areaSf = Math.round(wFt * hFt);
          const perimLf = Math.round((wFt + hFt) * 2);
          return (
            <g key={a.id}>
              <rect
                x={rx}
                y={ry}
                width={rw}
                height={rh}
                fill="#0071B6"
                fillOpacity="0.16"
                stroke="#0071B6"
                strokeWidth="1.6"
                strokeDasharray="5 3"
              />
              <rect x={rx + rw / 2 - 48} y={ry + rh / 2 - 14} width="96" height="28" rx="4" fill="#07101A" fillOpacity="0.9" />
              <text x={rx + rw / 2} y={ry + rh / 2 - 1.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                {areaSf.toLocaleString()} SF
              </text>
              <text x={rx + rw / 2} y={ry + rh / 2 + 10} textAnchor="middle" fontSize="7.8" fill="#BAE6FD">
                {perimLf.toLocaleString()} LF perim.
              </text>
            </g>
          );
        })}

        {/* Active Draft Measurement */}
        {draftStart && cursorPoint && activeTool === 'measure' && (
          <g>
            <line
              x1={draftStart.x}
              y1={draftStart.y}
              x2={cursorPoint.x}
              y2={cursorPoint.y}
              stroke="#0071B6"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <circle cx={draftStart.x} cy={draftStart.y} r="3.5" fill="#0071B6" />
            <rect
              x={(draftStart.x + cursorPoint.x) / 2 - 26}
              y={(draftStart.y + cursorPoint.y) / 2 - 10}
              width="52"
              height="18"
              rx="4"
              fill="#07101A"
            />
            <text
              x={(draftStart.x + cursorPoint.x) / 2}
              y={(draftStart.y + cursorPoint.y) / 2 + 2}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#FFFFFF"
            >
              {formatFeetInches(distanceFeet(draftStart, cursorPoint))}
            </text>
          </g>
        )}

        {draftStart && cursorPoint && activeTool === 'area' && (
          <g>
            <rect
              x={Math.min(draftStart.x, cursorPoint.x)}
              y={Math.min(draftStart.y, cursorPoint.y)}
              width={Math.abs(cursorPoint.x - draftStart.x)}
              height={Math.abs(cursorPoint.y - draftStart.y)}
              fill="#0071B6"
              fillOpacity="0.18"
              stroke="#0071B6"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
            {(() => {
              const wFt = Math.abs(cursorPoint.x - draftStart.x) / PLAN_BOUNDS.pxPerFtX;
              const hFt = Math.abs(cursorPoint.y - draftStart.y) / PLAN_BOUNDS.pxPerFtY;
              const cx = (draftStart.x + cursorPoint.x) / 2;
              const cy = (draftStart.y + cursorPoint.y) / 2;
              return (
                <>
                  <rect x={cx - 42} y={cy - 10} width="84" height="20" rx="4" fill="#07101A" />
                  <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">
                    {Math.round(wFt * hFt).toLocaleString()} SF
                  </text>
                </>
              );
            })()}
          </g>
        )}

        {/* Magnetic Snap Indicator */}
        {isMeasuring && cursorPoint && (
          <g>
            <circle
              cx={cursorPoint.x}
              cy={cursorPoint.y}
              r={snapHighlight?.snapped ? 5.5 : 3}
              fill="none"
              stroke={snapHighlight?.snapped ? '#EA580C' : '#0071B6'}
              strokeWidth="1.5"
            />
            <line x1={cursorPoint.x - 8} y1={cursorPoint.y} x2={cursorPoint.x + 8} y2={cursorPoint.y} stroke="#0071B6" strokeWidth="0.7" />
            <line x1={cursorPoint.x} y1={cursorPoint.y - 8} x2={cursorPoint.x} y2={cursorPoint.y + 8} stroke="#0071B6" strokeWidth="0.7" />
          </g>
        )}
      </g>

      {/* ===================================================================== */}
      {/* TOP-RIGHT: FLOOR COATINGS SCHEDULE & ESTIMATE (INTERACTIVE TABLE)     */}
      {/* ===================================================================== */}
      <g fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif">
        {/* Schedule Outer Frame */}
        <rect x="916" y="30" width="416" height="202" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="0.9" />

        {/* Schedule Banner Header */}
        <rect x="916" y="30" width="416" height="36" fill="#EEF2F6" stroke="#9CA3AF" strokeWidth="0.9" />
        <text x="1124" y="46.5" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827" letterSpacing="0.02em">
          FLOOR COATINGS SCHEDULE &amp; ESTIMATE
        </text>
        <text x="1124" y="59.5" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#374151">
          CSI Division 09 67 00 / 09 61 00
        </text>

        {/* Column Header Row */}
        <rect x="916" y="66" width="416" height="19" fill="#F8FAFC" stroke="#9CA3AF" strokeWidth="0.8" />
        <g fontSize="7.5" fontWeight="700" fill="#1F2937">
          <text x="935" y="78" textAnchor="middle">MARK</text>
          <text x="959" y="78">SCOPE / SYSTEM</text>
          <text x="1043" y="78">SPECIFICATION</text>
          <text x="1209" y="78" textAnchor="middle">AREA (SF)</text>
          <text x="1259" y="78" textAnchor="middle">PERIM. (LF)</text>
          <text x="1308" y="78" textAnchor="middle">CSI CODE</text>
        </g>

        {/* 6 Interactive Scope Rows */}
        {SCHEDULE_ROWS.map((row, idx) => {
          const ry = 85 + idx * 20;
          const isSelected = activeCode === row.mark;
          const isLocked = lockedCode === row.mark;
          return (
            <g
              key={row.mark}
              role="button"
              tabIndex={0}
              aria-pressed={isLocked}
              aria-label={`${row.mark} ${row.scope} ${row.areaLabel} ${row.perimLabel}`}
              onMouseEnter={() => onHover(row.mark)}
              onMouseLeave={() => onHover(null)}
              onClick={(event) => {
                event.stopPropagation();
                onToggle(row.mark);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onToggle(row.mark);
                }
              }}
              className="cursor-pointer"
            >
              {/* Full Row Background */}
              <rect
                x="916"
                y={ry}
                width="416"
                height="20"
                fill={isSelected ? '#EDF6FD' : '#FFFFFF'}
                stroke="#CBD5E1"
                strokeWidth="0.65"
              />
              {/* Color-coded MARK cell */}
              <rect
                x="916.5"
                y={ry + 0.5}
                width="37.5"
                height="19"
                fill={row.markBg}
              />
              {isSelected && (
                <rect
                  x="916.5"
                  y={ry + 0.5}
                  width="415"
                  height="19"
                  fill="none"
                  stroke={row.accent}
                  strokeWidth="1.4"
                />
              )}
              <text x="935" y={ry + 13} textAnchor="middle" fontSize="8" fontWeight="700" fill="#111827">
                {row.mark}
              </text>
              <text x="959" y={ry + 13} fontSize="7.6" fontWeight={isSelected ? '700' : '500'} fill="#111827">
                {row.scope}
              </text>
              <text x="1043" y={ry + 13} fontSize="7.2" fill="#374151">
                {row.spec}
              </text>
              <text x="1209" y={ry + 13} textAnchor="middle" fontSize="7.6" fontWeight={isSelected ? '700' : '500'} fill="#111827">
                {row.areaLabel}
              </text>
              <text x="1259" y={ry + 13} textAnchor="middle" fontSize="7.6" fontWeight={isSelected ? '700' : '500'} fill="#111827">
                {row.perimLabel}
              </text>
              <text x="1308" y={ry + 13} textAnchor="middle" fontSize="7.3" fill="#374151">
                {row.csi}
              </text>
            </g>
          );
        })}

        {/* Vertical Table Column Dividers */}
        <g stroke="#CBD5E1" strokeWidth="0.7" pointerEvents="none">
          <line x1="954" y1="66" x2="954" y2="205" />
          <line x1="1038" y1="66" x2="1038" y2="205" />
          <line x1="1184" y1="66" x2="1184" y2="205" />
          <line x1="1234" y1="66" x2="1234" y2="205" />
          <line x1="1284" y1="66" x2="1284" y2="205" />
        </g>

        {/* Footer Totals Bar (click to clear lock) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Total coated area 48,000 SF, Total linear scope 7,240 LF. Click to reset selection."
          onClick={(event) => {
            event.stopPropagation();
            onClearSelection();
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onClearSelection();
            }
          }}
          className="cursor-pointer"
        >
          <rect x="916" y="205" width="416" height="27" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="0.85" />
          <text x="1124" y="221.5" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#111827" letterSpacing="0.01em">
            TOTAL COATED AREA: 48,000 SF   |   TOTAL LINEAR SCOPE: 7,240 LF
          </text>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* MIDDLE-RIGHT: 3 INTERACTIVE DETAIL CARDS (A, B, C)                    */}
      {/* ===================================================================== */}
      <g fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif">
        {/* -------- DETAIL A: TYPICAL 6" CANT COVE DETAIL (CB-1) -------- */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Detail A: Typical 6 inch Cant Cove Detail CB-1"
          onMouseEnter={() => onHover('CB-1')}
          onMouseLeave={() => onHover(null)}
          onClick={(event) => {
            event.stopPropagation();
            onToggle('CB-1');
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onToggle('CB-1');
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="916"
            y="244"
            width="133"
            height="140"
            rx="4"
            fill={detailActiveBg('CB-1')}
            stroke={detailActiveBorder('CB-1')}
            strokeWidth={activeCode === 'CB-1' ? '1.5' : '0.9'}
          />
          <circle cx="928" cy="256" r="7.5" fill="#4B5563" />
          <text x="928" y="259.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">A</text>
          <text x="940" y="255" fontSize="7.4" fontWeight="700" fill="#111827">TYPICAL 6&quot; CANT COVE</text>
          <text x="940" y="264.5" fontSize="7.4" fontWeight="700" fill="#111827">DETAIL (CB-1)</text>

          {/* Architectural Section Illustration */}
          <g pointerEvents="none">
            {/* Wall section */}
            <rect x="942" y="280" width="14" height="66" fill="url(#detailWallHatch)" stroke="#374151" strokeWidth="0.9" />
            {/* Floor slab section */}
            <rect x="942" y="346" width="84" height="14" fill="url(#detailWallHatch)" stroke="#374151" strokeWidth="0.9" />
            {/* Purple Cant Cove Build-up */}
            <path
              d="M 956 300 L 959 300 L 959 327 Q 959 343 975 343 L 1018 343 L 1018 346 L 956 346 Z"
              fill="#B39DDB"
              stroke="#5E35B1"
              strokeWidth="0.9"
            />
            {/* Vertical 6" dimension on left */}
            <line x1="932" y1="300" x2="932" y2="346" stroke="#374151" strokeWidth="0.7" markerStart="url(#dimArrowStart)" markerEnd="url(#dimArrowEnd)" />
            <line x1="929" y1="300" x2="940" y2="300" stroke="#9CA3AF" strokeWidth="0.6" />
            <line x1="929" y1="346" x2="940" y2="346" stroke="#9CA3AF" strokeWidth="0.6" />
            <text x="927" y="325" textAnchor="middle" fontSize="7" fontWeight="600" fill="#374151" transform="rotate(-90 927 325)">6&quot;</text>

            {/* Bottom 6" dimension */}
            <line x1="956" y1="370" x2="980" y2="370" stroke="#374151" strokeWidth="0.7" markerStart="url(#dimArrowStart)" markerEnd="url(#dimArrowEnd)" />
            <line x1="956" y1="361" x2="956" y2="373" stroke="#9CA3AF" strokeWidth="0.6" />
            <line x1="980" y1="361" x2="980" y2="373" stroke="#9CA3AF" strokeWidth="0.6" />
            <text x="968" y="367.5" textAnchor="middle" fontSize="7" fontWeight="600" fill="#374151">6&quot;</text>

            {/* Leader Callouts */}
            <g fontSize="7.5" fill="#1F2937">
              <text x="975" y="290">Wall</text>
              <polyline points="972,288 966,288 958,295" fill="none" stroke="#374151" strokeWidth="0.65" />

              <text x="990" y="311">Floor</text>
              <polyline points="987,309 981,309 967,333" fill="none" stroke="#374151" strokeWidth="0.65" />

              <text x="996" y="326">Cant Cove</text>
              <polyline points="993,324 986,324 974,341" fill="none" stroke="#374151" strokeWidth="0.65" />
            </g>
          </g>
        </g>

        {/* -------- DETAIL B: SAW-CUT JOINT FILL DETAIL (JF-1) -------- */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Detail B: Saw-Cut Joint Fill Detail JF-1"
          onMouseEnter={() => onHover('JF-1')}
          onMouseLeave={() => onHover(null)}
          onClick={(event) => {
            event.stopPropagation();
            onToggle('JF-1');
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onToggle('JF-1');
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="1057"
            y="244"
            width="133"
            height="140"
            rx="4"
            fill={detailActiveBg('JF-1')}
            stroke={detailActiveBorder('JF-1')}
            strokeWidth={activeCode === 'JF-1' ? '1.5' : '0.9'}
          />
          <circle cx="1069" cy="256" r="7.5" fill="#4B5563" />
          <text x="1069" y="259.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">B</text>
          <text x="1081" y="255" fontSize="7.4" fontWeight="700" fill="#111827">SAW-CUT JOINT FILL</text>
          <text x="1081" y="264.5" fontSize="7.4" fontWeight="700" fill="#111827">DETAIL (JF-1)</text>

          <g pointerEvents="none">
            {/* Concrete slab cross-section */}
            <rect x="1080" y="317" width="88" height="54" fill="url(#detailConcrete)" stroke="#64748B" strokeWidth="0.9" />
            {/* Top coating sheen */}
            <line x1="1080" y1="317" x2="1168" y2="317" stroke="#374151" strokeWidth="1.2" />
            {/* Saw-cut groove + Polyurea Fill */}
            <path d="M 1118 317 L 1120 340 L 1128 340 L 1130 317 Z" fill="#64748B" stroke="#1E293B" strokeWidth="0.85" />
            {/* Subtle green top highlight on polyurea fill */}
            <rect x="1119" y="317" width="10" height="3" fill="#4DA870" />
            {/* Control crack below saw cut */}
            <polyline points="1124,340 1122,349 1125,356 1123,365 1124,371" fill="none" stroke="#475569" strokeWidth="0.85" />

            {/* Dimension 1/8" x 1" */}
            <line x1="1118" y1="296" x2="1118" y2="315" stroke="#9CA3AF" strokeWidth="0.65" />
            <line x1="1130" y1="296" x2="1130" y2="315" stroke="#9CA3AF" strokeWidth="0.65" />
            <line x1="1104" y1="301" x2="1117" y2="301" stroke="#374151" strokeWidth="0.7" markerEnd="url(#leaderArrow)" />
            <line x1="1144" y1="301" x2="1131" y2="301" stroke="#374151" strokeWidth="0.7" markerEnd="url(#leaderArrow)" />
            <text x="1102" y="303.5" textAnchor="end" fontSize="7" fontWeight="600" fill="#1F2937">1/8&quot;x1&quot;</text>

            {/* Polyurea Fill label */}
            <text x="1146" y="303.5" fontSize="7" fontWeight="500" fill="#1F2937">Polyurea Fill</text>
          </g>
        </g>

        {/* -------- DETAIL C: 3-COAT EPX-1 BUILD -------- */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Detail C: 3-Coat EPX-1 Build"
          onMouseEnter={() => onHover('EPX-1')}
          onMouseLeave={() => onHover(null)}
          onClick={(event) => {
            event.stopPropagation();
            onToggle('EPX-1');
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              onToggle('EPX-1');
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="1198"
            y="244"
            width="134"
            height="140"
            rx="4"
            fill={detailActiveBg('EPX-1')}
            stroke={detailActiveBorder('EPX-1')}
            strokeWidth={activeCode === 'EPX-1' ? '1.5' : '0.9'}
          />
          <circle cx="1210" cy="256" r="7.5" fill="#4B5563" />
          <text x="1210" y="259.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">C</text>
          <text x="1222" y="258.5" fontSize="7.6" fontWeight="700" fill="#111827">3-COAT EPX-1 BUILD</text>

          {/* 3D Isometric Cutaway Coating Stack */}
          <g pointerEvents="none">
            {/* Concrete Substrate Block */}
            {/* Top face */}
            <polygon points="1206,332 1244,306 1304,334 1266,360" fill="#D4D9DF" stroke="#64748B" strokeWidth="0.7" />
            {/* Left face */}
            <polygon points="1206,332 1266,360 1266,370 1206,342" fill="#B8C0CA" stroke="#64748B" strokeWidth="0.7" />
            {/* Right face */}
            <polygon points="1266,360 1304,334 1304,344 1266,370" fill="#9CA6B2" stroke="#64748B" strokeWidth="0.7" />

            {/* Layer 1: Primer */}
            <polygon points="1206,327 1244,301 1293,324 1255,350" fill="#CBDCE8" stroke="#64748B" strokeWidth="0.65" />
            <polygon points="1206,327 1255,350 1255,354 1206,331" fill="#A2BDCE" stroke="#64748B" strokeWidth="0.6" />

            {/* Layer 2: Body Coat */}
            <polygon points="1206,321 1244,295 1283,313 1245,339" fill="#6AA1CF" stroke="#3B6E99" strokeWidth="0.65" />
            <polygon points="1206,321 1245,339 1245,344 1206,326" fill="#4E85B5" stroke="#3B6E99" strokeWidth="0.6" />

            {/* Layer 3: Broadcast */}
            <polygon points="1206,315 1244,289 1273,303 1235,329" fill="#89B4D8" stroke="#47749B" strokeWidth="0.65" />
            <polygon points="1206,315 1235,329 1235,333 1206,319" fill="#6D98BD" stroke="#47749B" strokeWidth="0.6" />

            {/* Layer 4: Topcoat (glossy top) */}
            <polygon points="1206,310 1244,284 1263,293 1225,319" fill="#A9D2F0" stroke="#3B79A8" strokeWidth="0.7" />
            <polygon points="1206,310 1225,319 1225,322 1206,313" fill="#7AB3DE" stroke="#3B79A8" strokeWidth="0.6" />

            {/* Leader lines to each layer */}
            <g fontSize="7" fontWeight="500" fill="#1F2937">
              <text x="1274" y="286">Topcoat</text>
              <line x1="1272" y1="284" x2="1256" y2="292" stroke="#374151" strokeWidth="0.65" />

              <text x="1278" y="297">Broadcast</text>
              <line x1="1276" y1="295" x2="1266" y2="303" stroke="#374151" strokeWidth="0.65" />

              <text x="1284" y="308">Body Coat</text>
              <line x1="1282" y1="306" x2="1275" y2="314" stroke="#374151" strokeWidth="0.65" />

              <text x="1290" y="319">Primer</text>
              <line x1="1288" y1="317" x2="1283" y2="324" stroke="#374151" strokeWidth="0.65" />
            </g>
          </g>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* BOTTOM-RIGHT: GENERAL NOTES + ARCHITECTURAL TITLE BLOCK               */}
      {/* ===================================================================== */}
      <g fontFamily="Geist, -apple-system, BlinkMacSystemFont, sans-serif">
        {/* General Notes Box (shares left edge of Title Block & bottom sheet border) */}
        <rect x="916" y="518" width="208" height="70" fill="#FFFFFF" stroke="#111827" strokeWidth="1.15" />
        <text x="924" y="531" fontSize="8" fontWeight="700" fill="#111827">GENERAL NOTES:</text>
        <g fontSize="7.1" fontWeight="500" fill="#1F2937">
          <text x="924" y="544">1. VERIFY SLAB MOISTURE PER ASTM F2170.</text>
          <text x="924" y="556">2. SHOT-BLAST CSP 3-4 BEFORE EPX &amp; UC.</text>
          <text x="924" y="568">3. INCLUDE 6&quot; CANT COVE IN WASHDOWN ROOMS.</text>
          <text x="924" y="580">4. POLYUREA JOINT FILL AT SAW-CUT JOINTS.</text>
        </g>

        {/* Architectural Title Block (aligned to bottom-right corner of sheet) */}
        <rect x="1124" y="434" width="222" height="154" fill="#FFFFFF" stroke="#111827" strokeWidth="1.25" />

        {/* Project Name & Location */}
        <text x="1235" y="451" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#111827">
          VALLEY COLD STORAGE &amp; LOGISTICS
        </text>
        <text x="1235" y="463.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#111827">
          REFRIGERATED EXPANSION
        </text>
        <text x="1235" y="476" textAnchor="middle" fontSize="7.4" fontWeight="500" fill="#374151">
          SACRAMENTO, CA
        </text>
        <text x="1235" y="486.5" textAnchor="middle" fontSize="7.4" fontWeight="500" fill="#374151">
          PROJECT CODE: 260001
        </text>

        {/* Sheet Title Band */}
        <line x1="1124" y1="493" x2="1346" y2="493" stroke="#111827" strokeWidth="1" />
        <text x="1131" y="503.5" fontSize="6.8" fontWeight="600" fill="#4B5563">SHEET TITLE:</text>
        <text x="1131" y="518" fontSize="11.5" fontWeight="700" fill="#111827" letterSpacing="0.01em">
          CA FLOOR COATINGS PLAN
        </text>

        {/* Bottom Split: Revisions (left) + Scale/Checked/Sheet No. (right) */}
        <line x1="1124" y1="524" x2="1346" y2="524" stroke="#111827" strokeWidth="1" />
        <line x1="1264" y1="524" x2="1264" y2="588" stroke="#111827" strokeWidth="1" />

        {/* Revisions Table */}
        <text x="1131" y="534" fontSize="6.8" fontWeight="700" fill="#374151">REVISIONS:</text>
        <rect x="1130" y="538" width="128" height="27" fill="none" stroke="#9CA3AF" strokeWidth="0.7" />
        <line x1="1130" y1="551.5" x2="1258" y2="551.5" stroke="#9CA3AF" strokeWidth="0.7" />
        <line x1="1145" y1="538" x2="1145" y2="565" stroke="#9CA3AF" strokeWidth="0.7" />
        <line x1="1172" y1="538" x2="1172" y2="565" stroke="#9CA3AF" strokeWidth="0.7" />
        <g fontSize="6.9" fontWeight="500" fill="#1F2937">
          <text x="1137.5" y="547.5" textAnchor="middle">01</text>
          <text x="1158.5" y="547.5" textAnchor="middle">12/19</text>
          <text x="1176" y="547.5">ISSUED FOR BID</text>

          <text x="1137.5" y="561" textAnchor="middle">02</text>
          <text x="1158.5" y="561" textAnchor="middle">12/26</text>
          <text x="1176" y="561">ADDENDUM 01</text>
        </g>

        {/* Scale & Checked */}
        <text x="1270" y="535" fontSize="6.8" fontWeight="500" fill="#1F2937">SCALE: 1/8&quot; = 1&apos;-0&quot;</text>
        <text x="1270" y="546.5" fontSize="6.8" fontWeight="500" fill="#1F2937">CHECKED: J.R.</text>

        {/* Sheet Number */}
        <line x1="1264" y1="552" x2="1346" y2="552" stroke="#111827" strokeWidth="0.85" />
        <text x="1270" y="562" fontSize="6.8" fontWeight="600" fill="#4B5563">SHEET NO:</text>
        <text x="1305" y="581" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#111827" letterSpacing="-0.02em">
          CA-101
        </text>
      </g>
    </svg>
  );
}
