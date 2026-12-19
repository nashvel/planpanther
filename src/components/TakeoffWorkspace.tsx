import { useState } from 'react';
import { ArrowUpRight, Layers, ScanLine } from 'lucide-react';
import {
  TAKEOFF_ZONES,
  TOTAL_TAKEOFF_LF,
  TOTAL_TAKEOFF_SF,
  type TakeoffZone,
} from '../data/planpantherData';

interface TakeoffWorkspaceProps {
  onOpenBidModal: (defaultMode?: 'project' | 'sourcing') => void;
}

export function TakeoffWorkspace({ onOpenBidModal }: TakeoffWorkspaceProps) {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('trz-01');
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const [scanRunId, setScanRunId] = useState<number>(0);

  const activeZoneId = hoveredZoneId ?? selectedZoneId;
  const activeZone: TakeoffZone =
    TAKEOFF_ZONES.find((z) => z.id === activeZoneId) ?? TAKEOFF_ZONES[0];

  const handleRunScan = () => {
    setScanRunId((prev) => prev + 1);
  };

  return (
    <section
      id="takeoff"
      className="py-14 sm:py-20 lg:py-24 bg-background border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-[680px]">
            <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-primary mb-3">
              INTERACTIVE SAMPLE TAKEOFF · DIVISION 09
            </p>
            <h2 className="font-display text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.15] text-foreground">
              Measured down to the last linear foot.
            </h2>
            <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-relaxed font-normal text-muted-foreground">
              Inspect how PlanPanther organizes a commercial floorplan before you price it.
              Tap or select any finish zone on the drawing or schedule to review net SF,
              perimeter base LF, and specification notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[14px] sm:text-[15px] text-muted-foreground">
            <span>
              Meridian Medical Office · <span className="font-mono text-[13px] sm:text-[14px]">Sheet A-109</span>
            </span>
            <button
              type="button"
              onClick={handleRunScan}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 bg-card border border-border hover:border-primary text-foreground text-[14px] sm:text-[15px] font-medium rounded-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <ScanLine className="w-4 h-4 text-primary" aria-hidden="true" />
              Run measure pass
            </button>
          </div>
        </div>

        {/* Two-Pane Flat White Drafting Workspace */}
        <div className="bg-card border border-border rounded-[8px] shadow-[var(--shadow-card)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT PANE: 2D Architectural Floorplan SVG */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-card">
            {/* Drawing Title Strip */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-subtle">
              <div className="flex items-center gap-2 text-[12px] font-mono text-muted-foreground">
                <Layers className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span className="font-semibold text-foreground">SHEET A-109</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">LEVEL 02 FLOOR FINISH PLAN</span>
              </div>
              <div className="font-mono tabular-nums text-[12px] text-muted-foreground">
                SCALE: 1/8&quot; = 1&apos;-0&quot;
              </div>
            </div>

            {/* Interactive SVG Blueprint Stage */}
            <div className="relative p-4 sm:p-6 bg-surface-stage">
              {/* Optional Cobalt Scan Pass Overlay */}
              {scanRunId > 0 && (
                <div
                  key={scanRunId}
                  className="pointer-events-none absolute inset-x-4 sm:inset-x-6 top-4 sm:top-6 bottom-4 sm:bottom-6 overflow-hidden z-10"
                  aria-hidden="true"
                >
                  <div className="animate-blueprint-scan w-full h-16 border-t-2 border-[#0074C8] bg-gradient-to-b from-[#0074C8]/12 to-transparent" />
                </div>
              )}

              <svg
                viewBox="0 0 760 495"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive commercial architectural floorplan with six clickable Division 09 flooring finish zones"
              >
                <defs>
                  <pattern
                    id="drafting-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="#EDE9E0"
                      strokeWidth="0.7"
                    />
                  </pattern>
                  <pattern
                    id="core-hatch"
                    width="8"
                    height="8"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="#CBD5E1"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Drafting Sheet Background */}
                <rect x="0" y="0" width="760" height="495" fill="#FFFFFF" />
                <rect x="44" y="42" width="672" height="418" fill="url(#drafting-grid)" />

                {/* Architectural Structural Column Grid Bubbles (Top A-F) */}
                {[
                  { label: 'A', x: 64 },
                  { label: 'B', x: 200 },
                  { label: 'C', x: 318 },
                  { label: 'D', x: 452 },
                  { label: 'E', x: 568 },
                  { label: 'F', x: 696 },
                ].map((col) => (
                  <g key={col.label}>
                    <line
                      x1={col.x}
                      y1="30"
                      x2={col.x}
                      y2="462"
                      stroke="#D8D3C8"
                      strokeWidth="0.75"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx={col.x}
                      cy="20"
                      r="10"
                      fill="#FFFFFF"
                      stroke="#A1A1AA"
                      strokeWidth="1"
                    />
                    <text
                      x={col.x}
                      y="24"
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#52525B"
                    >
                      {col.label}
                    </text>
                  </g>
                ))}

                {/* Architectural Structural Grid Bubbles (Left 1-4) */}
                {[
                  { label: '1', y: 62 },
                  { label: '2', y: 200 },
                  { label: '3', y: 254 },
                  { label: '4', y: 442 },
                ].map((row) => (
                  <g key={row.label}>
                    <line
                      x1="34"
                      y1={row.y}
                      x2="718"
                      y2={row.y}
                      stroke="#D8D3C8"
                      strokeWidth="0.75"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="22"
                      cy={row.y}
                      r="10"
                      fill="#FFFFFF"
                      stroke="#A1A1AA"
                      strokeWidth="1"
                    />
                    <text
                      x="22"
                      y={row.y + 3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#52525B"
                    >
                      {row.label}
                    </text>
                  </g>
                ))}

                {/* Bluebeam-Style Clickable Floor Finish Zones */}
                {TAKEOFF_ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  const fillOpacity = isActive ? 0.32 : 0.14;
                  const strokeWidth = isActive ? 2.5 : 1.1;

                  return (
                    <g
                      key={zone.id}
                      onMouseEnter={() => setHoveredZoneId(zone.id)}
                      onMouseLeave={() => setHoveredZoneId(null)}
                      onClick={() => setSelectedZoneId(zone.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${zone.code} ${zone.name}, ${zone.areaSf.toLocaleString()} square feet`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedZoneId(zone.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {zone.polygons.map((poly, idx) => (
                        <g key={`${zone.id}-${idx}`}>
                          <polygon
                            points={poly.points}
                            fill={zone.fillHex}
                            fillOpacity={fillOpacity}
                            stroke={zone.strokeHex}
                            strokeWidth={strokeWidth}
                            style={{ transition: 'fill-opacity 160ms ease, stroke-width 160ms ease' }}
                          />

                          {/* Room Tag & Code Callout */}
                          <text
                            x={poly.labelX}
                            y={poly.labelY - 6}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="600"
                            fontFamily="JetBrains Mono, monospace"
                            fill="#18181B"
                            opacity={isActive ? 1 : 0.78}
                          >
                            {poly.roomTag}
                          </text>
                          <text
                            x={poly.labelX}
                            y={poly.labelY + 9}
                            textAnchor="middle"
                            fontSize="11.5"
                            fontWeight="700"
                            fontFamily="JetBrains Mono, monospace"
                            fill={zone.badgeTextHex}
                          >
                            {zone.code}
                            {idx === 0 ? ` · ${zone.areaSf.toLocaleString()} SF` : ''}
                          </text>
                        </g>
                      ))}
                    </g>
                  );
                })}

                {/* Architectural Outer Perimeter Structural Walls */}
                <rect
                  x="60"
                  y="58"
                  width="640"
                  height="388"
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="3.2"
                  pointerEvents="none"
                />

                {/* Interior Partition Walls */}
                <g stroke="#27272A" strokeWidth="1.8" pointerEvents="none">
                  {/* Corridor horizontal walls */}
                  <line x1="60" y1="200" x2="700" y2="200" />
                  <line x1="60" y1="254" x2="700" y2="254" />
                  {/* North suite partitions */}
                  <line x1="402" y1="58" x2="402" y2="200" />
                  <line x1="568" y1="58" x2="568" y2="200" />
                  {/* South suite partitions */}
                  <line x1="319" y1="254" x2="319" y2="446" />
                  <line x1="453" y1="254" x2="453" y2="446" />
                  <line x1="453" y1="354" x2="700" y2="354" />
                </g>

                {/* Architectural Elevator Shaft & Stairwell Detail in Core */}
                <g pointerEvents="none" opacity="0.72">
                  <rect
                    x="338"
                    y="270"
                    width="44"
                    height="36"
                    fill="url(#core-hatch)"
                    stroke="#334155"
                    strokeWidth="1"
                  />
                  <line x1="338" y1="270" x2="382" y2="306" stroke="#475569" strokeWidth="0.8" />
                  <line x1="382" y1="270" x2="338" y2="306" stroke="#475569" strokeWidth="0.8" />
                  <rect
                    x="392"
                    y="270"
                    width="44"
                    height="36"
                    fill="#FFFFFF"
                    stroke="#334155"
                    strokeWidth="1"
                  />
                  {[0, 6, 12, 18, 24, 30, 36].map((offset) => (
                    <line
                      key={offset}
                      x1={392 + offset}
                      y1="270"
                      x2={392 + offset}
                      y2="306"
                      stroke="#64748B"
                      strokeWidth="0.7"
                    />
                  ))}
                </g>

                {/* Architectural Door Swings */}
                <g stroke="#18181B" strokeWidth="1" fill="none" pointerEvents="none">
                  <path d="M 180 200 A 18 18 0 0 1 198 182" />
                  <line x1="180" y1="200" x2="180" y2="182" />
                  <path d="M 432 200 A 18 18 0 0 1 450 182" />
                  <line x1="432" y1="200" x2="432" y2="182" />
                  <path d="M 604 200 A 18 18 0 0 1 622 182" />
                  <line x1="604" y1="200" x2="604" y2="182" />
                  <path d="M 224 254 A 22 22 0 0 0 246 276" />
                  <line x1="224" y1="254" x2="224" y2="276" />
                  <path d="M 488 254 A 18 18 0 0 0 506 272" />
                  <line x1="488" y1="254" x2="488" y2="272" />
                </g>

                {/* Structural Columns (Solid Squares) */}
                {[64, 200, 318, 452, 568, 696].map((cx) =>
                  [62, 200, 254, 442].map((cy) => (
                    <rect
                      key={`${cx}-${cy}`}
                      x={cx - 3.5}
                      y={cy - 3.5}
                      width="7"
                      height="7"
                      fill="#18181B"
                      pointerEvents="none"
                    />
                  ))
                )}

                {/* Bottom Architectural Scale Bar & North Arrow */}
                <g transform="translate(60, 466)" pointerEvents="none">
                  <line x1="0" y1="10" x2="120" y2="10" stroke="#52525B" strokeWidth="1.2" />
                  <line x1="0" y1="6" x2="0" y2="14" stroke="#52525B" strokeWidth="1.2" />
                  <line x1="60" y1="6" x2="60" y2="14" stroke="#52525B" strokeWidth="1.2" />
                  <line x1="120" y1="6" x2="120" y2="14" stroke="#52525B" strokeWidth="1.2" />
                  <text
                    x="0"
                    y="23"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#71717A"
                  >
                    0&apos;
                  </text>
                  <text
                    x="55"
                    y="23"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#71717A"
                  >
                    16&apos;
                  </text>
                  <text
                    x="110"
                    y="23"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#71717A"
                  >
                    32&apos;
                  </text>
                </g>

                {/* North Indicator */}
                <g transform="translate(676, 474)" pointerEvents="none">
                  <circle cx="0" cy="0" r="11" fill="none" stroke="#71717A" strokeWidth="1" />
                  <polygon points="0,-9 -3.5,2 0,0 3.5,2" fill="#18181B" />
                  <text
                    x="0"
                    y="9"
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#52525B"
                  >
                    N
                  </text>
                </g>
              </svg>
            </div>

            {/* Interactive Zone Selector Strip */}
            <div className="px-4 sm:px-5 py-3.5 border-t border-border bg-surface-subtle flex flex-wrap items-center gap-2">
              {TAKEOFF_ZONES.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    onMouseEnter={() => setHoveredZoneId(zone.id)}
                    onMouseLeave={() => setHoveredZoneId(null)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[13px] font-medium border transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 ${
                      isSelected
                        ? 'bg-card border-primary text-foreground'
                        : 'bg-transparent border-border text-muted-foreground hover:bg-card hover:text-foreground'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                      style={{ backgroundColor: zone.fillHex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono font-semibold">{zone.code}</span>
                    <span className="hidden sm:inline">{zone.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANE: Live Synced Takeoff Schedule & Spec Summary */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-border flex flex-col justify-between bg-card">
            <div>
              {/* Total Area Header */}
              <div className="px-4 sm:px-6 py-5 border-b border-border flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground">
                    TOTAL FLOORING SCOPE
                  </p>
                  <p className="mt-1 font-mono tabular-nums text-[24px] sm:text-[28px] font-semibold tracking-tight text-foreground">
                    {TOTAL_TAKEOFF_SF.toLocaleString()}{' '}
                    <span className="text-[14px] sm:text-[15px] font-normal text-muted-foreground">SF</span>
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-muted-foreground">
                    BASE &amp; TRANSITIONS
                  </p>
                  <p className="mt-1 font-mono tabular-nums text-[17px] sm:text-[18px] font-semibold text-foreground">
                    {TOTAL_TAKEOFF_LF.toLocaleString()}{' '}
                    <span className="text-[13px] font-normal text-muted-foreground">LF</span>
                  </p>
                </div>
              </div>

              {/* Synced Quantity Schedule Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-surface-subtle text-[11px] font-semibold tracking-[0.06em] text-muted-foreground">
                      <th className="py-2.5 pl-4 sm:pl-6 pr-2 sm:pr-3">FINISH</th>
                      <th className="py-2.5 px-2 sm:px-3 text-right whitespace-nowrap">NET AREA</th>
                      <th className="py-2.5 pl-2 sm:pl-3 pr-4 sm:pr-6 text-right whitespace-nowrap">BASE / LF</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {TAKEOFF_ZONES.map((zone) => {
                      const isActive = zone.id === activeZone.id;
                      return (
                        <tr
                          key={zone.id}
                          tabIndex={0}
                          aria-selected={isActive}
                          onMouseEnter={() => setHoveredZoneId(zone.id)}
                          onMouseLeave={() => setHoveredZoneId(null)}
                          onClick={() => setSelectedZoneId(zone.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedZoneId(zone.id);
                            }
                          }}
                          className={`cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                            isActive ? 'bg-primary/[0.06]' : 'hover:bg-surface-subtle'
                          }`}
                        >
                          <td className="py-3 pl-4 sm:pl-6 pr-2 sm:pr-3">
                            <div className="flex items-center gap-2 sm:gap-2.5">
                              <span
                                className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                                style={{ backgroundColor: zone.fillHex }}
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <span className="font-mono text-[12px] font-semibold text-foreground">
                                  {zone.code}
                                </span>
                                <span className="block sm:inline sm:ml-2 text-[13px] sm:text-[14px] text-muted-foreground">
                                  {zone.name}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-2 sm:px-3 text-right font-mono tabular-nums text-[12.5px] sm:text-[13px] font-semibold text-foreground whitespace-nowrap">
                            {zone.areaSf.toLocaleString()} SF
                          </td>
                          <td className="py-3 pl-2 sm:pl-3 pr-4 sm:pr-6 text-right font-mono tabular-nums text-[12.5px] sm:text-[13px] text-muted-foreground whitespace-nowrap">
                            {zone.baseLf.toLocaleString()} LF
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Zone Specification Summary Panel */}
            <div className="p-4 sm:p-6 border-t-2 border-primary bg-surface-subtle">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-3 h-3 rounded-[2px] shrink-0"
                    style={{ backgroundColor: activeZone.fillHex }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[18px] sm:text-xl font-semibold text-foreground">
                    <span className="font-mono text-[15px] sm:text-[16px]">{activeZone.code}</span> — {activeZone.name}
                  </h3>
                </div>
                <span className="font-mono tabular-nums text-[13px] font-medium text-primary">
                  CSI {activeZone.csiSection}
                </span>
              </div>

              <p className="mt-2 text-[14.5px] sm:text-[15px] text-muted-foreground">{activeZone.rooms}</p>

              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-4 border-t border-border">
                <div>
                  <dt className="text-[12px] font-medium tracking-[0.06em] text-muted-foreground">
                    MEASURED AREA
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[16px] font-semibold text-foreground">
                    {activeZone.areaSf.toLocaleString()} SF{' '}
                    <span className="font-sans text-[13px] font-normal text-muted-foreground">
                      ({activeZone.wasteFactor})
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium tracking-[0.06em] text-muted-foreground">
                    PERIMETER / TRANSITIONS
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[16px] font-semibold text-foreground">
                    {activeZone.baseLf.toLocaleString()} LF
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-col gap-2.5 text-[14.5px] sm:text-[15px] leading-relaxed">
                <p className="text-foreground">
                  <span className="font-medium">Basis of Design:</span>{' '}
                  <span className="text-muted-foreground">{activeZone.manufacturer}</span>
                </p>
                <p className="text-foreground">
                  <span className="font-medium">Base / Trim:</span>{' '}
                  <span className="text-muted-foreground">{activeZone.baseSpec}</span>
                </p>
                <p className="text-foreground">
                  <span className="font-medium">Div 09 Spec Note:</span>{' '}
                  <span className="text-muted-foreground">{activeZone.specNote}</span>
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <span className="text-[14px] text-muted-foreground">
                  Want this format on an upcoming bid?
                </span>
                <button
                  type="button"
                  onClick={() => onOpenBidModal('project')}
                  className="min-h-[40px] inline-flex items-center gap-1.5 text-[15px] font-medium text-primary hover:text-primary-hover cursor-pointer whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Submit your plans
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
