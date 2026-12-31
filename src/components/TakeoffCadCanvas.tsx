import { TOTAL_TAKEOFF_LF, TOTAL_TAKEOFF_SF } from '../data/planpantherData';
import { BRAND } from '../config/brand';

export interface FloorplanCadSvgProps {
  activeCode: string | null;
  onHover: (code: string | null) => void;
  onToggle: (code: string) => void;
  showFills?: boolean;
  showNotes?: boolean;
  showGrid?: boolean;
  scaleLabel?: string;
}

export function FloorplanCadSvg({
  activeCode,
  onHover,
  onToggle,
  showFills = true,
  showNotes = true,
  showGrid = true,
  scaleLabel = '1/8" = 1\'-0"',
}: FloorplanCadSvgProps) {
  const getZoneOpacity = (code: string) => {
    if (!showFills) return 0;
    if (!activeCode) return 0.45;
    return activeCode === code ? 0.72 : 0.18;
  };

  const getZoneStrokeWidth = (code: string) => (activeCode === code ? 2.5 : 1.25);

  return (
    <svg
      viewBox="0 0 860 520"
      className="block h-auto max-h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Interactive California floor-coatings takeoff Sheet 260001"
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
      {showGrid ? <rect x="14" y="14" width="700" height="492" fill="url(#sheetGrid)" /> : null}

      {/* Sheet Border Zone Reference Ticks */}
      <g fontFamily="Geist, sans-serif" fontSize="7" fill="#465463" textAnchor="middle">
        <text x="120" y="12">4</text><text x="295" y="12">3</text><text x="470" y="12">2</text><text x="645" y="12">1</text>
        <text x="120" y="512">4</text><text x="295" y="512">3</text><text x="470" y="512">2</text><text x="645" y="512">1</text>
        <text x="10" y="135">C</text><text x="10" y="260">B</text><text x="10" y="385">A</text>
      </g>

      {/* Structural Column Grid Lines */}
      <g fontFamily="Geist, sans-serif" fontSize="9.5" fontWeight="600" fill="#0B121A" textAnchor="middle">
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
      <g stroke="#465463" strokeWidth="0.75" fontFamily="Geist, sans-serif" fontSize="8.5" fill="#465463" textAnchor="middle">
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
        aria-label="EPX-1 Epoxy Coating, 24,800 SF"
        x="78"
        y="96"
        width="340"
        height="156"
        fill="#1F86CD"
        fillOpacity={getZoneOpacity('EPX-1')}
        stroke="#1F86CD"
        strokeWidth={getZoneStrokeWidth('EPX-1')}
        onMouseEnter={() => onHover('EPX-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('EPX-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('EPX-1'))}
        className="cursor-pointer transition-all duration-150"
      />
      <rect
        role="button"
        tabIndex={0}
        aria-label="UC-1 Urethane Cement, 11,400 SF"
        x="418"
        y="96"
        width="148"
        height="156"
        fill="#E87045"
        fillOpacity={getZoneOpacity('UC-1')}
        stroke="#E87045"
        strokeWidth={getZoneStrokeWidth('UC-1')}
        onMouseEnter={() => onHover('UC-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('UC-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('UC-1'))}
        className="cursor-pointer transition-all duration-150"
      />
      <rect
        role="button"
        tabIndex={0}
        aria-label="CB-1 Integral Cove Base, 1,180 LF"
        x="566"
        y="96"
        width="120"
        height="156"
        fill="#9F7ED6"
        fillOpacity={getZoneOpacity('CB-1')}
        stroke="#9F7ED6"
        strokeWidth={getZoneStrokeWidth('CB-1')}
        onMouseEnter={() => onHover('CB-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('CB-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('CB-1'))}
        className="cursor-pointer transition-all duration-150"
      />
      <path
        role="button"
        tabIndex={0}
        aria-label="SC-1 Sealed Concrete, 5,600 SF"
        d="M 78 252 H 566 V 312 H 258 V 428 H 78 Z"
        fill="#16BBBC"
        fillOpacity={getZoneOpacity('SC-1')}
        stroke="#16BBBC"
        strokeWidth={getZoneStrokeWidth('SC-1')}
        onMouseEnter={() => onHover('SC-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('SC-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('SC-1'))}
        className="cursor-pointer transition-all duration-150"
      />
      <path
        role="button"
        tabIndex={0}
        aria-label="PC-1 Polished Concrete, 6,200 SF"
        d="M 258 312 H 512 V 428 H 436 V 444 H 334 V 428 H 258 Z"
        fill="#E7B643"
        fillOpacity={getZoneOpacity('PC-1')}
        stroke="#E7B643"
        strokeWidth={getZoneStrokeWidth('PC-1')}
        onMouseEnter={() => onHover('PC-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('PC-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('PC-1'))}
        className="cursor-pointer transition-all duration-150"
      />
      <path d="M 258 312 H 512 V 428 H 436 V 444 H 334 V 428 H 258 Z" fill="url(#tileGrid)" pointerEvents="none" />
      <rect
        role="button"
        tabIndex={0}
        aria-label="JF-1 Polyurea Joint Fill, 1,940 LF"
        x="512"
        y="252"
        width="174"
        height="176"
        fill="#53BE70"
        fillOpacity={getZoneOpacity('JF-1')}
        stroke="#53BE70"
        strokeWidth={getZoneStrokeWidth('JF-1')}
        onMouseEnter={() => onHover('JF-1')}
        onMouseLeave={() => onHover(null)}
        onClick={() => onToggle('JF-1')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle('JF-1'))}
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
      {showNotes ? (
      <g fontFamily="Geist, sans-serif" fill="#0B121A" pointerEvents="none">
        {[
          { x: 132, y: 160, w: 122, title: 'EPX-1 · 24,800 SF', sub: '101 PACKAGING + BAY' },
          { x: 432, y: 160, w: 118, title: 'UC-1 · 11,400 SF', sub: '104 WASHDOWN + COLD' },
          { x: 576, y: 196, w: 102, title: 'CB-1 · 1,180 LF', sub: '105 6" COVE BASE' },
          { x: 118, y: 330, w: 122, title: 'SC-1 · 5,600 SF', sub: '106 DRY STORAGE' },
          { x: 304, y: 376, w: 116, title: 'PC-1 · 6,200 SF', sub: '107 SHOWROOM + LOBBY' },
          { x: 526, y: 334, w: 118, title: 'JF-1 · 1,940 LF', sub: '110 CONTROL JOINTS' },
        ].map((tag) => (
          <g key={tag.title}>
            <rect x={tag.x} y={tag.y} width={tag.w} height="32" rx="2" fill="#FFFFFF" fillOpacity="0.94" stroke="#0B121A" strokeWidth="0.9" />
            <text x={tag.x + tag.w / 2} y={tag.y + 13} textAnchor="middle" fontSize="9.5" fontWeight="600">{tag.title}</text>
            <text x={tag.x + tag.w / 2} y={tag.y + 25} textAnchor="middle" fontSize="8" fill="#465463">{tag.sub}</text>
          </g>
        ))}
      </g>
      ) : null}

      {/* Graphic Scale Bar & North Arrow */}
      <g transform="translate(78, 464)">
        <text x="0" y="0" fontFamily="Geist, sans-serif" fontSize="9.5" fontWeight="600" fill="#0B121A">1 // CA FLOOR COATINGS PLAN</text>
        <rect x="0" y="8" width="36" height="5" fill="#0B121A" />
        <rect x="36" y="8" width="36" height="5" fill="#FFFFFF" stroke="#0B121A" strokeWidth="0.85" />
        <rect x="72" y="8" width="72" height="5" fill="#0B121A" />
        <g fontFamily="Geist, sans-serif" fontSize="8" fill="#465463">
          <text x="0" y="24">0</text>
          <text x="36" y="24" textAnchor="middle">8&apos;</text>
          <text x="72" y="24" textAnchor="middle">16&apos;</text>
          <text x="144" y="24" textAnchor="middle">32&apos;</text>
        </g>
      </g>

      <g transform="translate(668, 474)">
        <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.1" />
        <polygon points="0,-10 4,3 0,0.5 -4,3" fill="#0071B6" />
        <text x="0" y="11" textAnchor="middle" fontFamily="Geist, sans-serif" fontSize="7.5" fontWeight="600" fill="#0B121A">N</text>
      </g>

      {/* VERTICAL ARCHITECTURAL TITLE BLOCK */}
      <g fontFamily="Geist, sans-serif">
        <rect x="714" y="14" width="132" height="492" fill="#F8FAFD" stroke="#0B121A" strokeWidth="1" />
        <text x="722" y="32" fontSize="8" fontWeight="600" fill="#0B121A">GENERAL NOTES</text>
        <line x1="714" y1="38" x2="846" y2="38" stroke="#0B121A" strokeWidth="0.75" />
        <g fontSize="6.8" fill="#465463">
          <text x="722" y="52">1. VERIFY SLAB MOISTURE</text>
          <text x="722" y="62">   PER ASTM F2170 / MVE.</text>
          <text x="722" y="76">2. SHOT-BLAST CSP 3–4</text>
          <text x="722" y="86">   BEFORE EPX &amp; UC.</text>
          <text x="722" y="100">3. INCLUDE 6&quot; CANT COVE</text>
          <text x="722" y="110">   IN WASHDOWN ROOMS.</text>
          <text x="722" y="124">4. POLYUREA JOINT FILL</text>
          <text x="722" y="134">   AT SAW-CUT JOINTS.</text>
        </g>
        <line x1="714" y1="150" x2="846" y2="150" stroke="#0B121A" strokeWidth="0.85" />
        <text x="722" y="164" fontSize="8" fontWeight="600" fill="#0B121A">REVISIONS</text>
        <line x1="714" y1="170" x2="846" y2="170" stroke="#0B121A" strokeWidth="0.75" />
        <g fontSize="7" fill="#465463">
          <text x="722" y="183">01  12/19  ISSUED FOR BID</text>
          <text x="722" y="196" fill="#0071B6" fontWeight="600">02  12/26  ADDENDUM 01</text>
        </g>
        <line x1="714" y1="212" x2="846" y2="212" stroke="#0B121A" strokeWidth="0.85" />
        <text x="722" y="226" fontSize="8" fontWeight="600" fill="#0B121A">COATINGS TAKEOFF</text>
        <line x1="714" y1="232" x2="846" y2="232" stroke="#0B121A" strokeWidth="0.75" />
        <text x="722" y="248" fontSize="7.5" fill="#465463">COATED AREA:</text>
        <text x="722" y="261" fontSize="10" fontWeight="600" fill="#0071B6">{TOTAL_TAKEOFF_SF.toLocaleString()} SF</text>
        <text x="722" y="278" fontSize="7.5" fill="#465463">COVE + JOINTS:</text>
        <text x="722" y="291" fontSize="10" fontWeight="600" fill="#0B121A">{TOTAL_TAKEOFF_LF.toLocaleString()} LF</text>
        <line x1="714" y1="310" x2="846" y2="310" stroke="#0B121A" strokeWidth="0.85" />
        <text x="722" y="324" fontSize="7" fill="#465463">PROJECT</text>
        <text x="722" y="336" fontSize="8" fontWeight="600" fill="#0B121A">VALLEY COLD STORAGE</text>
        <text x="722" y="347" fontSize="7.5" fill="#465463">SACRAMENTO, CA</text>
        <line x1="714" y1="360" x2="846" y2="360" stroke="#0B121A" strokeWidth="0.75" />
        <text x="722" y="374" fontSize="7" fill="#465463">SCALE: {scaleLabel}</text>
        <text x="722" y="388" fontSize="7" fill="#465463">BY: {BRAND.name.toUpperCase()}</text>
        <text x="722" y="402" fontSize="7" fill="#465463">CHECKED: J.R.</text>
        <text x="722" y="416" fontSize="7" fill="#465463">DATE: 12/26/26</text>
        <rect x="714" y="432" width="132" height="74" fill="#07101A" />
        <text x="780" y="448" textAnchor="middle" fontSize="7.5" fill="#A1B0BD">PROJECT CODE</text>
        <text x="780" y="476" textAnchor="middle" fontSize="22" fontWeight="700" fill="#FFFFFF">260001</text>
        <text x="780" y="494" textAnchor="middle" fontSize="7" fill="#4BAEED">CA FLOOR COATINGS</text>
      </g>
    </svg>
  );
}
