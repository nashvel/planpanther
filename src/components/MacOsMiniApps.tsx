import { useState } from 'react';
import { TOTAL_TAKEOFF_LF, TOTAL_TAKEOFF_SF } from '../data/planpantherData';
import { BRAND } from '../config/brand';

export type MacAppId = 'planpanther' | 'finder' | 'messages' | 'mail' | 'calendar' | 'notes';

interface MacOsMiniAppBodyProps {
  app: Exclude<MacAppId, 'planpanther'>;
  onOpenTakeoff: () => void;
}

interface FinderFile {
  name: string;
  modified: string;
  size: string;
  kind: string;
  tag: string;
  folder: 'package' | 'bids' | 'downloads';
}

const FINDER_FILES: FinderFile[] = [
  { name: '260001_Measured_Plans.pdf', modified: 'Today, 9:38 AM', size: '4.2 MB', kind: 'PDF Document', tag: '#1F86CD', folder: 'package' },
  { name: '260001_Coatings_Report.pdf', modified: 'Today, 9:35 AM', size: '1.1 MB', kind: 'PDF Report', tag: '#16BBBC', folder: 'package' },
  { name: '260001_Spec_Summary.pdf', modified: 'Today, 9:32 AM', size: '640 KB', kind: 'PDF Summary', tag: '#E7B643', folder: 'package' },
  { name: '260001_Bidder_List.csv', modified: 'Yesterday, 4:18 PM', size: '46 KB', kind: 'CSV Contacts', tag: '#9F7ED6', folder: 'package' },
  { name: '260001_Addendum_01_MVE.pdf', modified: 'Yesterday, 2:05 PM', size: '842 KB', kind: 'PDF Document', tag: '#E87045', folder: 'package' },
  { name: '260001_Cove_Joint_Schedule.xlsx', modified: 'Dec 26, 11:20 AM', size: '214 KB', kind: 'Excel Workbook', tag: '#53BE70', folder: 'package' },
  { name: '260001_Combined_Package.pdf', modified: 'Today, 9:40 AM', size: '8.4 MB', kind: 'Combined PDF', tag: '#0071B6', folder: 'package' },
  { name: '260002_TriValley_Brewery_UC.pdf', modified: 'Today, 8:50 AM', size: '5.4 MB', kind: 'PDF Document', tag: '#1F86CD', folder: 'bids' },
  { name: '260004_Inland_Logistics_PC.xlsx', modified: 'Yesterday, 5:12 PM', size: '412 KB', kind: 'Excel Workbook', tag: '#16BBBC', folder: 'bids' },
  { name: '260005_Bay_Biotech_Epoxy.pdf', modified: 'Dec 25, 1:15 PM', size: '3.6 MB', kind: 'PDF Document', tag: '#E7B643', folder: 'bids' },
  { name: '260001_Original_Documents.zip', modified: 'Today, 9:40 AM', size: '24.8 MB', kind: 'ZIP Archive', tag: '#0071B6', folder: 'downloads' },
  { name: 'CSI_09_67_23_Coatings_Notes.pdf', modified: 'Dec 24, 10:05 AM', size: '620 KB', kind: 'PDF Document', tag: '#9F7ED6', folder: 'downloads' },
];

