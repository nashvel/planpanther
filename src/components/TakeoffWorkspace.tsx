import { useState } from 'react';
import {
  TAKEOFF_ROOMS,
  TOTAL_TAKEOFF_LF,
  TOTAL_TAKEOFF_SF,
} from '../data/planpantherData';

export function TakeoffWorkspace() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeRoom = activeId
    ? TAKEOFF_ROOMS.find((room) => room.id === activeId) ?? null
    : null;

  const displayedSf = activeRoom ? activeRoom.areaSf : TOTAL_TAKEOFF_SF;
  const displayedLf = activeRoom ? activeRoom.baseLf : TOTAL_TAKEOFF_LF;
  const displayedLabel = activeRoom ? activeRoom.finishLabel : 'All Division 09 Finishes';

  const handleToggle = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sheet overflow-hidden">
      {/* Sheet Header Row */}
      <div className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-3 bg-card">
        <span className="eyebrow text-primary">Sample takeoff · Sheet A-101</span>
        <span className="eyebrow text-muted-foreground">Division 09</span>
      </div>

      {/* Interactive SVG Floor Plan on Blueprint Grid */}
      <div className="p-4 sm:p-5 bg-background bg-grid border-b border-border">
        <svg
          viewBox="0 0 520 340"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Color-coded commercial floor plan takeoff with six interactive Division 09 finish zones"
        >
          {/* Outer Plan Sheet Frame */}
          <rect
            x="24"
            y="24"
            width="472"
            height="292"
            fill="var(--card)"
            stroke="var(--foreground)"
            strokeWidth="2"
          />

          {/* Interactive Rooms */}
          {TAKEOFF_ROOMS.map((room) => {
            const isDimmed = activeId !== null && activeId !== room.id;
            const fillOpacity = isDimmed ? 0.18 : 0.45;
            const centerX = room.x + room.width / 2;
            const centerY = room.y + room.height / 2;

            return (
              <g
                key={room.id}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === room.id}
                aria-label={`${room.roomName}, ${room.finishLabel}, ${room.areaSf.toLocaleString()} square feet`}
                onMouseEnter={() => setHoveredId(room.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(room.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => handleToggle(room.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggle(room.id);
                  }
                }}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.width}
                  height={room.height}
                  fill={room.colorVar}
                  fillOpacity={fillOpacity}
                  stroke="var(--foreground)"
                  strokeWidth="2"
                  style={{ transition: 'fill-opacity 200ms ease' }}
                />
                <text
                  x={centerX}
                  y={room.height < 60 ? centerY - 2 : centerY - 5}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                  fill="var(--foreground)"
                  style={{ opacity: isDimmed ? 0.45 : 1, transition: 'opacity 200ms ease' }}
                >
                  {room.roomName}
                </text>
                <text
                  x={centerX}
                  y={room.height < 60 ? centerY + 12 : centerY + 11}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="500"
                  fontFamily="var(--font-mono)"
                  fill="var(--foreground)"
                  style={{ opacity: isDimmed ? 0.45 : 0.9, transition: 'opacity 200ms ease' }}
                >
                  {room.code} · {room.areaSf.toLocaleString()} SF
                </text>
              </g>
            );
          })}

          {/* Sheet Scale Annotation */}
          <text
            x="24"
            y="333"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            fill="var(--muted-foreground)"
          >
            SCALE 1/8&quot; = 1&apos;-0&quot;
          </text>
          <text
            x="496"
            y="333"
            textAnchor="end"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
            fill="var(--muted-foreground)"
          >
            NET AREA + BASE LF
          </text>
        </svg>
      </div>

      {/* Live Total Bar + Legend Chips */}
      <div className="p-5 bg-card flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3" aria-live="polite">
          <div>
            <p className="eyebrow text-muted-foreground">{displayedLabel}</p>
            <p className="mt-1 display text-4xl sm:text-5xl text-foreground tabular-nums">
              {displayedSf.toLocaleString()}{' '}
              <span className="text-primary">SF</span>
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="eyebrow text-muted-foreground">Base / Transitions</p>
            <p className="mt-1 font-mono tabular-nums text-base font-medium text-foreground">
              {displayedLf.toLocaleString()} LF
            </p>
          </div>
        </div>

        {/* Square Legend Chips */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter takeoff by floor finish">
          {TAKEOFF_ROOMS.map((room) => {
            const isActive = selectedId === room.id || hoveredId === room.id;
            return (
              <button
                key={room.id}
                type="button"
                aria-pressed={selectedId === room.id}
                onMouseEnter={() => setHoveredId(room.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(room.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => handleToggle(room.id)}
                className={`inline-flex items-center gap-2 rounded-sm border px-2.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-background text-foreground border-border hover:bg-accent'
                }`}
              >
                <span
                  className="size-2.5 rounded-[1px] shrink-0"
                  style={{ backgroundColor: room.colorVar }}
                  aria-hidden="true"
                />
                <span>{room.code}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
