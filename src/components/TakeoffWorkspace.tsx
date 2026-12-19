import { useState } from 'react';
import { RotateCcwIcon } from './Icons';
import { MacOsMiniAppBody, type MacAppId } from './MacOsMiniApps';
import { useLanguage } from '../context/LanguageContext';
import { TOTAL_TAKEOFF_LF, TOTAL_TAKEOFF_SF, type TakeoffZoneItem } from '../data/planpantherData';

const APP_TITLES: Record<MacAppId, { menu: string; bar: string }> = {
  planpanther: { menu: 'PlanPanther', bar: 'planpanther.pro/takeoff' },
  finder: { menu: 'Finder', bar: 'DIV 09 Package — 4 items' },
  messages: { menu: 'Messages', bar: 'PlanPanther Estimating Desk' },
  mail: { menu: 'Mail', bar: 'Inbox — Bid Package Ready' },
  calendar: { menu: 'Calendar', bar: 'Bid Schedule — Northern California' },
  notes: { menu: 'Notes', bar: 'Estimator Takeoff Notes' },
};

interface FloorplanCadSvgProps {
  activeCode: string | null;
  onHover: (code: string | null) => void;
  onToggle: (code: string) => void;
}

function FloorplanCadSvg({ activeCode, onHover, onToggle }: FloorplanCadSvgProps) {
  const getZoneOpacity = (code: string) => {
    if (!activeCode) return 0.45;
    return activeCode === code ? 0.72 : 0.18;
  };

  const getZoneStrokeWidth = (code: string) => (activeCode === code ? 2.5 : 1.25);

  return (
    <svg
      viewBox="0 0 860 520"
      className="w-full h-full max-h-full block select-none"
      preserveAspectRatio="xMidYMid meet"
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

      {/* Structural Column Grid Lines */}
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

      {/* Architectural Dimension Strings */}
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
        onMouseEnter={() => onHover('CPT-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('CPT-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('CPT-1'))}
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
        onMouseEnter={() => onHover('SV-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('SV-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('SV-1'))}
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
        onMouseEnter={() => onHover('RF-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('RF-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('RF-1'))}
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
        onMouseEnter={() => onHover('LVT-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('LVT-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('LVT-1'))}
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
        onMouseEnter={() => onHover('PT-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('PT-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('PT-1'))}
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
        onMouseEnter={() => onHover('EP-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('EP-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('EP-1'))}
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
  );
}

