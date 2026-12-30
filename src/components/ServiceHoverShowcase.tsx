import type { ServiceItem } from '../data/planpantherData';
import { CheckCircleIcon, SearchIcon } from './Icons';
import { BRAND } from '../config/brand';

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
                CA · 75+ MI RADIUS
              </span>
              <ActionTriggerButton label="Browse Store" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <div className="animate-showcase-step-1 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-foreground">Valley Cold Storage</div>
                  <div className="font-mono text-[9px] text-muted-foreground">260001 · Fresno · UC + EPX</div>
                </div>
                <span className="font-mono text-[10px] font-semibold text-primary">1 CREDIT</span>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-foreground">Inland Logistics Hub</div>
                  <div className="font-mono text-[9px] text-muted-foreground">260002 · Ontario · PC + SC</div>
                </div>
                <span className="font-mono text-[10px] font-semibold text-primary">READY NOW</span>
              </div>
              <div className="animate-showcase-step-3 bg-accent/60 border border-primary/30 rounded-md px-2.5 py-1.5 flex items-center justify-between">
                <span className="font-mono text-[9px] font-semibold text-primary">
                  MON 7 AM PT ALERTS ACTIVE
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
                CSI 09 67 23
              </span>
              <ActionTriggerButton label="Spec Summary" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2 font-mono">
              <div className="animate-showcase-step-1 bg-background border border-border rounded-md px-2.5 py-2">
                <div className="text-[9px] text-primary font-semibold">UC-1 // URETHANE CEMENT</div>
                <div className="text-[10px] text-foreground">1/4&quot; thermal-shock · 6&quot; cove base</div>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2">
                <div className="text-[9px] text-primary font-semibold">WAGE &amp; EXCLUSIONS</div>
                <div className="text-[10px] text-foreground">Prevailing wage · MVE flagged</div>
              </div>
              <div className="animate-showcase-step-3 bg-ink text-ink-foreground rounded-md px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-[9px] text-primary-bright">FREE ADDENDA UPDATES</span>
                <CheckCircleIcon className="size-3.5 text-primary-bright" />
              </div>
            </div>
          </>
        )}

        {iconName === 'Ruler' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                CODE 260001
              </span>
              <ActionTriggerButton label="Measured Plans" />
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
                  <text x="64" y="35">EPX-1</text>
                  <text x="166" y="35">UC-1</text>
                  <text x="56" y="83">PC-1</text>
                  <text x="158" y="83">SC-1</text>
                </g>
              </svg>
              <div className="animate-showcase-step-3 bg-ink text-ink-foreground rounded-md px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px]">
                <span className="text-ink-muted">COATINGS + LF</span>
                <span className="text-primary-bright font-semibold">48,000 SF / 7,240 LF</span>
              </div>
            </div>
          </>
        )}

        {iconName === 'Users' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                CONFIRMED GCS
              </span>
              <ActionTriggerButton label="Bidder List" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <div className="animate-showcase-step-1 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-foreground">Pacific Industrial GC</span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary font-semibold">
                  <CheckCircleIcon className="size-3" /> CONFIRMED
                </span>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-foreground">Central Valley Builders</span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary font-semibold">
                  <CheckCircleIcon className="size-3" /> DUE 2:00 PM
                </span>
              </div>
              <div className="animate-showcase-step-3 bg-background border border-border rounded-md px-2.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-foreground">Sierra Commercial Co.</span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary font-semibold">
                  <CheckCircleIcon className="size-3" /> CONTACT
                </span>
              </div>
            </div>
          </>
        )}

        {iconName === 'Layers' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                PROCESS MY PROJECT
              </span>
              <ActionTriggerButton label="1 Credit" />
            </div>
            <div className="flex flex-col gap-2 my-auto pt-2">
              <div className="animate-showcase-step-1 grid grid-cols-2 gap-2 font-mono">
                <div className="bg-background border border-border rounded-md p-2">
                  <div className="text-[8px] text-muted-foreground">INPUT</div>
                  <div className="text-[10px] font-semibold text-foreground">YOUR PLANS</div>
                </div>
                <div className="bg-background border border-border rounded-md p-2">
                  <div className="text-[8px] text-muted-foreground">TURNAROUND</div>
                  <div className="text-[10px] font-semibold text-foreground">48 HOURS</div>
                </div>
              </div>
              <div className="animate-showcase-step-2 bg-background border border-border rounded-md px-2.5 py-2 font-mono text-[10px] text-foreground">
                Full 6-part {BRAND.name} bid package
              </div>
              <div className="animate-showcase-step-3 bg-accent/60 border border-primary/30 rounded-md px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px] font-semibold text-primary">
                <span>2 FREE REVISIONS / 7 DAYS</span>
                <CheckCircleIcon className="size-3.5" />
              </div>
            </div>
          </>
        )}

        {iconName === 'Calculator' && (
          <>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
              <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                JOB-WALK PLAN
              </span>
              <ActionTriggerButton label="1 Credit" />
            </div>
            <div className="flex flex-col gap-2.5 my-auto pt-2 font-mono">
              <div className="animate-showcase-step-1 flex flex-col gap-1">
                <div className="flex justify-between text-[9px]">
                  <span className="text-muted-foreground">SKETCH + SITE PHOTOS</span>
                  <span className="text-primary font-semibold">UPLOADED</span>
                </div>
                <div className="h-2 rounded-xs bg-muted overflow-hidden">
                  <div className="h-full w-full bg-primary animate-showcase-bar" />
                </div>
              </div>
              <div className="animate-showcase-step-2 flex flex-col gap-1">
                <div className="flex justify-between text-[9px]">
                  <span className="text-muted-foreground">DIGITAL PLAN + PROPOSAL</span>
                  <span className="text-primary font-semibold">48 HR</span>
                </div>
                <div className="h-2 rounded-xs bg-muted overflow-hidden">
                  <div className="h-full w-full bg-primary animate-showcase-bar" />
                </div>
              </div>
              <div className="animate-showcase-step-3 bg-ink text-ink-foreground rounded-md px-2.5 py-1.5 flex items-center justify-between text-[9px]">
                <span className="text-primary-bright font-semibold">READY TO SEND</span>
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
