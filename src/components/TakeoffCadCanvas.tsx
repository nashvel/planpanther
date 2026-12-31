import type { KeyboardEvent } from 'react';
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

const HATCH: Record<string, string> = {
  'EPX-1': 'url(#hatchEpx)',
  'UC-1': 'url(#hatchUc)',
  'PC-1': 'url(#hatchPc)',
  'SC-1': 'url(#hatchSc)',
};

export function FloorplanCadSvg({
  activeCode,
  onHover,
  onToggle,
  showFills = true,
  showNotes = true,
  showGrid = true,
  scaleLabel = '1/8" = 1\'-0"',
}: FloorplanCadSvgProps) {
  const fillFor = (code: string) => {
    if (!showFills) return 'transparent';
    return HATCH[code] ?? 'transparent';
  };

  const fillOpacity = (code: string) => {
    if (!showFills) return 0;
    if (!activeCode) return 1;
    return activeCode === code ? 1 : 0.28;
  };

  const strokeFor = (code: string, color: string) => (activeCode === code ? color : '#1E293B');
  const strokeWidth = (code: string) => (activeCode === code ? 2.4 : 1.15);

  const zoneHandlers = (code: string) => ({
    role: 'button' as const,
    tabIndex: 0,
    onMouseEnter: () => onHover(code),
    onMouseLeave: () => onHover(null),
    onClick: () => onToggle(code),
    onKeyDown: (event: KeyboardEvent<SVGElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onToggle(code);
      }
    },
  });

  return (
    <svg
      viewBox="0 0 980 640"
      className="block h-auto w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Interactive California floor-coatings takeoff Sheet 260001"
    >
      <defs>
        <pattern id="sheetGrid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#D3DCE4" strokeWidth="0.4" strokeOpacity="0.45" />
        </pattern>
        <pattern id="hatchEpx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="7" height="7" fill="#D4E7F6" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#7EAFD0" strokeWidth="1.15" />
        </pattern>
        <pattern id="hatchUc" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="7" height="7" fill="#F6D3C4" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#E39A7C" strokeWidth="1.15" />
        </pattern>
        <pattern id="hatchPc" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="7" height="7" fill="#F8E6B4" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#D7B45A" strokeWidth="1.15" />
        </pattern>
        <pattern id="hatchSc" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="7" height="7" fill="#C9EEEF" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#6FCBCD" strokeWidth="1.15" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="980" height="640" fill="#FFFFFF" />
      <rect x="8" y="8" width="964" height="624" fill="none" stroke="#0B121A" strokeWidth="1.4" />
      <rect x="16" y="16" width="948" height="608" fill="none" stroke="#0B121A" strokeWidth="0.7" />
      {showGrid ? <rect x="16" y="16" width="724" height="608" fill="url(#sheetGrid)" /> : null}

      <g fontFamily="Geist, sans-serif" fontSize="9.5" fontWeight="600" fill="#0B121A" textAnchor="middle">
        {[
          { label: 'A', x: 108 },
          { label: 'B', x: 268 },
          { label: 'C', x: 428 },
          { label: 'D', x: 548 },
          { label: 'E', x: 708 },
        ].map((col) => (
          <g key={col.label}>
            <line x1={col.x} y1="62" x2={col.x} y2="492" stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="7 3 1.5 3" />
            <circle cx={col.x} cy="42" r="10" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.05" />
            <text x={col.x} y="45.5">{col.label}</text>
          </g>
        ))}
        {[
          { label: '1', y: 118 },
          { label: '2', y: 268 },
          { label: '3', y: 358 },
          { label: '4', y: 478 },
        ].map((row) => (
          <g key={row.label}>
            <line x1="62" y1={row.y} x2="724" y2={row.y} stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="7 3 1.5 3" />
            <circle cx="40" cy={row.y} r="10" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.05" />
            <text x="40" y={row.y + 3.5}>{row.label}</text>
          </g>
        ))}
      </g>

      <g stroke="#465463" strokeWidth="0.75" fontFamily="Geist, sans-serif" fontSize="8.5" fill="#465463" textAnchor="middle">
        <line x1="108" y1="68" x2="708" y2="68" />
        <rect x="372" y="61" width="52" height="12" fill="#FFFFFF" stroke="none" />
        <text x="398" y="70" stroke="none">148&apos;-0&quot;</text>
        <line x1="108" y1="84" x2="708" y2="84" />
        <line x1="104" y1="88" x2="112" y2="80" />
        <line x1="264" y1="88" x2="272" y2="80" />
        <line x1="424" y1="88" x2="432" y2="80" />
        <line x1="544" y1="88" x2="552" y2="80" />
        <line x1="704" y1="88" x2="712" y2="80" />
        <text x="188" y="80.5" stroke="none">42&apos;-0&quot;</text>
        <text x="348" y="80.5" stroke="none">36&apos;-0&quot;</text>
        <text x="488" y="80.5" stroke="none">38&apos;-0&quot;</text>
        <text x="628" y="80.5" stroke="none">32&apos;-0&quot;</text>
        <line x1="58" y1="118" x2="58" y2="478" />
        <text x="50" y="292" stroke="none" transform="rotate(-90 50 292)">68&apos;-0&quot;</text>
        <text x="72" y="200" stroke="none" transform="rotate(-90 72 200)">32&apos;-0&quot;</text>
        <text x="72" y="424" stroke="none" transform="rotate(-90 72 424)">36&apos;-0&quot;</text>
      </g>

      <rect
        {...zoneHandlers('EPX-1')}
        aria-label="EPX-1 Epoxy Coating, 24,800 SF"
        x="108"
        y="118"
        width="320"
        height="360"
        fill={fillFor('EPX-1')}
        fillOpacity={fillOpacity('EPX-1')}
        stroke={strokeFor('EPX-1', '#1F86CD')}
        strokeWidth={strokeWidth('EPX-1')}
        className="cursor-pointer"
      />
      <rect
        {...zoneHandlers('UC-1')}
        aria-label="UC-1 Urethane Cement, 11,400 SF"
        x="428"
        y="118"
        width="120"
        height="240"
        fill={fillFor('UC-1')}
        fillOpacity={fillOpacity('UC-1')}
        stroke={strokeFor('UC-1', '#E87045')}
        strokeWidth={strokeWidth('UC-1')}
        className="cursor-pointer"
      />
      <rect
        {...zoneHandlers('SC-1')}
        aria-label="SC-1 Sealed Concrete, 5,600 SF"
        x="428"
        y="358"
        width="120"
        height="120"
        fill={fillFor('SC-1')}
        fillOpacity={fillOpacity('SC-1')}
        stroke={strokeFor('SC-1', '#16BBBC')}
        strokeWidth={strokeWidth('SC-1')}
        className="cursor-pointer"
      />
      <path
        {...zoneHandlers('PC-1')}
        aria-label="PC-1 Polished Concrete, 6,200 SF"
        d="M 548 118 H 708 V 478 H 548 Z"
        fill={fillFor('PC-1')}
        fillOpacity={fillOpacity('PC-1')}
        stroke={strokeFor('PC-1', '#E7B643')}
        strokeWidth={strokeWidth('PC-1')}
        className="cursor-pointer"
      />

      <g fill="none" stroke="#9F7ED6" strokeWidth={activeCode === 'CB-1' ? 3.2 : 2} opacity={activeCode && activeCode !== 'CB-1' ? 0.35 : 0.95} pointerEvents="none">
        <rect x="114" y="124" width="308" height="348" />
        <rect x="434" y="124" width="108" height="228" />
        <rect x="434" y="364" width="108" height="108" />
        <rect x="554" y="124" width="148" height="348" />
      </g>
      <path
        {...zoneHandlers('CB-1')}
        aria-label="CB-1 Integral Cove Base, 1,180 LF"
        d="M 114 124 H 422 V 472 H 114 Z M 434 124 H 542 V 352 H 434 Z M 434 364 H 542 V 472 H 434 Z M 554 124 H 702 V 472 H 554 Z"
        fill="none"
        stroke="transparent"
        strokeWidth="10"
        className="cursor-pointer"
      />

      <g fill="none" stroke="#53BE70" strokeWidth={activeCode === 'JF-1' ? 2.4 : 1.5} strokeDasharray="7 4" opacity={activeCode && activeCode !== 'JF-1' ? 0.3 : 0.95} pointerEvents="none">
        <line x1="108" y1="268" x2="428" y2="268" />
        <line x1="108" y1="358" x2="428" y2="358" />
        <line x1="268" y1="118" x2="268" y2="478" />
        <line x1="428" y1="238" x2="548" y2="238" />
        <line x1="548" y1="268" x2="708" y2="268" />
        <line x1="628" y1="118" x2="628" y2="478" />
      </g>
      <g fill="#1E293B" pointerEvents="none">
        <rect x="262" y="262" width="12" height="12" />
        <rect x="262" y="352" width="12" height="12" />
        <rect x="102" y="262" width="12" height="12" />
        <rect x="422" y="262" width="12" height="12" />
      </g>
      <path
        {...zoneHandlers('JF-1')}
        aria-label="JF-1 Polyurea Joint Fill, 1,940 LF"
        d="M 108 268 H 428 M 108 358 H 428 M 268 118 V 478 M 428 238 H 548 M 548 268 H 708 M 628 118 V 478"
        fill="none"
        stroke="transparent"
        strokeWidth="12"
        className="cursor-pointer"
      />

      <g fill="none" stroke="#334155" strokeWidth="0.8" opacity="0.7" pointerEvents="none">
        <rect x="128" y="142" width="54" height="28" strokeDasharray="3 2" />
        <rect x="196" y="142" width="54" height="28" strokeDasharray="3 2" />
        <line x1="168" y1="300" x2="168" y2="390" strokeWidth="3" stroke="#94A3B8" />
        <line x1="318" y1="300" x2="318" y2="390" strokeWidth="3" stroke="#94A3B8" />
        <line x1="456" y1="188" x2="520" y2="188" strokeWidth="2.4" stroke="#C2410C" />
        <line x1="456" y1="286" x2="520" y2="286" strokeWidth="2.4" stroke="#C2410C" />
        <path d="M 560 300 H 620 V 360 H 560 Z" />
        <path d="M 640 300 H 696 V 348 H 640 Z" />
        <path d="M 560 372 H 604 V 430 H 560 Z" />
        <path d="M 616 372 H 696 V 456 H 616 Z" />
        <path d="M 640 348 V 372" />
        <path d="M 604 400 H 616" />
        <circle cx="676" cy="404" r="7" />
        <circle cx="676" cy="428" r="7" />
      </g>

      <g fill="none" stroke="#0B121A" strokeLinecap="square" pointerEvents="none">
        <path d="M 108 118 H 708 V 478 H 108 Z" strokeWidth="3.4" />
        <path d="M 104 114 H 712 V 482 H 104 Z" strokeWidth="0.8" />
        <line x1="428" y1="118" x2="428" y2="478" strokeWidth="2.2" />
        <line x1="548" y1="118" x2="548" y2="478" strokeWidth="2.2" />
        <line x1="428" y1="358" x2="548" y2="358" strokeWidth="2" />
        <path d="M 96 478 H 128 V 508 H 96 Z" strokeWidth="1.2" />
        <line x1="100" y1="484" x2="124" y2="484" />
        <line x1="100" y1="490" x2="124" y2="490" />
        <line x1="100" y1="496" x2="124" y2="496" />
        <line x1="100" y1="502" x2="124" y2="502" />
      </g>

      <g fill="#0B121A" pointerEvents="none">
        {[104, 264, 424, 544, 704].map((cx) => (
          <g key={cx}>
            <rect x={cx} y="114" width="8" height="8" />
            <rect x={cx} y="474" width="8" height="8" />
          </g>
        ))}
        <rect x="424" y="264" width="8" height="8" />
        <rect x="424" y="354" width="8" height="8" />
      </g>

      <g fill="none" stroke="#0B121A" strokeWidth="0.9" pointerEvents="none">
        <path d="M 400 268 A 22 22 0 0 1 422 246" />
        <path d="M 548 330 A 20 20 0 0 0 568 350" />
        <path d="M 620 300 A 16 16 0 0 1 636 316" />
      </g>

      {showNotes ? (
        <g fontFamily="Geist, sans-serif" fill="#0B121A" pointerEvents="none">
          {[
            { x: 188, y: 286, w: 128, title: 'EPX-1 · 24,800 SF', sub: '101 PACKAGING + BAY', code: 'EPX-1' },
            { x: 436, y: 214, w: 104, title: 'UC-1 · 11,400 SF', sub: '104 WASHDOWN + COLD', code: 'UC-1' },
            { x: 572, y: 168, w: 112, title: 'PC-1 · 6,200 SF', sub: '107 SHOWROOM + LOBBY', code: 'PC-1' },
            { x: 436, y: 392, w: 104, title: 'SC-1 · 5,600 SF', sub: '106 DRY STORAGE', code: 'SC-1' },
          ].map((tag) => (
            <g key={tag.title}>
              <rect
                x={tag.x}
                y={tag.y}
                width={tag.w}
                height="30"
                rx="2"
                fill="#FFFFFF"
                fillOpacity="0.95"
                stroke={activeCode === tag.code ? '#0071B6' : '#0B121A'}
                strokeWidth="0.9"
              />
              <text x={tag.x + tag.w / 2} y={tag.y + 12} textAnchor="middle" fontSize="9" fontWeight="600">{tag.title}</text>
              <text x={tag.x + tag.w / 2} y={tag.y + 23} textAnchor="middle" fontSize="7.4" fill="#465463">{tag.sub}</text>
            </g>
          ))}
          <g
            {...zoneHandlers('CB-1')}
            className="cursor-pointer"
            pointerEvents="all"
          >
            <rect x="156" y="492" width="118" height="32" rx="3" fill="#F3EEFB" stroke="#9F7ED6" strokeWidth={activeCode === 'CB-1' ? 1.8 : 1} />
            <text x="215" y="505" textAnchor="middle" fontSize="9" fontWeight="600">CB-1 · 1,180 LF</text>
            <text x="215" y="517" textAnchor="middle" fontSize="7.4" fill="#465463">105 6&quot; COVE BASE</text>
          </g>
          <g
            {...zoneHandlers('JF-1')}
            className="cursor-pointer"
            pointerEvents="all"
          >
            <rect x="292" y="492" width="128" height="32" rx="3" fill="#EAF8EE" stroke="#53BE70" strokeWidth={activeCode === 'JF-1' ? 1.8 : 1} />
            <text x="356" y="505" textAnchor="middle" fontSize="9" fontWeight="600">JF-1 · 1,940 LF</text>
            <text x="356" y="517" textAnchor="middle" fontSize="7.4" fill="#465463">110 CONTROL JOINTS</text>
          </g>
        </g>
      ) : null}

      <g transform="translate(108, 556)">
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

      <g transform="translate(690, 568)">
        <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#0B121A" strokeWidth="1.1" />
        <polygon points="0,-10 4,3 0,0.5 -4,3" fill="#0071B6" />
        <text x="0" y="11" textAnchor="middle" fontFamily="Geist, sans-serif" fontSize="7.5" fontWeight="600" fill="#0B121A">N</text>
      </g>

      <g fontFamily="Geist, sans-serif">
        <rect x="736" y="16" width="228" height="608" fill="#F8FAFD" stroke="#0B121A" strokeWidth="1" />
        <text x="748" y="38" fontSize="11" fontWeight="700" fill="#0B121A">GENERAL NOTES</text>
        <line x1="736" y1="46" x2="964" y2="46" stroke="#0B121A" strokeWidth="0.75" />
        <g fontSize="8.4" fill="#465463">
          <text x="748" y="64">1. VERIFY SLAB MOISTURE</text>
          <text x="748" y="76">PER ASTM F2170 / MVE.</text>
          <text x="748" y="96">2. SHOT-BLAST CSP 3–4</text>
          <text x="748" y="108">BEFORE EPX &amp; UC.</text>
          <text x="748" y="128">3. INCLUDE 6&quot; CANT COVE IN</text>
          <text x="748" y="140">WASHDOWN ROOMS.</text>
          <text x="748" y="160">4. POLYUREA JOINT FILL AT</text>
          <text x="748" y="172">SAW-CUT JOINTS.</text>
        </g>
        <line x1="736" y1="190" x2="964" y2="190" stroke="#0B121A" strokeWidth="0.85" />
        <text x="748" y="208" fontSize="11" fontWeight="700" fill="#0B121A">REVISIONS</text>
        <line x1="736" y1="216" x2="964" y2="216" stroke="#0B121A" strokeWidth="0.75" />
        <g fontSize="9" fill="#465463">
          <text x="748" y="234">01  12/19  ISSUED FOR BID</text>
          <text x="748" y="250" fill="#0071B6" fontWeight="600">02  12/26  ADDENDUM 01</text>
        </g>
        <line x1="736" y1="268" x2="964" y2="268" stroke="#0B121A" strokeWidth="0.85" />
        <text x="748" y="286" fontSize="11" fontWeight="700" fill="#0B121A">COATINGS TAKEOFF</text>
        <line x1="736" y1="294" x2="964" y2="294" stroke="#0B121A" strokeWidth="0.75" />
        <text x="748" y="314" fontSize="9" fill="#465463">COATED AREA:</text>
        <text x="748" y="330" fontSize="13" fontWeight="700" fill="#0B121A">{TOTAL_TAKEOFF_SF.toLocaleString()} SF</text>
        <text x="748" y="350" fontSize="9" fill="#465463">COVE + JOINTS:</text>
        <text x="748" y="366" fontSize="13" fontWeight="700" fill="#0B121A">{TOTAL_TAKEOFF_LF.toLocaleString()} LF</text>
        <line x1="736" y1="384" x2="964" y2="384" stroke="#0B121A" strokeWidth="0.85" />
        <text x="748" y="402" fontSize="8.5" fill="#465463">PROJECT</text>
        <text x="748" y="418" fontSize="11" fontWeight="700" fill="#0B121A">VALLEY COLD STORAGE</text>
        <text x="748" y="434" fontSize="9" fill="#465463">SACRAMENTO, CA</text>
        <line x1="736" y1="450" x2="964" y2="450" stroke="#0B121A" strokeWidth="0.75" />
        <text x="748" y="468" fontSize="9" fill="#465463">SCALE: {scaleLabel}</text>
        <text x="748" y="484" fontSize="9" fill="#465463">BY: {BRAND.name.toUpperCase()}</text>
        <text x="748" y="500" fontSize="9" fill="#465463">CHECKED: J.R.</text>
        <text x="748" y="516" fontSize="9" fill="#465463">DATE: 12/26/26</text>
        <rect x="736" y="536" width="228" height="88" fill="#07101A" />
        <text x="850" y="560" textAnchor="middle" fontSize="8.5" fill="#A1B0BD">PROJECT CODE: 260001</text>
        <text x="850" y="590" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">CA FLOOR COATINGS</text>
      </g>
    </svg>
  );
}
