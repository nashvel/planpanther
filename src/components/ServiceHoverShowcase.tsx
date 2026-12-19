import type { ServiceItem } from '../data/planpantherData';
import { CheckCircleIcon, SearchIcon } from './Icons';

interface ServiceHoverShowcaseProps {
  iconName: ServiceItem['iconName'];
  accentBg: string;
}

function AnimatedPointer() {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-30 animate-showcase-cursor">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="drop-shadow-md"
        aria-hidden="true"
      >
        <path
          d="M5 3L19 12.2L12.4 13.7L9.6 20L5 3Z"
          fill="#07101A"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function ActionTriggerButton({ label }: { label: string }) {
  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Click ripple ring centered on button */}
      <span className="pointer-events-none absolute size-8 rounded-full border-2 border-primary animate-showcase-ring" />
      <div className="animate-showcase-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold shadow-sm whitespace-nowrap">
        <SearchIcon className="size-3" aria-hidden="true" />
        <span>{label}</span>
      </div>
    </div>
  );
}

export function ServiceHoverShowcase({
  iconName,
  accentBg,
}: ServiceHoverShowcaseProps) {
  return (
    <div
      style={{ backgroundColor: accentBg }}
      className="pointer-events-none absolute inset-0 z-20 p-4 flex flex-col justify-between overflow-hidden"
      aria-hidden="true"
    >
      {/* Animated cursor that moves to the button and clicks */}
      <AnimatedPointer />

      {/* Mini UI Window */}
      <div className="bg-card/98 border border-border/80 rounded-xl shadow-lg p-3.5 flex-1 flex flex-col justify-between overflow-hidden">
        {iconName === 'Radar' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                NORCAL · 100 MI
              </span>
              <ActionTriggerButton label="Sweep Bids" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <div className="animate-showcase-step-1 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-foreground">Pacific Med Plaza</div>
                  <div className="font-mono text-[9px] text-muted-foreground">Sacramento · Div 09</div>
                </div>
                <span className="font-mono text-[10px] font-semibold text-primary">42.5k SF</span>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-foreground">Tri-Valley Campus</div>
                  <div className="font-mono text-[9px] text-muted-foreground">Livermore · 7 GCs</div>
                </div>
                <span className="font-mono text-[10px] font-semibold text-primary">31.8k SF</span>
              </div>
              <div className="animate-showcase-step-3 bg-accent/60 border border-primary/30 rounded-md px-2.5 py-1.5 flex items-center justify-between">
                <span className="font-mono text-[9px] font-semibold text-primary">
                  3 QUALIFIED BIDS MATCHED
                </span>
                <CheckCircleIcon className="size-3.5 text-primary" />
              </div>
            </div>
          </>
        )}

        {iconName === 'FileText' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                CSI 09 65 00
              </span>
              <ActionTriggerButton label="Extract Specs" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2 font-mono">
              <div className="animate-showcase-step-1 bg-background border border-border rounded-md px-2.5 py-2">
                <div className="text-[9px] text-primary font-semibold">LVT-1 // LUXURY VINYL</div>
                <div className="text-[10px] text-foreground">5mm · 20 mil wear layer</div>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2">
                <div className="text-[9px] text-primary font-semibold">MOISTURE PREP</div>
                <div className="text-[10px] text-foreground">95% RH · ASTM F2170</div>
              </div>
              <div className="animate-showcase-step-3 bg-ink text-ink-foreground rounded-md px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-[9px] text-primary-bright">ADDENDUM 02 SYNCED</span>
                <CheckCircleIcon className="size-3.5 text-primary-bright" />
              </div>
            </div>
          </>
        )}

        {iconName === 'Ruler' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                SHEET A-101
              </span>
              <ActionTriggerButton label="Run Takeoff" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <svg
                viewBox="0 0 220 112"
                className="w-full h-[112px] rounded-md border border-border bg-background"
              >
                <rect
                  x="8"
                  y="8"
                  width="112"
                  height="48"
                  fill="#1F86CD"
                  stroke="#0B121A"
                  strokeWidth="1.5"
                  className="animate-showcase-zone-1"
                />
                <rect
                  x="120"
                  y="8"
                  width="92"
                  height="48"
                  fill="#E87045"
                  stroke="#0B121A"
                  strokeWidth="1.5"
                  className="animate-showcase-zone-2"
                />
                <rect
                  x="8"
                  y="56"
                  width="96"
                  height="48"
                  fill="#16BBBC"
                  stroke="#0B121A"
                  strokeWidth="1.5"
                  className="animate-showcase-zone-2"
                />
                <rect
                  x="104"
                  y="56"
                  width="108"
                  height="48"
                  fill="#E7B643"
                  stroke="#0B121A"
                  strokeWidth="1.5"
                  className="animate-showcase-zone-3"
                />
                <g fontFamily="IBM Plex Mono, monospace" fontSize="8" fontWeight="600" fill="#0B121A" textAnchor="middle">
                  <text x="64" y="35">CPT-1</text>
                  <text x="166" y="35">SV-1</text>
                  <text x="56" y="83">LVT-1</text>
                  <text x="158" y="83">PT-1</text>
                </g>
              </svg>
              <div className="animate-showcase-step-3 bg-ink text-ink-foreground rounded-md px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px]">
                <span className="text-ink-muted">NET TOTAL</span>
                <span className="text-primary-bright font-semibold">42,560 SF / 4,600 LF</span>
              </div>
            </div>
          </>
        )}

        {iconName === 'Users' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                GC BIDDERS
              </span>
              <ActionTriggerButton label="Verify List" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <div className="animate-showcase-step-1 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-foreground">Turner Commercial</span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary font-semibold">
                  <CheckCircleIcon className="size-3" /> VERIFIED
                </span>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-foreground">Webcor Builders</span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary font-semibold">
                  <CheckCircleIcon className="size-3" /> DUE 2:00 PM
                </span>
              </div>
              <div className="animate-showcase-step-3 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-foreground">DPR Construction</span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary font-semibold">
                  <CheckCircleIcon className="size-3" /> DIRECT EMAIL
                </span>
              </div>
            </div>
          </>
        )}

        {iconName === 'Layers' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                SCOPE BRIEF
              </span>
              <ActionTriggerButton label="Build Cutsheet" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <div className="animate-showcase-step-1 grid grid-cols-2 gap-2 font-mono">
                <div className="bg-background border border-border rounded-md p-2">
                  <div className="text-[8px] text-muted-foreground">WAGE</div>
                  <div className="text-[10px] font-semibold text-foreground">PREVAILING</div>
                </div>
                <div className="bg-background border border-border rounded-md p-2">
                  <div className="text-[8px] text-muted-foreground">PHASING</div>
                  <div className="text-[10px] font-semibold text-foreground">2 PHASES</div>
                </div>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2 font-mono text-[10px] text-foreground">
                + 3 Alternates · Night install flagged
              </div>
              <div className="animate-showcase-step-3 bg-accent/60 border border-primary/30 rounded-md px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px] font-semibold text-primary">
                <span>1-PAGE PDF READY</span>
                <CheckCircleIcon className="size-3.5" />
              </div>
            </div>
          </>
        )}

        {iconName === 'Calculator' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                BID WEEK
              </span>
              <ActionTriggerButton label="Assign Bench" />
            </div>
            <div className="flex flex-col gap-2.5 my-auto pt-2 font-mono">
              <div className="animate-showcase-step-1 flex flex-col gap-1">
                <div className="flex justify-between text-[9px]">
                  <span className="text-muted-foreground">PLANS ASSIGNED</span>
                  <span className="text-primary font-semibold">100%</span>
                </div>
                <div className="h-2 rounded-xs bg-muted overflow-hidden">
                  <div className="h-full w-full bg-primary animate-showcase-bar" />
                </div>
              </div>
              <div className="animate-showcase-step-2 flex flex-col gap-1">
                <div className="flex justify-between text-[9px]">
                  <span className="text-muted-foreground">DIV 09 TAKEOFF</span>
                  <span className="text-primary font-semibold">24–48 HR</span>
                </div>
                <div className="h-2 rounded-xs bg-muted overflow-hidden">
                  <div className="h-full w-full bg-primary animate-showcase-bar" />
                </div>
              </div>
              <div className="animate-showcase-step-3 bg-ink text-ink-foreground rounded-md px-2.5 py-1.5 flex items-center justify-between text-[9px]">
                <span className="text-primary-bright font-semibold">READY TO PRICE</span>
                <CheckCircleIcon className="size-3.5 text-primary-bright" />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Subtle 5-second loop progress bar */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-black/15">
        <div className="h-full w-full bg-white/95 animate-card-progress" />
      </div>
    </div>
  );
}
