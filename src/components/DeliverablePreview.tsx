import { useEffect, useState } from 'react';
import {
  FileSpreadsheet,
  FileText,
  Mail,
  Maximize2,
  Paperclip,
  Users,
  X,
} from 'lucide-react';
import {
  GC_PLAN_HOLDERS,
  TAKEOFF_ZONES,
  TOTAL_TAKEOFF_LF,
  TOTAL_TAKEOFF_SF,
} from '../data/planpantherData';
import { useBodyScrollLock } from '../hooks/use-body-scroll-lock';

type DeliverableTab = 'cutsheet' | 'plan' | 'bidders';

const TABS: {
  id: DeliverableTab;
  label: string;
  filename: string;
  size: string;
  icon: typeof FileText;
}[] = [
  {
    id: 'cutsheet',
    label: 'Spec Cutsheet Summary',
    filename: 'Meridian_MOB_Div09_Cutsheet.pdf',
    size: '420 KB',
    icon: FileText,
  },
  {
    id: 'plan',
    label: 'Color-Coded Takeoff Plan',
    filename: 'Sheet_A109_Floor_Takeoff_Markup.pdf',
    size: '2.8 MB',
    icon: FileSpreadsheet,
  },
  {
    id: 'bidders',
    label: 'Verified GC Plan Holders',
    filename: 'Meridian_MOB_GC_Bidders.xlsx',
    size: '96 KB',
    icon: Users,
  },
];

