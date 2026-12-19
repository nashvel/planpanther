import { useState } from 'react';
import { RotateCcwIcon } from './Icons';
import { useLanguage } from '../context/LanguageContext';
import { TOTAL_TAKEOFF_LF, TOTAL_TAKEOFF_SF, type TakeoffZoneItem } from '../data/planpantherData';

export function TakeoffWorkspace() {
  const { data, ui } = useLanguage();
  const { takeoffSheet } = data;
  const zones = takeoffSheet.zones as TakeoffZoneItem[];
  const [lockedCode, setLockedCode] = useState<string | null>(null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const activeCode = lockedCode ?? hoveredCode;
  const activeZone = activeCode
    ? zones.find((z) => z.code === activeCode) ?? null
    : null;

  const getZoneOpacity = (code: string) => {
    if (!activeCode) return 0.45;
    return activeCode === code ? 0.72 : 0.18;
  };

  const getZoneStrokeWidth = (code: string) => (activeCode === code ? 2.5 : 1.25);

  const toggleLock = (code: string) => {
    setLockedCode((prev) => (prev === code ? null : code));
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sheet overflow-hidden">
      {/* Top Drafting Sheet Bar */}
      <div className="px-6 py-4 border-b border-border flex flex-wrap items-center justify-between gap-4 bg-background">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[13px] px-2 py-0.5 rounded-sm bg-ink text-ink-foreground">
            {takeoffSheet.sheetCode}
          </span>
          <span className="text-[15px] font-semibold text-foreground">
            {takeoffSheet.title}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <span className="eyebrow text-muted-foreground">{takeoffSheet.scale}</span>
          <span className="font-mono text-[13px] text-primary tabular-nums">
            TOTAL: {TOTAL_TAKEOFF_SF.toLocaleString()} SF / {TOTAL_TAKEOFF_LF.toLocaleString()} LF
          </span>
          <button
            type="button"
            onClick={() => {
              setLockedCode(null);
              setHoveredCode(null);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary eyebrow transition-colors cursor-pointer"
          >
            <RotateCcwIcon className="size-3" aria-hidden="true" />
            <span>{ui.reset}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12">
        {/* Architectural Floorplan SVG (8 cols) */}
        <div className="col-span-12 lg:col-span-8 p-6 border-b lg:border-b-0 lg:border-r border-border bg-card relative">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="eyebrow text-muted-foreground">
              {ui.clickOrHoverInspect}
            </span>
            <span className="font-mono text-[13px] text-primary tabular-nums" aria-live="polite">
              {activeZone
                ? `${activeZone.code} // ${activeZone.areaSf.toLocaleString()} SF · ${activeZone.baseLf.toLocaleString()} LF`
                : ui.allZonesActive}
            </span>
          </div>

          <svg
            viewBox="0 0 860 520"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Interactive Division 09 commercial floorplan takeoff Sheet A-101"
          >
            <defs>
              <pattern id="sheetGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#D3DCE4" strokeWidth="0.4" strokeOpacity="0.35" />
              </pattern>
              <pattern id="tileGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#B45309" strokeWidth="0.35" strokeOpacity="0.3" />
              </pattern>
            </defs>

            {/* Outer Architectural Sheet Frame & Zone Border */}
            <rect x="0" y="0" width="860" height="520" fill="#FFFFFF" />
            <rect x="6" y="6" width="848" height="508" fill="none" stroke="#0B121A" strokeWidth="1.5" />
            <rect x="14" y="14" width="832" height="492" fill="none" stroke="#0B121A" strokeWidth="0.85" />
            <rect x="14" y="14" width="700" height="492" fill="url(#sheetGrid)" />

            {/* Sheet Border Zone Reference Ticks */}
            <g fontFamily="IBM Plex Mono, monospace" fontSize="7" fill="#465463" textAnchor="middle">
              <text x="120" y="12">4</text><text x="295" y="12">3</text><text x="470" y="12">2</text><text x="645" y="12">1</text>
              <text x="120" y="512">4</text><text x="295" y="512">3</text><text x="470" y="512">2</text><text x="645" y="512">1</text>
              <text x="10" y="135">C</text><text x="10" y="260">B</text><text x="10" y="385">A</text>
            </g>

            {/* Structural Column Grid Lines (Dash-Dot CAD Centerlines) */}
            <g fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#0B121A" textAnchor="middle">
              {[
                { label: 'A', x: 78 },
                { label: 'B', x: 258 },
                { label: 'C', x: 418 },
                { label: 'D', x: 566 },
                { label: 'E', x: 686 },
              ].map((col) => (
                <g key={col.label}>
                  <line x1={col.x} y1="54" x2={col.x} y2="442" stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="8 3 1.5 3" />
                  <circle cx={col.x} cy="36" r="10" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.1" />
                  <text x={col.x} y="39.5">{col.label}</text>
                </g>
              ))}

              {[
                { label: '1', y: 96 },
                { label: '2', y: 252 },
                { label: '3', y: 312 },
                { label: '4', y: 428 },
              ].map((row) => (
                <g key={row.label}>
                  <line x1="50" y1={row.y} x2="698" y2={row.y} stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="8 3 1.5 3" />
                  <circle cx="32" cy={row.y} r="10" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.1" />
                  <text x="32" y={row.y + 3.5}>{row.label}</text>
                </g>
              ))}
            </g>

            {/* Architectural Dimension Strings with 45° Slash Ticks */}
            <g stroke="#465463" strokeWidth="0.75" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#465463" textAnchor="middle">
              <line x1="78" y1="62" x2="686" y2="62" />
              <line x1="74" y1="66" x2="82" y2="58" /><line x1="682" y1="66" x2="690" y2="58" />
              <rect x="356" y="55" width="52" height="12" fill="#FFFFFF" stroke="none" />
              <text x="382" y="64" stroke="none">148&apos;-0&quot;</text>

              <line x1="78" y1="78" x2="686" y2="78" />
              <line x1="74" y1="82" x2="82" y2="74" /><line x1="254" y1="82" x2="262" y2="74" />
              <line x1="414" y1="82" x2="422" y2="74" /><line x1="562" y1="82" x2="570" y2="74" />
              <line x1="682" y1="82" x2="690" y2="74" />
              <text x="168" y="74.5" stroke="none">42&apos;-0&quot;</text>
              <text x="338" y="74.5" stroke="none">36&apos;-0&quot;</text>
              <text x="492" y="74.5" stroke="none">38&apos;-0&quot;</text>
              <text x="626" y="74.5" stroke="none">32&apos;-0&quot;</text>

              <line x1="54" y1="96" x2="54" y2="428" />
              <line x1="50" y1="100" x2="58" y2="92" /><line x1="50" y1="432" x2="58" y2="424" />
              <text x="47" y="262" stroke="none" transform="rotate(-90 47 262)">68&apos;-0&quot;</text>
            </g>

            {/* INTERACTIVE TAKEOFF FINISH ZONES */}
            <rect
              role="button"
              tabIndex={0}
              aria-label="CPT-1 Carpet Tile, 21,400 SF"
              x="78"
              y="96"
              width="340"
              height="156"
              fill="#1F86CD"
              fillOpacity={getZoneOpacity('CPT-1')}
              stroke="#1F86CD"
              strokeWidth={getZoneStrokeWidth('CPT-1')}
              onMouseEnter={() => setHoveredCode('CPT-1')}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => toggleLock('CPT-1')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleLock('CPT-1'))}
              className="cursor-pointer transition-all duration-150"
            />
            <rect
              role="button"
              tabIndex={0}
              aria-label="SV-1 Sheet Vinyl Flash Cove, 3,180 SF"
              x="418"
              y="96"
              width="148"
              height="156"
              fill="#E87045"
              fillOpacity={getZoneOpacity('SV-1')}
              stroke="#E87045"
              strokeWidth={getZoneStrokeWidth('SV-1')}
              onMouseEnter={() => setHoveredCode('SV-1')}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => toggleLock('SV-1')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleLock('SV-1'))}
              className="cursor-pointer transition-all duration-150"
            />
            <rect
              role="button"
              tabIndex={0}
              aria-label="RF-1 Rubber Flooring, 2,110 SF"
              x="566"
              y="96"
              width="120"
              height="156"
              fill="#9F7ED6"
              fillOpacity={getZoneOpacity('RF-1')}
              stroke="#9F7ED6"
              strokeWidth={getZoneStrokeWidth('RF-1')}
              onMouseEnter={() => setHoveredCode('RF-1')}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => toggleLock('RF-1')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleLock('RF-1'))}
              className="cursor-pointer transition-all duration-150"
            />
            <path
              role="button"
              tabIndex={0}
              aria-label="LVT-1 Luxury Vinyl Tile, 9,850 SF"
              d="M 78 252 H 566 V 312 H 258 V 428 H 78 Z"
              fill="#16BBBC"
              fillOpacity={getZoneOpacity('LVT-1')}
              stroke="#16BBBC"
              strokeWidth={getZoneStrokeWidth('LVT-1')}
              onMouseEnter={() => setHoveredCode('LVT-1')}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => toggleLock('LVT-1')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleLock('LVT-1'))}
              className="cursor-pointer transition-all duration-150"
            />
            <path
              role="button"
              tabIndex={0}
              aria-label="PT-1 Porcelain Tile, 4,620 SF"
              d="M 258 312 H 512 V 428 H 436 V 444 H 334 V 428 H 258 Z"
              fill="#E7B643"
              fillOpacity={getZoneOpacity('PT-1')}
              stroke="#E7B643"
              strokeWidth={getZoneStrokeWidth('PT-1')}
              onMouseEnter={() => setHoveredCode('PT-1')}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => toggleLock('PT-1')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleLock('PT-1'))}
              className="cursor-pointer transition-all duration-150"
            />
            <path d="M 258 312 H 512 V 428 H 436 V 444 H 334 V 428 H 258 Z" fill="url(#tileGrid)" pointerEvents="none" />
            <rect
              role="button"
              tabIndex={0}
              aria-label="EP-1 Epoxy Coating, 1,400 SF"
              x="512"
              y="252"
              width="174"
              height="176"
              fill="#53BE70"
              fillOpacity={getZoneOpacity('EP-1')}
              stroke="#53BE70"
              strokeWidth={getZoneStrokeWidth('EP-1')}
              onMouseEnter={() => setHoveredCode('EP-1')}
              onMouseLeave={() => setHoveredCode(null)}
              onClick={() => toggleLock('EP-1')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleLock('EP-1'))}
              className="cursor-pointer transition-all duration-150"
            />

            {/* ARCHITECTURAL CAD INTERIOR DETAILS */}
            <g fill="none" stroke="#1E293B" strokeWidth="0.7" opacity="0.6" pointerEvents="none">
              <rect x="96" y="114" width="66" height="24" /><line x1="129" y1="114" x2="129" y2="138" />
              <rect x="96" y="144" width="66" height="24" /><line x1="129" y1="144" x2="129" y2="168" />
              <rect x="184" y="114" width="66" height="24" /><line x1="217" y1="114" x2="217" y2="138" />
              <rect x="184" y="144" width="66" height="24" /><line x1="217" y1="144" x2="217" y2="168" />
              <rect x="96" y="196" width="128" height="20" />
              <rect x="296" y="132" width="88" height="36" rx="6" />
              <circle cx="312" cy="126" r="4" /><circle cx="340" cy="126" r="4" /><circle cx="368" cy="126" r="4" />
              <circle cx="312" cy="174" r="4" /><circle cx="340" cy="174" r="4" /><circle cx="368" cy="174" r="4" />
              <polyline points="424,102 560,102 560,188" />
              <line x1="424" y1="120" x2="542" y2="120" /><line x1="542" y1="120" x2="542" y2="188" />
              <rect x="444" y="105" width="24" height="12" /><rect x="472" y="105" width="24" height="12" />
              <rect x="422" y="100" width="140" height="148" stroke="#9A3412" strokeWidth="0.7" strokeDasharray="3 2" />
              <rect x="596" y="106" width="80" height="72" />
              <line x1="596" y1="142" x2="676" y2="142" strokeWidth="1.1" />
              {[612, 622, 632, 642, 652, 662].map((sx) => (
                <line key={sx} x1={sx} y1="106" x2={sx} y2="178" />
              ))}
              <polyline points="614,124 654,124 648,120" />
              <rect x="84" y="318" width="20" height="96" /><rect x="87" y="346" width="12" height="18" />
              <circle cx="152" cy="396" r="12" /><circle cx="212" cy="396" r="12" />
              <path d="M 284 344 H 348 V 364 H 284 Z" />
              <rect x="430" y="318" width="76" height="68" />
              <line x1="468" y1="318" x2="468" y2="386" />
              <line x1="430" y1="340" x2="468" y2="340" /><line x1="430" y1="362" x2="468" y2="362" />
              <ellipse cx="442" cy="329" rx="6" ry="4" /><ellipse cx="442" cy="351" rx="6" ry="4" /><ellipse cx="442" cy="373" rx="6" ry="4" />
              <circle cx="494" cy="332" r="4.5" /><circle cx="494" cy="352" r="4.5" /><circle cx="494" cy="372" r="4.5" />
              <rect x="598" y="274" width="72" height="44" />
              <line x1="598" y1="274" x2="670" y2="318" strokeDasharray="3 2" />
              <line x1="670" y1="274" x2="598" y2="318" strokeDasharray="3 2" />
              <rect x="614" y="376" width="54" height="36" />
            </g>

            {/* Double-Line Exterior Walls, Glazing & Partitions */}
            <g fill="none" stroke="#0B121A" strokeLinecap="square" pointerEvents="none">
              <path d="M 78 96 H 686 V 428 H 436 V 444 H 334 V 428 H 78 Z" strokeWidth="4" />
              <path d="M 74 92 H 690 V 432 H 440 V 448 H 330 V 432 H 74 Z" strokeWidth="0.9" />
              <line x1="110" y1="94" x2="240" y2="94" stroke="#0071B6" strokeWidth="1.6" />
              <line x1="280" y1="94" x2="400" y2="94" stroke="#0071B6" strokeWidth="1.6" />
              <line x1="440" y1="94" x2="546" y2="94" stroke="#0071B6" strokeWidth="1.6" />
              <line x1="76" y1="120" x2="76" y2="230" stroke="#0071B6" strokeWidth="1.6" />
              <line x1="78" y1="252" x2="686" y2="252" strokeWidth="2.2" />
              <line x1="272" y1="96" x2="272" y2="252" strokeWidth="1.8" />
              <line x1="418" y1="96" x2="418" y2="252" strokeWidth="2.2" />
              <line x1="566" y1="96" x2="566" y2="252" strokeWidth="2.2" />
              <line x1="258" y1="312" x2="512" y2="312" strokeWidth="2.2" />
              <line x1="258" y1="312" x2="258" y2="428" strokeWidth="2.2" />
              <line x1="512" y1="252" x2="512" y2="428" strokeWidth="2.2" />
            </g>

            {/* Structural Steel Columns */}
            <g fill="#0B121A" pointerEvents="none">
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

            {/* Architectural Door Swings */}
            <g fill="none" stroke="#0B121A" strokeWidth="0.9" pointerEvents="none">
              <line x1="164" y1="252" x2="164" y2="228" /><path d="M 164 228 A 24 24 0 0 1 188 252" strokeDasharray="2 2" />
              <line x1="312" y1="252" x2="312" y2="228" /><path d="M 312 228 A 24 24 0 0 1 336 252" strokeDasharray="2 2" />
              <line x1="454" y1="252" x2="454" y2="230" /><path d="M 454 230 A 22 22 0 0 1 476 252" strokeDasharray="2 2" />
              <line x1="498" y1="252" x2="498" y2="230" /><path d="M 498 230 A 22 22 0 0 0 476 252" strokeDasharray="2 2" />
              <line x1="598" y1="252" x2="598" y2="228" /><path d="M 598 228 A 24 24 0 0 1 622 252" strokeDasharray="2 2" />
              <line x1="364" y1="444" x2="364" y2="422" /><path d="M 364 422 A 22 22 0 0 1 386 444" strokeDasharray="2 2" />
              <line x1="408" y1="444" x2="408" y2="422" /><path d="M 408 422 A 22 22 0 0 0 386 444" strokeDasharray="2 2" />
              <line x1="512" y1="274" x2="536" y2="274" /><path d="M 536 274 A 24 24 0 0 1 512 298" strokeDasharray="2 2" />
            </g>

            {/* Room Callout Tags */}
            <g fontFamily="IBM Plex Mono, monospace" fill="#0B121A" pointerEvents="none">
              {[
                { x: 132, y: 160, w: 118, title: 'CPT-1 · 21,400 SF', sub: '201 OPEN OFFICE / CONF' },
                { x: 434, y: 160, w: 114, title: 'SV-1 · 3,180 SF', sub: '204 LAB + FLASH COVE' },
                { x: 576, y: 196, w: 102, title: 'RF-1 · 2,110 SF', sub: '205 STAIR / FITNESS' },
                { x: 118, y: 330, w: 122, title: 'LVT-1 · 9,850 SF', sub: '206 CORRIDOR + BREAK' },
                { x: 304, y: 376, w: 116, title: 'PT-1 · 4,620 SF', sub: '207 LOBBY + RESTROOMS' },
                { x: 526, y: 334, w: 116, title: 'EP-1 · 1,400 SF', sub: '210 MECH + JANITOR' },
              ].map((tag) => (
                <g key={tag.title}>
                  <rect x={tag.x} y={tag.y} width={tag.w} height="32" rx="2" fill="#FFFFFF" fillOpacity="0.94" stroke="#0B121A" strokeWidth="0.9" />
                  <text x={tag.x + tag.w / 2} y={tag.y + 13} textAnchor="middle" fontSize="9.5" fontWeight="600">{tag.title}</text>
                  <text x={tag.x + tag.w / 2} y={tag.y + 25} textAnchor="middle" fontSize="8" fill="#465463">{tag.sub}</text>
                </g>
              ))}
            </g>

            {/* Graphic Scale Bar & North Arrow */}
            <g transform="translate(78, 464)">
              <text x="0" y="0" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#0B121A">1 // LEVEL 02 FINISH PLAN</text>
              <rect x="0" y="8" width="36" height="5" fill="#0B121A" />
              <rect x="36" y="8" width="36" height="5" fill="#FFFFFF" stroke="#0B121A" strokeWidth="0.85" />
              <rect x="72" y="8" width="72" height="5" fill="#0B121A" />
              <g fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#465463">
                <text x="0" y="24">0</text>
                <text x="36" y="24" textAnchor="middle">8&apos;</text>
                <text x="72" y="24" textAnchor="middle">16&apos;</text>
                <text x="144" y="24" textAnchor="middle">32&apos;</text>
              </g>
            </g>

            <g transform="translate(668, 474)">
              <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.1" />
              <polygon points="0,-10 4,3 0,0.5 -4,3" fill="#0071B6" />
              <text x="0" y="11" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fontWeight="600" fill="#0B121A">N</text>
            </g>

            {/* VERTICAL ARCHITECTURAL TITLE BLOCK */}
            <g fontFamily="IBM Plex Mono, monospace">
              <rect x="714" y="14" width="132" height="492" fill="#F8FAFD" stroke="#0B121A" strokeWidth="1" />
              <text x="722" y="32" fontSize="8" fontWeight="600" fill="#0B121A">GENERAL NOTES</text>
              <line x1="714" y1="38" x2="846" y2="38" stroke="#0B121A" strokeWidth="0.75" />
              <g fontSize="6.8" fill="#465463">
                <text x="722" y="52">1. VERIFY ALL FIELD DIMS</text>
                <text x="722" y="62">   PRIOR TO ORDERING.</text>
                <text x="722" y="76">2. HEAT-WELD ALL SEAMS</text>
                <text x="722" y="86">   IN SV-1 LAB ZONES.</text>
                <text x="722" y="100">3. INCLUDE 4&quot; COVE BASE</text>
                <text x="722" y="110">   AT ALL PARTITIONS.</text>
                <text x="722" y="124">4. SCHLUTER TRANSITIONS</text>
                <text x="722" y="134">   AT FINISH CHANGES.</text>
              </g>
              <line x1="714" y1="150" x2="846" y2="150" stroke="#0B121A" strokeWidth="0.85" />
              <text x="722" y="164" fontSize="8" fontWeight="600" fill="#0B121A">REVISIONS</text>
              <line x1="714" y1="170" x2="846" y2="170" stroke="#0B121A" strokeWidth="0.75" />
              <g fontSize="7" fill="#465463">
                <text x="722" y="183">01  11/28  ISSUED FOR BID</text>
                <text x="722" y="196" fill="#0071B6" fontWeight="600">02  12/18  ADDENDUM 02</text>
              </g>
              <line x1="714" y1="212" x2="846" y2="212" stroke="#0B121A" strokeWidth="0.85" />
              <text x="722" y="226" fontSize="8" fontWeight="600" fill="#0B121A">DIV 09 TAKEOFF</text>
              <line x1="714" y1="232" x2="846" y2="232" stroke="#0B121A" strokeWidth="0.75" />
              <text x="722" y="248" fontSize="7.5" fill="#465463">NET AREA:</text>
              <text x="722" y="261" fontSize="10" fontWeight="600" fill="#0071B6">{TOTAL_TAKEOFF_SF.toLocaleString()} SF</text>
              <text x="722" y="278" fontSize="7.5" fill="#465463">BASE / COVE:</text>
              <text x="722" y="291" fontSize="10" fontWeight="600" fill="#0B121A">{TOTAL_TAKEOFF_LF.toLocaleString()} LF</text>
              <line x1="714" y1="310" x2="846" y2="310" stroke="#0B121A" strokeWidth="0.85" />
              <text x="722" y="324" fontSize="7" fill="#465463">PROJECT</text>
              <text x="722" y="336" fontSize="8" fontWeight="600" fill="#0B121A">PACIFIC MED PLAZA</text>
              <text x="722" y="347" fontSize="7.5" fill="#465463">SUITE 200 TI</text>
              <line x1="714" y1="360" x2="846" y2="360" stroke="#0B121A" strokeWidth="0.75" />
              <text x="722" y="374" fontSize="7" fill="#465463">SCALE: 1/8&quot; = 1&apos;-0&quot;</text>
              <text x="722" y="388" fontSize="7" fill="#465463">DRAWN: PP-EST</text>
              <text x="722" y="402" fontSize="7" fill="#465463">CHECKED: J.R.</text>
              <text x="722" y="416" fontSize="7" fill="#465463">DATE: 12/18/26</text>
              <rect x="714" y="432" width="132" height="74" fill="#07101A" />
              <text x="780" y="448" textAnchor="middle" fontSize="7.5" fill="#A1B0BD">SHEET NO.</text>
              <text x="780" y="476" textAnchor="middle" fontSize="24" fontWeight="700" fill="#FFFFFF">A-101</text>
              <text x="780" y="494" textAnchor="middle" fontSize="7" fill="#4BAEED">FLOOR FINISH PLAN</text>
            </g>
          </svg>
        </div>

        {/* Live Division 09 Finish Schedule (4 cols) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col justify-between bg-background">
          <div>
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <span className="eyebrow text-foreground">{ui.finishScheduleHeader}</span>
              <span className="eyebrow text-muted-foreground">SF / LF</span>
            </div>

            <div className="divide-y divide-border" role="group" aria-label={ui.finishScheduleHeader}>
              {zones.map((zone) => {
                const isSelected = activeCode === zone.code;
                return (
                  <button
                    key={zone.code}
                    type="button"
                    aria-pressed={lockedCode === zone.code}
                    onMouseEnter={() => setHoveredCode(zone.code)}
                    onMouseLeave={() => setHoveredCode(null)}
                    onClick={() => toggleLock(zone.code)}
                    className={`w-full text-left px-6 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-accent' : 'hover:bg-accent/50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className="size-3.5 rounded-sm shrink-0"
                        style={{ backgroundColor: zone.colorVar }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[13px] font-medium text-foreground">{zone.code}</span>
                          <span className="text-[15px] font-semibold text-foreground truncate">{zone.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground block truncate">{zone.spec}</span>
                      </div>
                    </div>
                    <div className="text-right font-mono text-[13px] tabular-nums shrink-0">
                      <div className="text-foreground">{zone.areaSf.toLocaleString()} SF</div>
                      <div className="text-muted-foreground">{zone.baseLf.toLocaleString()} LF</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-6 py-4 border-t border-border bg-ink text-ink-foreground flex items-center justify-between">
            <span className="eyebrow text-ink-muted">{ui.takeoffTotalsNet}</span>
            <span className="font-mono text-[13px] text-primary-bright tabular-nums">
              {TOTAL_TAKEOFF_SF.toLocaleString()} SF // {TOTAL_TAKEOFF_LF.toLocaleString()} LF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