export function TakeoffWorkspace() {
  const { lang, data, ui } = useLanguage();
  const { takeoffSheet } = data;
  const zones = takeoffSheet.zones as TakeoffZoneItem[];
  const [lockedCode, setLockedCode] = useState<string | null>(null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [activeApp, setActiveApp] = useState<MacAppId>('planpanther');
  const [windowState, setWindowState] = useState<'open' | 'minimized' | 'closed' | 'maximized'>('open');

  const openApp = (app: MacAppId) => {
    if (activeApp === app && windowState === 'open') {
      setWindowState('minimized');
      return;
    }
    setActiveApp(app);
    setWindowState('open');
  };

  const sqFtLabel = lang === 'es' ? 'pies²' : 'sq ft';
  const baseLabel = lang === 'es' ? 'ft zócalo' : 'ft base';

  const activeCode = lockedCode ?? hoveredCode;
  const activeZone = activeCode
    ? zones.find((z) => z.code === activeCode) ?? null
    : null;

  const toggleLock = (code: string) => {
    setLockedCode((prev) => (prev === code ? null : code));
  };

  const resetSelection = () => {
    setLockedCode(null);
    setHoveredCode(null);
  };

  return (
    <div className="relative mx-auto w-full max-w-[1160px]">
      {/* Animated Drafting-Yellow Rounded Star Backdrop behind MacBook */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center -z-0 -translate-x-20 sm:-translate-x-40 lg:-translate-x-56 -translate-y-4"
      >
        <svg
          viewBox="0 0 600 600"
          className="w-[118%] sm:w-[104%] max-w-[980px] h-auto animate-float-right opacity-90"
        >
          <path
            d="M277.6 33.4C286.8 14.8 313.2 14.8 322.4 33.4L383.8 157.8C387.4 165.1 394.4 170.2 402.5 171.4L539.8 191.3C560.3 194.3 568.5 219.5 553.7 234L454.3 330.8C448.4 336.5 445.8 344.7 447.2 352.8L470.6 489.5C474.1 510 452.6 525.6 434.2 515.9L311.5 451.4C304.3 447.6 295.7 447.6 288.5 451.4L165.8 515.9C147.4 525.6 125.9 510 129.4 489.5L152.8 352.8C154.2 344.7 151.6 336.5 145.7 330.8L46.3 234C31.5 219.5 39.7 194.3 60.2 191.3L197.5 171.4C205.6 170.2 212.6 165.1 216.2 157.8L277.6 33.4Z"
            fill="var(--highlight)"
          />
        </svg>
        {/* Soft Ground Shadow Directly Below the Star (matches MacBook desk shadow) */}
        <div className="w-[52%] max-w-[460px] h-5 sm:h-6 -mt-2 rounded-full bg-[#07101A]/14 blur-xl" />
      </div>

      {/* DESKTOP: Photorealistic MacBook Pro Photo + Live Interactive macOS Desktop Screen */}
      <div className="hidden md:block relative z-10 mx-auto w-full select-none">
        <img
          src="/assets/takeoff/macbook-frame.png"
          alt="Space Black MacBook Pro hardware frame"
          width={1010}
          height={671}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block pointer-events-none"
        />

        {/* Exact Pixel-Mapped Retina Screen Viewport */}
        <div
          className="absolute overflow-hidden flex flex-col justify-between bg-cover bg-center"
          style={{
            left: '14.95%',
            top: '7.75%',
            width: '69.90%',
            height: '64.10%',
            backgroundImage: "url('/assets/takeoff/macbook-wallpaper.jpg')",
          }}
        >
          {/* Real macOS Top Menu Bar */}
          <div className="relative z-20 h-[22px] px-3 bg-white/75 backdrop-blur-md border-b border-black/10 flex items-center justify-between text-[10px] font-medium text-[#0B121A] shrink-0">
            <div className="flex items-center gap-2.5">
              {/* Apple Glyph */}
              <svg viewBox="0 0 14 17" className="size-2.5 fill-current" aria-hidden="true">
                <path d="M11.6 9c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2 1 0 1.4-.6 2.6-.6 1.2 0 1.5.6 2.6.6 1.1 0 1.8-1 2.4-1.9.8-1.1 1.1-2.2 1.1-2.3 0-.1-2.1-.8-2.1-3.1zM9.6 3c.6-.7 1-1.7.9-2.7-.8 0-1.8.6-2.4 1.3-.5.6-1 1.6-.9 2.6.9.1 1.8-.5 2.4-1.2z" />
              </svg>
              <span className="font-bold tracking-tight">
                {windowState === 'closed' || windowState === 'minimized'
                  ? 'Finder'
                  : APP_TITLES[activeApp].menu}
              </span>
              <span className="opacity-75">File</span>
              <span className="opacity-75">Edit</span>
              <span className="opacity-75">View</span>
              <span className="opacity-75">Window</span>
              <span className="opacity-75 hidden lg:inline">Help</span>
            </div>

            <div className="flex items-center gap-2 text-[9.5px] opacity-85 tabular-nums">
              {/* Wi-Fi icon */}
              <svg viewBox="0 0 16 12" className="w-3 h-2.5 fill-current" aria-hidden="true">
                <path d="M8 9.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm-3-2.1a4.3 4.3 0 0 1 6 0l-1 1a2.9 2.9 0 0 0-4 0l-1-1zm-2.5-2.5a7.8 7.8 0 0 1 11 0l-1 1a6.4 6.4 0 0 0-9 0l-1-1z" />
              </svg>
              {/* Battery icon */}
              <span className="inline-flex items-center gap-0.5">
                <span className="inline-block w-4 h-2 rounded-[2px] border border-[#0B121A]/70 p-[1px]">
                  <span className="block w-full h-full bg-[#0B121A] rounded-[1px]" />
                </span>
              </span>
              <span className="font-medium">Tue 9:41 AM</span>
            </div>
          </div>

          {/* Floating or Maximized Interactive macOS Window */}
          {windowState === 'open' || windowState === 'maximized' ? (
            <div
              className={`flex-1 min-h-0 bg-card shadow-[0_14px_34px_rgba(7,16,26,0.34)] ring-1 ring-black/15 overflow-hidden flex flex-col transition-all duration-200 ${
                windowState === 'maximized' ? 'm-0 rounded-none' : 'mx-3 my-2 rounded-[9px]'
              }`}
            >
              {/* Interactive macOS Window Titlebar & Traffic Lights */}
              <div className="h-[26px] px-2.5 bg-[#F1F4F8] border-b border-border flex items-center justify-between gap-2 shrink-0">
                <div className="group/lights flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Close window"
                    title="Close"
                    onClick={() => setWindowState('closed')}
                    className="size-2.5 rounded-full bg-[#FF5F56] ring-1 ring-black/15 flex items-center justify-center text-[7px] font-bold text-black/0 group-hover/lights:text-black/70 leading-none cursor-pointer transition-colors"
                  >
                    ×
                  </button>
                  <button
                    type="button"
                    aria-label="Minimize window"
                    title="Minimize"
                    onClick={() => setWindowState('minimized')}
                    className="size-2.5 rounded-full bg-[#FFBD2E] ring-1 ring-black/15 flex items-center justify-center text-[7px] font-bold text-black/0 group-hover/lights:text-black/70 leading-none cursor-pointer transition-colors"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    aria-label="Toggle full screen"
                    title="Full Screen"
                    onClick={() =>
                      setWindowState((prev) => (prev === 'maximized' ? 'open' : 'maximized'))
                    }
                    className="size-2.5 rounded-full bg-[#27C93F] ring-1 ring-black/15 flex items-center justify-center text-[7px] font-bold text-black/0 group-hover/lights:text-black/70 leading-none cursor-pointer transition-colors"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-[5px] bg-white border border-border/80 text-[10px] text-muted-foreground font-medium">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <span>{APP_TITLES[activeApp].bar}</span>
                </div>

                <button
                  type="button"
                  aria-label="Open PlanPanther Takeoff"
                  title="Open PlanPanther Takeoff"
                  onClick={() => setActiveApp('planpanther')}
                  className="w-10 text-right text-[11px] text-muted-foreground/80 hover:text-primary font-semibold cursor-pointer"
                >
                  +
                </button>
              </div>

              {activeApp === 'planpanther' ? (
                <>
                  {/* Clean App Header Bar */}
                  <div className="px-3 py-1.5 border-b border-border bg-background/80 flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-ink text-ink-foreground shrink-0">
                        {takeoffSheet.sheetCode}
                      </span>
                      <span className="text-[12px] font-semibold text-foreground truncate">
                        {takeoffSheet.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="text-[11px] font-semibold text-primary tabular-nums"
                        aria-live="polite"
                      >
                        {activeZone
                          ? `${activeZone.name} · ${activeZone.areaSf.toLocaleString()} ${sqFtLabel}`
                          : `${TOTAL_TAKEOFF_SF.toLocaleString()} ${sqFtLabel}`}
                      </span>
                      <button
                        type="button"
                        onClick={resetSelection}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold transition-colors ${
                          lockedCode
                            ? 'border-primary/40 bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer'
                            : 'border-border bg-card text-muted-foreground hover:text-foreground cursor-pointer'
                        }`}
                      >
                        <RotateCcwIcon className="size-2.5" aria-hidden="true" />
                        <span>{ui.reset}</span>
                      </button>
                    </div>
                  </div>

                  {/* Live Interactive 2-Column Takeoff Content */}
                  <div className="flex-1 min-h-0 grid grid-cols-12">
                    {/* Interactive Architectural CAD Floorplan (8 cols) */}
                    <div className="col-span-8 p-2.5 bg-card border-r border-border flex items-center justify-center min-h-0 overflow-hidden">
                      <FloorplanCadSvg
                        activeCode={activeCode}
                        onHover={setHoveredCode}
                        onToggle={toggleLock}
                      />
                    </div>

                    {/* Interactive Flooring Breakdown Sidebar (4 cols) */}
                    <div className="col-span-4 flex flex-col justify-between bg-background min-h-0">
                      <div className="min-h-0 flex-1 flex flex-col">
                        <div className="px-3 py-1.5 border-b border-border flex items-center justify-between shrink-0">
                          <span className="text-[11px] font-bold text-foreground truncate">
                            {ui.finishScheduleHeader}
                          </span>
                          <span className="text-[9.5px] font-medium text-muted-foreground shrink-0">
                            {takeoffSheet.scale}
                          </span>
                        </div>

                        <div
                          className="divide-y divide-border flex-1 flex flex-col justify-between overflow-y-auto"
                          role="group"
                          aria-label={ui.finishScheduleHeader}
                        >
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
                                className={`w-full flex-1 text-left px-3 py-1 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  isSelected ? 'bg-accent' : 'hover:bg-accent/50'
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <span
                                    className="size-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: zone.colorVar }}
                                    aria-hidden="true"
                                  />
                                  <div className="min-w-0 leading-tight">
                                    <div className="text-[11px] font-semibold text-foreground truncate">
                                      {zone.name}
                                    </div>
                                    <div className="text-[9.5px] text-muted-foreground truncate">
                                      {zone.spec}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right tabular-nums shrink-0 leading-tight">
                                  <div className="text-[11px] font-semibold text-foreground">
                                    {zone.areaSf.toLocaleString()}{' '}
                                    <span className="text-[9px] font-normal text-muted-foreground">
                                      {sqFtLabel}
                                    </span>
                                  </div>
                                  <div className="text-[9px] text-muted-foreground">
                                    {zone.baseLf.toLocaleString()} {baseLabel}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Compact Totals Bar */}
                      <div className="px-3 py-2 border-t border-border bg-ink text-ink-foreground flex items-center justify-between gap-2 shrink-0">
                        <span className="text-[10.5px] font-semibold text-ink-muted truncate">
                          {ui.takeoffTotalsNet}
                        </span>
                        <span className="text-[12px] font-bold text-primary-bright tabular-nums shrink-0">
                          {TOTAL_TAKEOFF_SF.toLocaleString()} {sqFtLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <MacOsMiniAppBody
                  app={activeApp}
                  onOpenTakeoff={() => {
                    setActiveApp('planpanther');
                    setWindowState('open');
                  }}
                />
              )}
            </div>
          ) : (
            /* Clean Desktop Wallpaper View when Window is Closed or Minimized */
            <div className="flex-1 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setWindowState('open')}
                className="px-3.5 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/80 shadow-md text-[11px] font-semibold text-foreground hover:bg-white transition-colors cursor-pointer"
              >
                Click any Dock icon to open · Reopen {APP_TITLES[activeApp].menu}
              </button>
            </div>
          )}

          {/* Authentic Interactive Frosted-Glass macOS Dock */}
          {windowState !== 'maximized' && (
            <div className="flex justify-center pb-1.5 shrink-0">
              <div className="inline-flex items-end gap-1.5 px-2 py-1 rounded-[12px] bg-white/40 backdrop-blur-xl border border-white/55 shadow-[0_8px_22px_rgba(7,16,26,0.28),inset_0_1px_0_rgba(255,255,255,0.65)]">
                {/* 1. Finder */}
                <button
                  type="button"
                  onClick={() => openApp('finder')}
                  aria-label="Open Finder"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Finder
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="finderBlue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#42B0FF" />
                        <stop offset="100%" stopColor="#1B75E8" />
                      </linearGradient>
                      <linearGradient id="finderWhite" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#DCE8F8" />
                      </linearGradient>
                    </defs>
                    <rect width="36" height="36" rx="8" fill="url(#finderWhite)" />
                    <path d="M0 8C0 3.58 3.58 0 8 0H19.5C17.2 8 15.8 14.5 16.5 21H20.5C19.8 26.5 19.5 31.5 19.5 36H8C3.58 36 0 32.42 0 28V8Z" fill="url(#finderBlue)" />
                    <rect x="10.5" y="11" width="2.2" height="5" rx="1.1" fill="#0B1D36" />
                    <rect x="23.3" y="11" width="2.2" height="5" rx="1.1" fill="#0B1D36" />
                    <path d="M9.5 23.5C12.5 27.2 23.5 27.2 26.5 23.5" fill="none" stroke="#0B1D36" strokeWidth="2.1" strokeLinecap="round" />
                  </svg>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'finder' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-ink/40'
                    }`}
                  />
                </button>

                {/* 2. Safari */}
                <button
                  type="button"
                  onClick={() => openApp('planpanther')}
                  aria-label="Open Safari PlanPanther"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Safari
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="safariDial" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3CC4FF" />
                        <stop offset="100%" stopColor="#1676F3" />
                      </linearGradient>
                    </defs>
                    <rect width="36" height="36" rx="8" fill="#FFFFFF" />
                    <circle cx="18" cy="18" r="14" fill="url(#safariDial)" />
                    <circle cx="18" cy="18" r="12.2" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="1.2 2.6" />
                    <polygon points="25.5,10.5 19.8,19.8 16.2,16.2" fill="#FF453A" />
                    <polygon points="10.5,25.5 16.2,16.2 19.8,19.8" fill="#FFFFFF" />
                    <circle cx="18" cy="18" r="1.4" fill="#E5E7EB" />
                  </svg>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'planpanther' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
                    }`}
                  />
                </button>

                {/* 3. Messages */}
                <button
                  type="button"
                  onClick={() => openApp('messages')}
                  aria-label="Open Messages"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Messages
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="msgGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#65F278" />
                        <stop offset="100%" stopColor="#1EC944" />
                      </linearGradient>
                    </defs>
                    <rect width="36" height="36" rx="8" fill="url(#msgGreen)" />
                    <path d="M18 8.5C11.9 8.5 7 12.6 7 17.7c0 2.7 1.4 5.2 3.6 6.8-.3 1.7-1.2 3.1-2.1 4 2.3-.1 4.6-.9 6.2-2.1 1 .3 2.1.5 3.3.5 6.1 0 11-4.1 11-9.2S24.1 8.5 18 8.5Z" fill="#FFFFFF" />
                  </svg>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'messages' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
                    }`}
                  />
                </button>

                {/* 4. Mail */}
                <button
                  type="button"
                  onClick={() => openApp('mail')}
                  aria-label="Open Mail"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Mail
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="mailBlue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3BB3FF" />
                        <stop offset="100%" stopColor="#1B66F0" />
                      </linearGradient>
                    </defs>
                    <rect width="36" height="36" rx="8" fill="url(#mailBlue)" />
                    <rect x="6.5" y="10.5" width="23" height="15" rx="2.4" fill="#FFFFFF" />
                    <path d="M7.5 11.5L18 19.2L28.5 11.5" fill="none" stroke="#1B66F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'mail' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
                    }`}
                  />
                </button>

                {/* 5. Calendar */}
                <button
                  type="button"
                  onClick={() => openApp('calendar')}
                  aria-label="Open Calendar"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Calendar
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <rect width="36" height="36" rx="8" fill="#FFFFFF" />
                    <path d="M0 8C0 3.58 3.58 0 8 0H28C32.42 0 36 3.58 36 8V12H0V8Z" fill="#FF3B30" />
                    <text x="18" y="9.2" textAnchor="middle" fontFamily="Barlow, sans-serif" fontSize="6.5" fontWeight="700" fill="#FFFFFF">TUE</text>
                    <text x="18" y="28" textAnchor="middle" fontFamily="Barlow, sans-serif" fontSize="16" fontWeight="700" fill="#1C1C1E">19</text>
                  </svg>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'calendar' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
                    }`}
                  />
                </button>

                {/* 6. Notes */}
                <button
                  type="button"
                  onClick={() => openApp('notes')}
                  aria-label="Open Notes"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Notes
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 rounded-[6px] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <rect width="36" height="36" rx="8" fill="#FFFFFF" />
                    <path d="M0 8C0 3.58 3.58 0 8 0H28C32.42 0 36 3.58 36 8V11.5H0V8Z" fill="#FFCC00" />
                    <line x1="0" y1="12.5" x2="36" y2="12.5" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="2 1.5" />
                    <line x1="5" y1="18.5" x2="31" y2="18.5" stroke="#E5E7EB" strokeWidth="1.2" />
                    <line x1="5" y1="24" x2="31" y2="24" stroke="#E5E7EB" strokeWidth="1.2" />
                    <line x1="5" y1="29.5" x2="24" y2="29.5" stroke="#E5E7EB" strokeWidth="1.2" />
                  </svg>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'notes' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
                    }`}
                  />
                </button>

                {/* macOS Dock Vertical Divider */}
                <span className="w-px h-5 bg-black/20 mx-0.5 mb-1.5" aria-hidden="true" />

                {/* 7. PlanPanther (Active App) */}
                <button
                  type="button"
                  onClick={() => openApp('planpanther')}
                  aria-label="Open PlanPanther"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    PlanPanther
                  </span>
                  <div className="size-6 rounded-[6px] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.28)] flex items-center justify-center p-0.5 overflow-hidden transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115">
                    <img
                      src="/assets/aistudio/planpanther-logo-transparent.png"
                      alt=""
                      aria-hidden="true"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <span
                    className={`size-[3px] rounded-full mt-0.5 ${
                      activeApp === 'planpanther' && windowState !== 'closed' ? 'bg-ink/85' : 'bg-transparent'
                    }`}
                  />
                </button>

                {/* 8. Takeoffs Folder */}
                <button
                  type="button"
                  onClick={() => openApp('finder')}
                  aria-label="Open Takeoffs Folder"
                  className="group/dock relative flex flex-col items-center cursor-pointer"
                >
                  <span className="pointer-events-none opacity-0 group-hover/dock:opacity-100 transition-opacity absolute -top-6 px-1.5 py-0.5 rounded bg-ink/85 text-white text-[9px] font-medium whitespace-nowrap">
                    Takeoffs
                  </span>
                  <svg
                    viewBox="0 0 36 36"
                    className="size-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.24)] transition-transform duration-150 group-hover/dock:-translate-y-1.5 group-hover/dock:scale-115"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="macFolderFront" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6EC6FF" />
                        <stop offset="100%" stopColor="#2687E8" />
                      </linearGradient>
                    </defs>
                    <path d="M3 9.5C3 7.8 4.4 6.5 6 6.5H13.2C14.3 6.5 15.2 7.1 15.8 8L17.2 10H30C31.7 10 33 11.3 33 13V28C33 29.7 31.7 31 30 31H6C4.3 31 3 29.7 3 28V9.5Z" fill="#3B9DF2" />
                    <rect x="3" y="12" width="30" height="19" rx="3.2" fill="url(#macFolderFront)" />
                    <path d="M18 17v7m0 0-3-3m3 3 3-3" fill="none" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="size-[3px] rounded-full bg-transparent mt-0.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE (< md): Full-Width Interactive macOS Window */}
      <div className="md:hidden relative z-10 rounded-[18px] bg-card border border-border shadow-sheet overflow-hidden">
        <div className="h-8 px-3 bg-[#F1F4F8] border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#FF5F56]" />
            <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="size-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">
            planpanther.pro/takeoff
          </span>
          <button
            type="button"
            onClick={resetSelection}
            className="text-xs font-semibold text-primary"
          >
            {ui.reset}
          </button>
        </div>

        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ink text-ink-foreground">
              {takeoffSheet.sheetCode}
            </span>
            <span className="text-xs font-semibold text-primary tabular-nums" aria-live="polite">
              {activeZone
                ? `${activeZone.name} · ${activeZone.areaSf.toLocaleString()} ${sqFtLabel}`
                : ui.allZonesActive}
            </span>
          </div>
          <FloorplanCadSvg
            activeCode={activeCode}
            onHover={setHoveredCode}
            onToggle={toggleLock}
          />
        </div>

        <div className="divide-y divide-border bg-background">
          {zones.map((zone) => {
            const isSelected = activeCode === zone.code;
            return (
              <button
                key={zone.code}
                type="button"
                aria-pressed={lockedCode === zone.code}
                onClick={() => toggleLock(zone.code)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected ? 'bg-accent' : 'hover:bg-accent/50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="size-3 rounded-full shrink-0"
                    style={{ backgroundColor: zone.colorVar }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-foreground truncate">
                      {zone.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {zone.spec}
                    </div>
                  </div>
                </div>
                <div className="text-right tabular-nums shrink-0">
                  <div className="text-sm font-semibold text-foreground">
                    {zone.areaSf.toLocaleString()} {sqFtLabel}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {zone.baseLf.toLocaleString()} {baseLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="px-4 py-3 bg-ink text-ink-foreground flex items-center justify-between">
          <span className="text-xs font-semibold text-ink-muted">{ui.takeoffTotalsNet}</span>
          <span className="text-sm font-bold text-primary-bright tabular-nums">
            {TOTAL_TAKEOFF_SF.toLocaleString()} {sqFtLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