function MacSidebarIcon({
  kind,
  active = false,
}: {
  kind: 'star' | 'folder' | 'home' | 'desktop' | 'doc' | 'download';
  active?: boolean;
}) {
  const stroke = active ? '#FFFFFF' : '#0088FF';
  if (kind === 'star') {
    return (
      <svg viewBox="0 0 16 16" className="size-3 shrink-0" aria-hidden="true">
        <path
          d="M8 1.6l1.95 3.95 4.35.63-3.15 3.07.74 4.34L8 11.54l-3.89 2.05.74-4.34L1.7 6.18l4.35-.63L8 1.6Z"
          fill="#FACC15"
        />
      </svg>
    );
  }
  if (kind === 'home') {
    return (
      <svg viewBox="0 0 16 16" className="size-3 shrink-0" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <path d="M2.5 7.2L8 2.6l5.5 4.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.2 6.5v6.2h7.6V6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'desktop') {
    return (
      <svg viewBox="0 0 16 16" className="size-3 shrink-0" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <rect x="2" y="3" width="12" height="8.5" rx="1.4" />
        <path d="M5.5 13.5h5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'doc') {
    return (
      <svg viewBox="0 0 16 16" className="size-3 shrink-0" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <path d="M4 2.2h5.2L12.5 5.5v8.3H4V2.2Z" strokeLinejoin="round" />
        <path d="M9 2.4v3.3h3.3" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'download') {
    return (
      <svg viewBox="0 0 16 16" className="size-3 shrink-0" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <circle cx="8" cy="8" r="5.8" />
        <path d="M8 5.2v5.4m0 0-2-2m2 2 2-2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className="size-3 shrink-0" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
      <path d="M2 4.4A1.2 1.2 0 0 1 3.2 3.2h3.1l1.2 1.4h5.3A1.2 1.2 0 0 1 14 5.8v6.2a1.2 1.2 0 0 1-1.2 1.2H3.2A1.2 1.2 0 0 1 2 12V4.4Z" strokeLinejoin="round" />
    </svg>
  );
}

function TreeChevron({ open = false, active = false }: { open?: boolean; active?: boolean }) {
  return (
    <svg
      viewBox="0 0 10 10"
      className={`size-2 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`}
      fill="none"
      stroke={active ? 'rgba(255,255,255,0.85)' : '#7B8A9C'}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 2L6.5 5L3.5 8" />
    </svg>
  );
}

export function MacOsMiniAppBody({ app, onOpenTakeoff }: MacOsMiniAppBodyProps) {
  const [activeFolder, setActiveFolder] = useState<'package' | 'bids' | 'downloads'>('package');
  const [selectedFileName, setSelectedFileName] = useState('260001_Measured_Plans.pdf');
  const [searchQuery, setSearchQuery] = useState('');
  const [chatSent, setChatSent] = useState(false);
  const [noteText, setNoteText] = useState(
    'Project 260001 — Valley Cold Storage (Sacramento, CA)\n• Confirm ASTM F2170 moisture barrier under EPX-1\n• Include 6" integral urethane cant cove in Washdown 104\n• Price polyurea joint fill (1,460 LF) + submit by Jan 11'
  );

  if (app === 'finder') {
    const visibleFiles = FINDER_FILES.filter((f) => {
      const matchesFolder = searchQuery.trim() ? true : f.folder === activeFolder;
      const matchesSearch =
        !searchQuery.trim() ||
        f.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        f.kind.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesFolder && matchesSearch;
    });
    const selectedFile =
      visibleFiles.find((f) => f.name === selectedFileName) ?? visibleFiles[0] ?? null;
    const folderTitle =
      activeFolder === 'package'
        ? '260001 Package'
        : activeFolder === 'bids'
          ? 'My Projects'
          : 'Downloads';

    return (
      <div className="flex-1 min-h-0 flex flex-col bg-card text-foreground overflow-hidden">
        <div className="flex-1 min-h-0 grid grid-cols-12">
          {/* Authentic Translucent macOS Finder Tree Sidebar */}
          <aside
            className="col-span-3 border-r border-black/10 px-1.5 py-2 flex flex-col gap-0.5 text-[9.5px] overflow-y-auto glass-scroll select-none"
            style={{
              background: 'linear-gradient(180deg, #E8F4FE 0%, #DFF0FD 100%)',
            }}
          >
            {/* Favorites Group */}
            <div className="px-1 py-0.5 flex items-center gap-1 text-[#64748B] font-medium">
              <TreeChevron open />
              <MacSidebarIcon kind="star" />
              <span>Favorites</span>
            </div>

            <div className="pl-2.5 flex flex-col gap-0.5">
              <div className="px-1 py-0.5 flex items-center gap-1 text-[#1E293B]">
                <TreeChevron open />
                <MacSidebarIcon kind="folder" />
                <span className="truncate">Estimating</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveFolder('bids');
                  setSearchQuery('');
                }}
                className={`w-full pl-4 pr-1.5 py-0.5 rounded-[5px] flex items-center justify-between gap-1 text-left transition-colors cursor-pointer ${
                  activeFolder === 'bids'
                    ? 'bg-[#00A2FF] text-white font-semibold'
                    : 'text-[#1E293B] hover:bg-black/5'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <MacSidebarIcon kind="folder" active={activeFolder === 'bids'} />
                  <span className="truncate">Active Bids</span>
                </span>
              </button>
            </div>

            {/* Home Group */}
            <div className="mt-1 px-1 py-0.5 flex items-center gap-1 text-[#1E293B] font-medium">
              <TreeChevron open />
              <MacSidebarIcon kind="home" />
              <span>Home</span>
            </div>

            <div className="pl-3 flex flex-col gap-0.5 text-[#1E293B]">
              <div className="pl-3 pr-1.5 py-0.5 flex items-center gap-1.5">
                <MacSidebarIcon kind="desktop" />
                <span className="truncate">Desktop</span>
              </div>

              <div className="px-1 py-0.5 flex items-center justify-between gap-1">
                <span className="flex items-center gap-1 truncate">
                  <TreeChevron open />
                  <MacSidebarIcon kind="doc" />
                  <span className="truncate">Documents</span>
                </span>
                <span className="size-1.5 rounded-full bg-[#FF453A] shrink-0" />
              </div>

              <div className="pl-3 flex flex-col gap-0.5">
                <div className="px-1 py-0.5 flex items-center justify-between gap-1">
                  <span className="flex items-center gap-1 truncate">
                    <TreeChevron />
                    <MacSidebarIcon kind="folder" />
                    <span className="truncate">Addenda</span>
                  </span>
                  <span className="size-1.5 rounded-full bg-[#FFCC00] shrink-0" />
                </div>

                <div className="px-1 py-0.5 flex items-center gap-1">
                  <TreeChevron open />
                  <MacSidebarIcon kind="folder" />
                  <span className="truncate">Valley Cold</span>
                </div>

                <div className="pl-2.5 flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFolder('package');
                      setSearchQuery('');
                    }}
                    className={`w-full px-1.5 py-0.5 rounded-[5px] flex items-center gap-1.5 text-left transition-colors cursor-pointer ${
                      activeFolder === 'package'
                        ? 'bg-[#00A2FF] text-white font-semibold'
                        : 'text-[#1E293B] hover:bg-black/5'
                    }`}
                  >
                    <MacSidebarIcon kind="folder" active={activeFolder === 'package'} />
                    <span className="truncate">260001 Package</span>
                  </button>

                  <div className="px-1 py-0.5 flex items-center gap-1 text-[#334155]">
                    <TreeChevron />
                    <MacSidebarIcon kind="folder" />
                    <span className="truncate">Cutsheets</span>
                  </div>
                  <div className="px-1 py-0.5 flex items-center justify-between gap-1 text-[#334155]">
                    <span className="flex items-center gap-1 truncate">
                      <TreeChevron />
                      <MacSidebarIcon kind="folder" />
                      <span className="truncate">GC Lists</span>
                    </span>
                    <span className="size-1.5 rounded-full bg-[#0A84FF] shrink-0" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveFolder('downloads');
                  setSearchQuery('');
                }}
                className={`w-full pl-3 pr-1.5 py-0.5 rounded-[5px] flex items-center gap-1.5 text-left transition-colors cursor-pointer ${
                  activeFolder === 'downloads'
                    ? 'bg-[#00A2FF] text-white font-semibold'
                    : 'text-[#1E293B] hover:bg-black/5'
                }`}
              >
                <MacSidebarIcon kind="download" active={activeFolder === 'downloads'} />
                <span className="truncate">Downloads</span>
              </button>
            </div>
          </aside>

          {/* Right Finder Main File Table */}
          <div className="col-span-9 flex flex-col min-h-0 bg-white">
            {/* macOS Finder Toolbar */}
            <div className="h-[28px] px-2.5 border-b border-black/10 bg-[#F8FAFC] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1 text-[#64748B] text-[11px] select-none">
                  <span>‹</span>
                  <span>›</span>
                </div>
                <span className="text-[11px] font-bold text-[#0F172A] truncate">
                  {folderTitle}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search Finder files"
                  className="w-28 sm:w-32 h-[19px] px-2 rounded-[5px] bg-white border border-black/15 text-[9.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#0096FF]"
                />
                <button
                  type="button"
                  onClick={onOpenTakeoff}
                  className="px-2 py-0.5 rounded-[5px] bg-[#0071B6] text-white text-[9.5px] font-semibold hover:opacity-90 cursor-pointer shrink-0"
                >
                  Open Plan
                </button>
              </div>
            </div>

            {/* 4-Column Finder Header */}
            <div className="grid grid-cols-12 px-2.5 py-1 border-b border-black/10 bg-[#FAFBFD] text-[9px] font-semibold text-[#64748B] select-none shrink-0">
              <div className="col-span-5">Name ⌃</div>
              <div className="col-span-3">Date Modified</div>
              <div className="col-span-2 text-right pr-2">Size</div>
              <div className="col-span-2">Kind</div>
            </div>

            {/* Zebra-Striped Interactive File List */}
            <div className="flex-1 min-h-0 overflow-y-auto glass-scroll">
              {visibleFiles.map((item, idx) => {
                const isSelected = selectedFile?.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedFileName(item.name)}
                    onDoubleClick={onOpenTakeoff}
                    className={`w-full grid grid-cols-12 items-center px-2.5 py-1.5 text-left text-[10px] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0096FF] text-white font-medium'
                        : idx % 2 === 1
                          ? 'bg-[#F6F8FB] text-[#0F172A] hover:bg-[#EAF4FF]'
                          : 'bg-white text-[#0F172A] hover:bg-[#EAF4FF]'
                    }`}
                  >
                    <div className="col-span-5 flex items-center gap-1.5 min-w-0 pr-1.5">
                      <span
                        className="size-2 rounded-full shrink-0"
                        style={{ backgroundColor: isSelected ? '#FFFFFF' : item.tag }}
                      />
                      <span className="truncate">{item.name}</span>
                    </div>
                    <div
                      className={`col-span-3 truncate text-[9px] tabular-nums ${
                        isSelected ? 'text-white/90' : 'text-[#64748B]'
                      }`}
                    >
                      {item.modified}
                    </div>
                    <div
                      className={`col-span-2 text-right pr-2 text-[9px] tabular-nums ${
                        isSelected ? 'text-white/90' : 'text-[#64748B]'
                      }`}
                    >
                      {item.size}
                    </div>
                    <div
                      className={`col-span-2 truncate text-[9px] ${
                        isSelected ? 'text-white/90' : 'text-[#64748B]'
                      }`}
                    >
                      {item.kind}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Authentic macOS Finder Bottom Breadcrumb & Status Bar */}
        <div className="h-[22px] px-2.5 border-t border-black/10 bg-[#F3F6FA] flex items-center justify-between text-[9px] text-[#64748B] shrink-0 select-none">
          <div className="flex items-center gap-1 truncate">
            <span>{BRAND.name}</span>
            <span>›</span>
            <span>My Projects</span>
            <span>›</span>
            <span>260001 Valley Cold Storage</span>
            <span>›</span>
            <span className="font-semibold text-[#0F172A]">{folderTitle}</span>
          </div>
          <span className="tabular-nums shrink-0">
            {selectedFile
              ? `1 of ${visibleFiles.length} selected, ${selectedFile.size}`
              : `${visibleFiles.length} items`}
          </span>
        </div>
      </div>
    );
  }

  if (app === 'messages') {
    return (
      <div className="flex-1 min-h-0 grid grid-cols-12 bg-card text-foreground">
        <div className="col-span-4 border-r border-border bg-[#F4F6FA] p-2.5 flex flex-col gap-1.5">
          <div className="p-2 rounded-md bg-primary text-primary-foreground">
            <div className="text-[11px] font-bold">{BRAND.name} Updates</div>
            <div className="text-[9.5px] opacity-85 truncate">260001 package unlocked</div>
          </div>
          <div className="p-2 rounded-md bg-white/70 border border-border/60">
            <div className="text-[11px] font-semibold">Saved Search Alert</div>
            <div className="text-[9.5px] text-muted-foreground truncate">Mon 7 AM PT · 4 CA leads</div>
          </div>
        </div>
        <div className="col-span-8 p-3 flex flex-col justify-between gap-2 min-h-0">
          <div className="flex flex-col gap-2 overflow-y-auto text-[11px]">
            <div className="self-start max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3 py-2 text-foreground">
              Your unlocked floor-coatings package for <strong>260001 · Valley Cold Storage</strong> is ready —{' '}
              {TOTAL_TAKEOFF_SF.toLocaleString()} sq ft + {TOTAL_TAKEOFF_LF.toLocaleString()} LF cove &amp; joints.
            </div>
            <div className="self-start max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3 py-2 text-foreground">
              Free update: Addendum 01 and 1 new confirmed GC bidder added to My Projects.
            </div>
            {chatSent && (
              <div className="self-end max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3 py-2 text-primary-foreground">
                Got it—opening 260001 measured plans now to price the epoxy &amp; urethane cement!
              </div>
            )}
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => setChatSent(true)}
              className="px-2.5 py-1 rounded-full border border-border bg-background text-[10.5px] font-semibold hover:border-primary hover:text-primary cursor-pointer"
            >
              {chatSent ? 'Reply sent ✓' : 'Send quick reply'}
            </button>
            <button
              type="button"
              onClick={onOpenTakeoff}
              className="px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10.5px] font-semibold hover:opacity-90 cursor-pointer"
            >
              View Plan 260001
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (app === 'mail') {
    return (
      <div className="flex-1 min-h-0 p-4 bg-card text-foreground flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border">
            <div>
              <div className="text-[12.5px] font-bold">
                Package Unlocked — 260001 Valley Cold Storage (CA)
              </div>
              <div className="text-[10.5px] text-muted-foreground">
                From: {BRAND.name} Marketplace &lt;updates@{BRAND.domain}&gt;
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground tabular-nums">9:38 AM</span>
          </div>
          <p className="text-[11.5px] text-foreground/85 leading-relaxed mt-3">
            Your 6-part floor-coatings package is permanently saved in My Projects: measured plans (
            {TOTAL_TAKEOFF_SF.toLocaleString()} sq ft), coatings report PDF, spec summary, 5
            confirmed GC bidders, project details, and source documents.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-background border border-border">
          <span className="text-[11px] font-semibold text-foreground">
            📎 260001_Combined_Package.pdf (8.4 MB)
          </span>
          <button
            type="button"
            onClick={onOpenTakeoff}
            className="px-3 py-1 rounded-md bg-primary text-primary-foreground text-[10.5px] font-semibold hover:opacity-90 cursor-pointer"
          >
            Open in {BRAND.name}
          </button>
        </div>
      </div>
    );
  }

  if (app === 'calendar') {
    const bids = [
      { day: 'JAN 11', title: '260001 · Valley Cold Storage (Sacramento)', sf: '48,000 SF · EPX/UC/SC', color: '#0071B6' },
      { day: 'JAN 14', title: '260002 · Tri-Valley Brewery (Livermore)', sf: '18,200 SF · UC/EPX', color: '#16BBBC' },
      { day: 'JAN 19', title: '260004 · Inland Logistics Hub (Ontario)', sf: '118,000 SF · PC/SC', color: '#E87045' },
    ];
    return (
      <div className="flex-1 min-h-0 p-4 bg-card text-foreground flex flex-col justify-between gap-2">
        <div>
          <div className="text-[12px] font-bold mb-2.5">Upcoming California Floor-Coatings Deadlines</div>
          <div className="flex flex-col gap-2">
            {bids.map((b) => (
              <button
                key={b.title}
                type="button"
                onClick={onOpenTakeoff}
                className="w-full p-2.5 rounded-lg border border-border bg-background hover:border-primary flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-1 h-7 rounded-full shrink-0"
                    style={{ backgroundColor: b.color }}
                  />
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-semibold truncate">{b.title}</div>
                    <div className="text-[10px] text-muted-foreground">{b.sf}</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-primary shrink-0">{b.day}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Notes app (editable!)
  return (
    <div className="flex-1 min-h-0 bg-[#FFFDF2] flex flex-col">
      <div className="px-3.5 py-2 border-b border-amber-200/70 flex items-center justify-between">
        <span className="text-[11px] font-bold text-amber-900">Estimator Takeoff Notes</span>
        <span className="text-[9.5px] text-amber-800/70">Editable · Click to type</span>
      </div>
      <textarea
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        aria-label="Estimator takeoff notes"
        className="flex-1 w-full p-3.5 bg-transparent text-[11.5px] leading-relaxed text-foreground resize-none focus:outline-none"
      />
    </div>
  );
}
