import { useState } from 'react';
import { TOTAL_TAKEOFF_LF, TOTAL_TAKEOFF_SF } from '../data/planpantherData';

export type MacAppId = 'planpanther' | 'finder' | 'messages' | 'mail' | 'calendar' | 'notes';

interface MacOsMiniAppBodyProps {
  app: Exclude<MacAppId, 'planpanther'>;
  onOpenTakeoff: () => void;
}

const PACKAGE_FILES = [
  { name: 'Sheet_A-101_Color_Takeoff.pdf', kind: 'PDF Document', size: '4.2 MB', tag: '#1F86CD' },
  { name: 'Div09_Finish_Schedule.xlsx', kind: 'Excel Workbook', size: '318 KB', tag: '#16BBBC' },
  { name: 'Pacific_Med_Cutsheet.pdf', kind: 'PDF Summary', size: '1.1 MB', tag: '#E7B643' },
  { name: 'Verified_GC_Bidders.csv', kind: 'CSV Contacts', size: '46 KB', tag: '#9F7ED6' },
];

export function MacOsMiniAppBody({ app, onOpenTakeoff }: MacOsMiniAppBodyProps) {
  const [selectedFile, setSelectedFile] = useState(0);
  const [chatSent, setChatSent] = useState(false);
  const [noteText, setNoteText] = useState(
    'Pacific Med Plaza — Suite 200\n• Verify moisture limit on LVT-1 corridor\n• Confirm 6" flash cove in Lab 204 (SV-1)\n• Send unit pricing to Turner & Swinerton by Thu 2:00 PM'
  );

  if (app === 'finder') {
    const file = PACKAGE_FILES[selectedFile];
    return (
      <div className="flex-1 min-h-0 grid grid-cols-12 bg-card text-foreground">
        <div className="col-span-4 border-r border-border bg-[#F4F6FA] p-2.5 flex flex-col gap-1 text-[10.5px]">
          <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground px-2 pb-1">
            Favorites
          </span>
          <div className="px-2 py-1 rounded bg-primary/12 text-primary font-semibold">
            DIV 09 Package
          </div>
          <div className="px-2 py-1 rounded text-muted-foreground">Active Bids</div>
          <div className="px-2 py-1 rounded text-muted-foreground">Downloads</div>
        </div>
        <div className="col-span-8 p-3 flex flex-col justify-between min-h-0">
          <div className="divide-y divide-border border border-border rounded-md overflow-hidden">
            {PACKAGE_FILES.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedFile(idx)}
                onDoubleClick={onOpenTakeoff}
                className={`w-full px-2.5 py-2 flex items-center justify-between gap-2 text-left text-[11px] transition-colors cursor-pointer ${
                  selectedFile === idx ? 'bg-primary text-primary-foreground' : 'hover:bg-background'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0 font-medium truncate">
                  <span
                    className="size-2 rounded-full shrink-0"
                    style={{ backgroundColor: selectedFile === idx ? '#FFFFFF' : item.tag }}
                  />
                  <span className="truncate">{item.name}</span>
                </span>
                <span
                  className={`text-[9.5px] shrink-0 tabular-nums ${
                    selectedFile === idx ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}
                >
                  {item.size}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-2.5 pt-2 border-t border-border flex items-center justify-between gap-2">
            <span className="text-[10.5px] text-muted-foreground truncate">
              {file.kind} · {TOTAL_TAKEOFF_SF.toLocaleString()} sq ft
            </span>
            <button
              type="button"
              onClick={onOpenTakeoff}
              className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10.5px] font-semibold hover:opacity-90 cursor-pointer shrink-0"
            >
              Open Takeoff Plan
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (app === 'messages') {
    return (
      <div className="flex-1 min-h-0 grid grid-cols-12 bg-card text-foreground">
        <div className="col-span-4 border-r border-border bg-[#F4F6FA] p-2.5 flex flex-col gap-1.5">
          <div className="p-2 rounded-md bg-primary text-primary-foreground">
            <div className="text-[11px] font-bold">PlanPanther Desk</div>
            <div className="text-[9.5px] opacity-85 truncate">Sheet A-101 takeoff is ready</div>
          </div>
          <div className="p-2 rounded-md bg-white/70 border border-border/60">
            <div className="text-[11px] font-semibold">Swinerton Estimator</div>
            <div className="text-[9.5px] text-muted-foreground truncate">Addendum 02 posted</div>
          </div>
        </div>
        <div className="col-span-8 p-3 flex flex-col justify-between gap-2 min-h-0">
          <div className="flex flex-col gap-2 overflow-y-auto text-[11px]">
            <div className="self-start max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3 py-2 text-foreground">
              Your color-coded Division 09 takeoff for <strong>Pacific Med Plaza</strong> is ready —{' '}
              {TOTAL_TAKEOFF_SF.toLocaleString()} sq ft + {TOTAL_TAKEOFF_LF.toLocaleString()} ft base.
            </div>
            <div className="self-start max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3 py-2 text-foreground">
              Addendum 02 moisture limits are flagged on the cutsheet.
            </div>
            {chatSent && (
              <div className="self-end max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3 py-2 text-primary-foreground">
                Got it—opening Sheet A-101 now to finalize our unit prices!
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
              View Sheet A-101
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
                Bid Package Ready — Pacific Med Plaza Suite 200
              </div>
              <div className="text-[10.5px] text-muted-foreground">
                From: PlanPanther Estimating Desk &lt;estimating@planpanther.pro&gt;
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground tabular-nums">9:38 AM</span>
          </div>
          <p className="text-[11.5px] text-foreground/85 leading-relaxed mt-3">
            Hi team, attached is your completed Division 09 flooring package covering all 6 finish
            zones ({TOTAL_TAKEOFF_SF.toLocaleString()} sq ft total), wall base linear footage, and
            4 verified bidding general contractors.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-background border border-border">
          <span className="text-[11px] font-semibold text-foreground">
            📎 Sheet_A-101_Color_Takeoff.pdf (4.2 MB)
          </span>
          <button
            type="button"
            onClick={onOpenTakeoff}
            className="px-3 py-1 rounded-md bg-primary text-primary-foreground text-[10.5px] font-semibold hover:opacity-90 cursor-pointer"
          >
            Open in PlanPanther
          </button>
        </div>
      </div>
    );
  }

  if (app === 'calendar') {
    const bids = [
      { day: 'TUE 19', title: 'Pacific Med Plaza — Suite 200', sf: '42,560 sq ft', color: '#0071B6' },
      { day: 'THU 21', title: 'UC Davis Health Clinic Wing', sf: '28,400 sq ft', color: '#16BBBC' },
      { day: 'MON 25', title: 'Folsom Tech Campus TI', sf: '61,200 sq ft', color: '#E87045' },
    ];
    return (
      <div className="flex-1 min-h-0 p-4 bg-card text-foreground flex flex-col justify-between gap-2">
        <div>
          <div className="text-[12px] font-bold mb-2.5">Upcoming Division 09 Bid Deadlines</div>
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
