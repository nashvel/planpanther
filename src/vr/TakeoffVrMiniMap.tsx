import { useState } from 'react';
import type { CameraMiniMapPose } from './TakeoffVrCanvas';
import {
  VrLiquidGlassLayers,
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from './VrLiquidGlass';
import { VR_ZONES, type VrZoneCode } from './vrZonesConfig';

interface TakeoffVrMiniMapProps {
  currentZone: VrZoneCode;
  cameraPose: CameraMiniMapPose;
  isEs: boolean;
  onSelectZone: (code: VrZoneCode) => void;
  onClose?: () => void;
}

const MINI_ZONES: { code: VrZoneCode; d: string; labelX: number; labelY: number }[] = [
  { code: 'CPT-1', d: 'M 78 96 H 418 V 252 H 78 Z', labelX: 204, labelY: 184 },
  { code: 'SV-1', d: 'M 418 96 H 566 V 252 H 418 Z', labelX: 492, labelY: 184 },
  { code: 'RF-1', d: 'M 566 96 H 686 V 252 H 566 Z', labelX: 626, labelY: 184 },
  // Exact non-overlapping LVT-1 L-shape terminating cleanly at the x=512 EP-1 wall
  { code: 'LVT-1', d: 'M 78 252 H 512 V 312 H 258 V 428 H 78 Z', labelX: 168, labelY: 360 },
  {
    code: 'PT-1',
    d: 'M 258 312 H 512 V 428 H 436 V 444 H 334 V 428 H 258 Z',
    labelX: 385,
    labelY: 380,
  },
  { code: 'EP-1', d: 'M 512 252 H 686 V 428 H 512 Z', labelX: 599, labelY: 350 },
];

export function TakeoffVrMiniMap({
  currentZone,
  cameraPose,
  isEs,
  onSelectZone,
  onClose,
}: TakeoffVrMiniMapProps) {
  const [hoveredCode, setHoveredCode] = useState<VrZoneCode | null>(null);
  const activeDef = VR_ZONES[currentZone];
  const inspectDef = hoveredCode ? VR_ZONES[hoveredCode] : activeDef;

  return (
    <div
      onPointerMove={handleGlassPointerMove}
      onPointerLeave={handleGlassPointerLeave}
      className="w-[264px] sm:w-[306px] rounded-2xl vr-liquid-glass p-2.5 text-white"
    >
      <VrLiquidGlassLayers variant="panel" />

      <div className="relative z-10 vr-lg-text-shadow">
        {/* Compact Header */}
        <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-white/80 mb-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className="size-2 rounded-xs shrink-0 ring-1 ring-white/50"
              style={{ backgroundColor: inspectDef.hexColor }}
              aria-hidden="true"
            />
            <span className="text-white font-semibold truncate">
              {inspectDef.code} · {isEs ? inspectDef.spaceEs : inspectDef.spaceEn}
            </span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={isEs ? 'Ocultar mini mapa' : 'Hide mini map'}
              className="text-white/75 hover:text-white px-1 text-xs leading-none cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* Exact 1:1 Sheet A-101 Empty Architectural Shell Radar (translucent glass backing) */}
        <svg
          viewBox="64 84 636 374"
          className="w-full h-auto block rounded-xl bg-[#071320]/52 border border-white/25 shadow-inner"
          role="img"
          aria-label="Sheet A-101 interactive 1:1 3D VR radar mini-map"
        >
          <defs>
            <pattern id="miniCadGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="64" y="84" width="636" height="374" fill="url(#miniCadGrid)" />

        {/* Interactive Flooring Zones */}
        {MINI_ZONES.map((z) => {
          const def = VR_ZONES[z.code];
          const isCurrent = z.code === currentZone;
          const isHovered = z.code === hoveredCode;
          return (
            <g
              key={z.code}
              role="button"
              tabIndex={0}
              aria-label={`Jump to ${z.code} ${def.spaceEn}`}
              onMouseEnter={() => setHoveredCode(z.code)}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => onSelectZone(z.code)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectZone(z.code);
                }
              }}
              className="cursor-pointer"
            >
              <path
                d={z.d}
                fill={def.hexColor}
                fillOpacity={isCurrent ? 0.52 : isHovered ? 0.34 : 0.16}
                stroke={isCurrent ? '#FFFFFF' : def.hexColor}
                strokeWidth={isCurrent ? 4.5 : 2}
              />
            </g>
          );
        })}

        {/* SV-1 6" Integral Flash Cove Perimeter Indicator */}
        <rect
          x="422"
          y="100"
          width="140"
          height="148"
          fill="none"
          stroke="#E87045"
          strokeWidth="1.4"
          strokeDasharray="5 4"
          opacity="0.7"
          pointerEvents="none"
        />

        {/* Exact Sheet A-101 Exterior Walls, Partitions & Glazing */}
        <g fill="none" strokeLinecap="square" pointerEvents="none">
          <path
            d="M 78 96 H 686 V 428 H 436 V 444 H 334 V 428 H 78 Z"
            stroke="#94A3B8"
            strokeWidth="3.5"
          />
          {/* Blue Glazing Windows (North, West & South Vestibule) */}
          <line x1="110" y1="96" x2="240" y2="96" stroke="#4BAEED" strokeWidth="4.5" />
          <line x1="280" y1="96" x2="400" y2="96" stroke="#4BAEED" strokeWidth="4.5" />
          <line x1="440" y1="96" x2="546" y2="96" stroke="#4BAEED" strokeWidth="4.5" />
          <line x1="78" y1="120" x2="78" y2="230" stroke="#4BAEED" strokeWidth="4.5" />
          <line x1="340" y1="444" x2="430" y2="444" stroke="#4BAEED" strokeWidth="4.5" />
          {/* Interior Partition Walls */}
          <line x1="78" y1="252" x2="686" y2="252" stroke="#94A3B8" strokeWidth="2.5" />
          <line
            x1="272"
            y1="96"
            x2="272"
            y2="252"
            stroke="#4BAEED"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <line x1="418" y1="96" x2="418" y2="252" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="566" y1="96" x2="566" y2="252" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="258" y1="312" x2="512" y2="312" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="258" y1="312" x2="258" y2="428" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="512" y1="252" x2="512" y2="428" stroke="#94A3B8" strokeWidth="2.5" />
        </g>

        {/* Structural Steel Columns */}
        <g fill="#E2E8F0" pointerEvents="none">
          {[74, 254, 414, 562, 682].map((cx) => (
            <g key={cx}>
              <rect x={cx} y="92" width="8" height="8" />
              <rect x={cx} y="248" width="8" height="8" />
            </g>
          ))}
          <rect x="74" y="424" width="8" height="8" />
          <rect x="254" y="424" width="8" height="8" />
          <rect x="682" y="424" width="8" height="8" />
        </g>

        {/* Exact Sheet A-101 Architectural Doorway Openings & Swings */}
        <g fill="none" stroke="#F8FAFC" strokeWidth="1.8" opacity="0.9" pointerEvents="none">
          {/* CPT-1 Open Office & Conference doors to LVT-1 */}
          <line x1="164" y1="252" x2="164" y2="228" />
          <path d="M 164 228 A 24 24 0 0 1 188 252" strokeDasharray="3 3" />
          <line x1="312" y1="252" x2="312" y2="228" />
          <path d="M 312 228 A 24 24 0 0 1 336 252" strokeDasharray="3 3" />
          {/* SV-1 Lab South double doors to LVT-1 */}
          <line x1="454" y1="252" x2="454" y2="230" />
          <path d="M 454 230 A 22 22 0 0 1 476 252" strokeDasharray="3 3" />
          <line x1="498" y1="252" x2="498" y2="230" />
          <path d="M 498 230 A 22 22 0 0 0 476 252" strokeDasharray="3 3" />
          {/* RF-1 Stair South door to EP-1 */}
          <line x1="598" y1="252" x2="598" y2="228" />
          <path d="M 598 228 A 24 24 0 0 1 622 252" strokeDasharray="3 3" />
          {/* LVT-1 to PT-1 Lobby Archway */}
          <line x1="320" y1="312" x2="364" y2="312" stroke="#0B1520" strokeWidth="4.5" />
          <line x1="320" y1="312" x2="364" y2="312" stroke="#4BAEED" strokeWidth="2" strokeDasharray="4 3" />
          {/* EP-1 West door to LVT-1 Corridor */}
          <line x1="512" y1="274" x2="536" y2="274" />
          <path d="M 536 274 A 24 24 0 0 1 512 298" strokeDasharray="3 3" />
        </g>

        {/* Zone Code Labels */}
        {MINI_ZONES.map((z) => {
          const isCurrent = z.code === currentZone;
          return (
            <text
              key={`lbl-${z.code}`}
              x={z.labelX}
              y={z.labelY}
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="22"
              fontWeight="700"
              fill={isCurrent ? '#FFFFFF' : '#E2E8F0'}
              pointerEvents="none"
            >
              {z.code}
            </text>
          );
        })}

        {/* North Compass Badge */}
        <g transform="translate(664, 434)" pointerEvents="none">
          <circle cx="0" cy="0" r="14" fill="#07101A" stroke="#4BAEED" strokeWidth="1.6" />
          <polygon points="0,-10 4,2 0,-0.5 -4,2" fill="#4BAEED" />
          <text
            x="0"
            y="11"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fontWeight="700"
            fill="#F2F6F9"
          >
            N
          </text>
        </g>

        {/* Live Exact 1:1 3D Camera Position & True Compass FOV Cone */}
        <g
          transform={`translate(${cameraPose.cadX.toFixed(1)}, ${cameraPose.cadY.toFixed(1)}) rotate(${cameraPose.yawDeg})`}
          pointerEvents="none"
        >
          <path d="M 0 0 L -44 -88 A 98 98 0 0 1 44 -88 Z" fill="#4BAEED" fillOpacity="0.44" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="-82"
            stroke="#4BAEED"
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          <circle cx="0" cy="0" r="10.5" fill="#FFFFFF" stroke="#0071B6" strokeWidth="4.2" />
        </g>
      </svg>

        {/* Footer Coordinates & Click Hint */}
        <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-white/80 tabular-nums">
          <span>SHEET A-101 · {inspectDef.areaSf.toLocaleString()} SF</span>
          <span className="text-[#7DD3FC] font-medium">
            {isEs ? 'Clic para saltar' : 'Click room to jump'}
          </span>
        </div>
      </div>
    </div>
  );
}