function DeliverableDocument({
  tab,
  expanded = false,
}: {
  tab: DeliverableTab;
  expanded?: boolean;
}) {
  if (tab === 'cutsheet') {
    return (
      <div className={`bg-[#FFFFFF] text-[#18181B] ${expanded ? 'p-4 sm:p-10' : 'p-4 sm:p-6'}`}>
        {/* Document Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 border-b-2 border-[#0074C8]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.1em] text-[#0074C8]">
              PLANPANTHER · DIVISION 09 SPECIFICATION CUTSHEET
            </p>
            <h4 className="mt-1 font-display text-[17px] sm:text-[20px] font-semibold text-[#18181B]">
              Meridian Medical Office Building — Tenant Build-Out
            </h4>
            <p className="mt-0.5 text-[13px] sm:text-[14px] text-[#52525B]">
              Pleasanton, CA · Bid Due: Thu, Oct 24 at 2:00 PM PT · Addenda Reviewed: #1 &amp; #2
            </p>
          </div>
          <div className="text-left sm:text-right font-mono tabular-nums text-[12.5px]">
            <p className="font-semibold text-[#18181B]">
              TOTAL: {TOTAL_TAKEOFF_SF.toLocaleString()} SF
            </p>
            <p className="text-[#52525B]">
              PERIMETER: {TOTAL_TAKEOFF_LF.toLocaleString()} LF
            </p>
          </div>
        </div>

        {/* Spec Table */}
        <p className="mt-3 sm:hidden text-[12px] text-[#52525B]">
          Swipe table sideways to view all specification columns
        </p>
        <div className="mt-2 sm:mt-5 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[580px] text-left border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-[#E4E0D8] bg-[#FAF9F6] font-mono text-[11px] text-[#52525B]">
                <th className="py-2.5 px-3 font-medium">CODE</th>
                <th className="py-2.5 px-3 font-medium">CSI SEC</th>
                <th className="py-2.5 px-3 font-medium">SPECIFIED PRODUCT / BASIS OF DESIGN</th>
                <th className="py-2.5 px-3 font-medium text-right">NET SF</th>
                <th className="py-2.5 px-3 font-medium text-right">BASE LF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E0D8]">
              {TAKEOFF_ZONES.map((zone) => (
                <tr key={zone.id}>
                  <td className="py-2.5 px-3 font-mono font-semibold text-[#18181B] whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                        style={{ backgroundColor: zone.fillHex }}
                        aria-hidden="true"
                      />
                      {zone.code}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono tabular-nums text-[#52525B] whitespace-nowrap">
                    {zone.csiSection}
                  </td>
                  <td className="py-2.5 px-3 text-[#18181B]">
                    <span className="font-medium">{zone.manufacturer}</span>
                    <span className="block text-[12px] text-[#52525B] mt-0.5">
                      {zone.baseSpec}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#18181B] whitespace-nowrap">
                    {zone.areaSf.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#52525B] whitespace-nowrap">
                    {zone.baseLf.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Critical Estimator Notes */}
        <div className="mt-5 pt-4 border-t border-[#E4E0D8] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
          <div>
            <p className="text-[11px] font-semibold text-[#18181B] tracking-[0.06em]">
              SUBSTRATE &amp; MOISTURE REQUIREMENTS
            </p>
            <p className="mt-1 text-[#52525B] leading-relaxed">
              ASTM F2170 RH testing required prior to resilient &amp; terrazzo installation.
              Mitigation primer specified in Lobby 201 where slab readings exceed 80% RH.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#18181B] tracking-[0.06em]">
              ATTIC STOCK &amp; EXCLUSIONS FLAGGED
            </p>
            <p className="mt-1 text-[#52525B] leading-relaxed">
              5% boxed attic stock required for CPT-02 and LVT-04. Demo of existing Level 2
              VCT is carried by GC under Section 02 41 19; floor prep skim coat by Div 09.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'plan') {
    return (
      <div className={`bg-[#FFFFFF] text-[#18181B] ${expanded ? 'p-4 sm:p-10' : 'p-4 sm:p-6'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E0D8]">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#0074C8]">
              COLOR-CODED TAKEOFF PLAN · SHEET A-109
            </p>
            <p className="text-[13px] text-[#52525B] mt-0.5">
              Bluebeam-calibrated polygon markups · Net room measurements + linear base perimeter
            </p>
          </div>
          <span className="font-mono tabular-nums text-[12px] font-medium text-[#18181B]">
            1/8&quot; = 1&apos;-0&quot; · ARCH D (24&quot;×36&quot;)
          </span>
        </div>

        {/* High-detail Vector Blueprint Preview */}
        <div className="mt-4 border border-[#E4E0D8] rounded-[6px] bg-[#FCFBF9] p-3">
          <svg
            viewBox="0 0 820 390"
            className="w-full h-auto block"
            role="img"
            aria-label="Color-coded floor finish takeoff markup on architectural Sheet A-109"
          >
            <rect x="0" y="0" width="820" height="390" fill="#FFFFFF" />
            {/* Left Blueprint Floorplan Area */}
            <g transform="translate(18, 16)">
              <rect x="0" y="0" width="584" height="358" fill="#FCFBF9" stroke="#18181B" strokeWidth="1.5" />
              {/* Zones */}
              <rect x="20" y="20" width="270" height="114" fill="#2563EB" fillOpacity="0.22" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="155" y="72" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#1D4ED8">
                CPT-02 · 19,210 SF
              </text>
              <text x="155" y="88" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#3F3F46">
                OPEN OFFICE NORTH
              </text>

              <rect x="298" y="20" width="136" height="114" fill="#B45309" fillOpacity="0.22" stroke="#92400E" strokeWidth="1.5" />
              <text x="366" y="72" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#92400E">
                WD-01 · 9,140 SF
              </text>
              <text x="366" y="88" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#3F3F46">
                BOARDROOM
              </text>

              <rect x="442" y="20" width="122" height="114" fill="#7C3AED" fillOpacity="0.22" stroke="#6D28D9" strokeWidth="1.5" />
              <text x="503" y="72" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#6D28D9">
                SV-03 · 7,848 SF
              </text>
              <text x="503" y="88" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#3F3F46">
                CLINICAL LAB
              </text>

              {/* Corridor */}
              <rect x="20" y="142" width="544" height="44" fill="#0F766E" fillOpacity="0.22" stroke="#115E59" strokeWidth="1.5" />
              <text x="292" y="168" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#115E59">
                LVT-04 · MAIN CORRIDOR &amp; CIRCULATION (9,840 SF / 1,340 LF BASE)
              </text>

              {/* Bottom Left Terrazzo */}
              <rect x="20" y="194" width="218" height="144" fill="#0074C8" fillOpacity="0.24" stroke="#005696" strokeWidth="1.5" />
              <text x="129" y="262" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#005696">
                TRZ-01 · 18,420 SF
              </text>
              <text x="129" y="278" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#3F3F46">
                LOBBY &amp; ATRIUM · 1,140 LF ZINC
              </text>

              {/* Bottom Center Core */}
              <rect x="246" y="194" width="110" height="144" fill="#475569" fillOpacity="0.22" stroke="#334155" strokeWidth="1.5" />
              <text x="301" y="262" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#334155">
                PCT-01
              </text>
              <text x="301" y="278" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#3F3F46">
                4,360 SF CORE
              </text>

              {/* Bottom Right South Suites & Cafe */}
              <rect x="364" y="194" width="200" height="68" fill="#2563EB" fillOpacity="0.22" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="464" y="232" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#1D4ED8">
                CPT-02 · 7,640 SF SOUTH
              </text>

              <rect x="364" y="270" width="200" height="68" fill="#0F766E" fillOpacity="0.22" stroke="#115E59" strokeWidth="1.5" />
              <text x="464" y="308" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#115E59">
                LVT-04 · 4,780 SF CAFÉ
              </text>
            </g>

            {/* Right Architectural Title Block & Legend */}
            <g transform="translate(616, 16)">
              <rect x="0" y="0" width="186" height="358" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
              <rect x="0" y="0" width="186" height="36" fill="#0B131E" />
              <text x="12" y="22" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#FFFFFF">
                FINISH LEGEND · A-109
              </text>

              {TAKEOFF_ZONES.map((zone, idx) => (
                <g key={zone.id} transform={`translate(12, ${52 + idx * 36})`}>
                  <rect x="0" y="0" width="14" height="14" fill={zone.fillHex} fillOpacity="0.4" stroke={zone.strokeHex} strokeWidth="1.2" />
                  <text x="22" y="10" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#18181B">
                    {zone.code}
                  </text>
                  <text x="162" y="10" textAnchor="end" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#18181B">
                    {zone.areaSf.toLocaleString()} SF
                  </text>
                  <text x="22" y="23" fontSize="8.5" fontFamily="Inter, sans-serif" fill="#52525B">
                    {zone.name} · {zone.baseLf.toLocaleString()} LF
                  </text>
                </g>
              ))}

              <line x1="0" y1="274" x2="186" y2="274" stroke="#18181B" strokeWidth="1" />
              <text x="12" y="294" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#52525B">
                TOTAL MEASURED AREA
              </text>
              <text x="12" y="314" fontSize="15" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#0074C8">
                {TOTAL_TAKEOFF_SF.toLocaleString()} SF
              </text>
              <line x1="0" y1="326" x2="186" y2="326" stroke="#E4E0D8" strokeWidth="1" />
              <text x="12" y="346" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#52525B">
                CHECKED BY: PLANPANTHER EST.
              </text>
            </g>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-[#FFFFFF] text-[#18181B] ${expanded ? 'p-4 sm:p-10' : 'p-4 sm:p-6'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#0074C8]">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0074C8]">
            VERIFIED GENERAL CONTRACTOR PLAN HOLDERS
          </p>
          <h4 className="mt-1 font-display text-[17px] sm:text-[19px] font-bold text-[#18181B]">
            6 Active Bidding GCs Confirmed for Meridian Medical Office
          </h4>
        </div>
        <span className="text-[13px] text-[#52525B]">
          Verified via direct estimator outreach
        </span>
      </div>

      <p className="mt-3 sm:hidden text-[12px] text-[#52525B]">
        Swipe table sideways to view phone &amp; bid emails
      </p>
      <div className="mt-2 sm:mt-5 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[620px] text-left border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-[#E4E0D8] bg-[#FAF9F6] font-mono text-[11px] text-[#52525B]">
              <th className="py-2.5 px-3 font-medium">GENERAL CONTRACTOR</th>
              <th className="py-2.5 px-3 font-medium">LEAD ESTIMATOR</th>
              <th className="py-2.5 px-3 font-medium">DIRECT PHONE</th>
              <th className="py-2.5 px-3 font-medium">BID DESK EMAIL</th>
              <th className="py-2.5 px-3 font-medium">STATUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E0D8]">
            {GC_PLAN_HOLDERS.map((gc) => (
              <tr key={gc.company} className="hover:bg-[#FAF9F6]">
                <td className="py-3 px-3">
                  <span className="font-semibold text-[#18181B] block">{gc.company}</span>
                  <span className="text-[12px] text-[#52525B]">{gc.office}</span>
                </td>
                <td className="py-3 px-3 text-[#18181B] whitespace-nowrap">{gc.estimator}</td>
                <td className="py-3 px-3 font-mono tabular-nums text-[#18181B] whitespace-nowrap">
                  {gc.phone}
                </td>
                <td className="py-3 px-3 font-mono text-[12px] text-[#0074C8] whitespace-nowrap">
                  {gc.email}
                </td>
                <td className="py-3 px-3 font-mono text-[11px] font-medium text-[#18181B] whitespace-nowrap">
                  {gc.bidStatus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DeliverablePreview() {
  const [activeTab, setActiveTab] = useState<DeliverableTab>('cutsheet');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useBodyScrollLock(lightboxOpen);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section
      id="deliverables"
      className="py-14 sm:py-20 lg:py-24 bg-[#F7F5F0] border-b border-[#E4E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-[700px] mb-8 sm:mb-12">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.12em] text-[#0074C8] mb-3">
            REAL DELIVERABLE PREVIEW · READY TO PRICE
          </p>
          <h2 className="font-display text-[30px] sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18181B]">
            See exactly what lands in your inbox.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-base sm:text-lg leading-[1.6] font-normal text-[#52525B]">
            No clunky portals to learn. Every qualified commercial bid arrives as a clean
            email package with three ready-to-use attachments—tap any tab or expand
            full-screen to inspect.
          </p>
        </div>

        {/* Desktop Gmail-Style Inbox Frame */}
        <div className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] overflow-hidden">
          {/* Inbox Toolbar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#FAF9F6] border-b border-[#E4E0D8] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 text-[14px] sm:text-[15px] text-[#52525B]">
              <Mail className="w-4 h-4 text-[#0074C8] shrink-0" aria-hidden="true" />
              <span className="font-medium text-[#18181B]">Inbox</span>
              <span aria-hidden="true">/</span>
              <span className="truncate">PlanPanther Bid Packages</span>
            </div>
            <div className="tabular-nums text-[13px] sm:text-[14px] text-[#52525B]">
              Tue, Oct 15 · 7:42 AM PT
            </div>
          </div>

          {/* Email Header & Brief Body */}
          <div className="px-4 sm:px-7 py-5 sm:py-6 border-b border-[#E4E0D8]">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 sm:gap-3">
              <div>
                <h3 className="font-display text-[18px] sm:text-xl font-semibold text-foreground leading-snug">
                  Bid Package: Meridian Medical Office Building — {TOTAL_TAKEOFF_SF.toLocaleString()} SF Division 09 Takeoff
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] sm:text-[15px] text-muted-foreground">
                  <span className="break-all sm:break-normal">
                    <strong className="font-medium text-foreground">PlanPanther Estimating</strong>{' '}
                    &lt;estimating@planpanther.pro&gt;
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span>To: Estimating Team</span>
                </div>
              </div>
              <div className="tabular-nums text-[13px] sm:text-[14px] text-muted-foreground shrink-0">
                3 attachments · 3.3 MB
              </div>
            </div>

            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-muted-foreground max-w-[840px]">
              Morning team — Attached is your complete Division 09 package for Meridian
              Medical Office Building (Pleasanton, CA, bids due Thu Oct 24 @ 2:00 PM). Scope
              includes {TOTAL_TAKEOFF_SF.toLocaleString()} SF across terrazzo, carpet tile, white oak, LVT, homogeneous
              sheet vinyl with flash cove, and porcelain restrooms, plus {GC_PLAN_HOLDERS.length} confirmed GC
              bidders below.
            </p>

            {/* 3 Clickable Attachment Tabs */}
            <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#E4E0D8] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Email deliverable attachments"
                className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5"
              >
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[44px] inline-flex items-center justify-start sm:justify-center gap-2 px-4 py-2.5 rounded-md text-[14px] sm:text-[15px] font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#0074C8] border-[#0074C8] text-white'
                          : 'bg-[#FAF9F6] border-[#E4E0D8] text-[#18181B] hover:border-[#0074C8]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#0074C8]'}`}
                        aria-hidden="true"
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E4E0D8] hover:border-[#0074C8] bg-[#FFFFFF] text-[#18181B] text-[14px] sm:text-[15px] font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-4 h-4 text-[#0074C8]" aria-hidden="true" />
                Inspect full document
              </button>
            </div>
          </div>

          {/* Attachment Viewer Frame (Click-to-Zoom enabled) */}
          <div className="bg-[#F7F5F0] p-3 sm:p-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-[14px] text-[#52525B]">
              <span className="inline-flex items-center gap-2 min-w-0 truncate">
                <Paperclip className="w-4 h-4 text-[#0074C8] shrink-0" aria-hidden="true" />
                <span className="truncate">{currentTabMeta.filename} · {currentTabMeta.size}</span>
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="text-[#0074C8] font-medium hover:underline cursor-pointer shrink-0"
              >
                Tap to zoom ↗
              </button>
            </div>

            <div
              onClick={() => setLightboxOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxOpen(true);
                }
              }}
              aria-label={`Open full-screen preview of ${currentTabMeta.label}`}
              className="border border-[#E4E0D8] rounded-[6px] overflow-hidden cursor-zoom-in hover:border-[#0074C8] transition-colors duration-150"
            >
              <DeliverableDocument tab={activeTab} />
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Zoom Full-Screen Document Lightbox (Solid Scrim, Zero Blur) */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B131E]/80 flex items-center justify-center p-2 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={currentTabMeta.label}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-[8px] w-full max-w-[1040px] max-h-[94vh] sm:max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="px-3 sm:px-5 py-3 bg-[#FAF9F6] border-b border-[#E4E0D8] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-[6px] text-[12px] sm:text-[13px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0074C8] border-[#0074C8] text-white'
                          : 'bg-[#FFFFFF] border-[#E4E0D8] text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close document preview"
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-[#18181B] hover:bg-[#E4E0D8]/50 rounded-[6px] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                Close
              </button>
            </div>

            {/* Scrollable Expanded Document */}
            <div className="overflow-y-auto flex-1 bg-[#FFFFFF]">
              <DeliverableDocument tab={activeTab} expanded />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
