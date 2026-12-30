import { lazy, Suspense, useState } from 'react';
import { RotateCcwIcon } from './Icons';
import { FloorplanCadSvg } from './TakeoffCadCanvas';
import { MacOsDock } from './MacOsDock';
import type { MacAppId } from './MacOsMiniApps';
import { BRAND } from '../config/brand';
import { useLanguage } from '../context/LanguageContext';
import { TOTAL_TAKEOFF_SF, type TakeoffZoneItem } from '../data/planpantherData';

const MacOsMiniAppBody = lazy(() =>
  import('./MacOsMiniApps').then((m) => ({ default: m.MacOsMiniAppBody }))
);

const APP_TITLES: Record<MacAppId, { menu: string; bar: string }> = {
  planpanther: { menu: BRAND.name, bar: `${BRAND.domain}/takeoff/260001` },
  finder: { menu: 'Finder', bar: '260001 Package — 7 items' },
  messages: { menu: 'Messages', bar: `${BRAND.name} Updates` },
  mail: { menu: 'Mail', bar: 'Inbox — 260001 Package Unlocked' },
  calendar: { menu: 'Calendar', bar: 'Bid Schedule — California' },
  notes: { menu: 'Notes', bar: 'Estimator Takeoff Notes' },
};

interface MeasuredAreasPanelProps {
  zones: TakeoffZoneItem[];
  header: string;
  scale: string;
  totalLabel: string;
  sqFtLabel: string;
  lfLabel: string;
  linearOnlyLabel: string;
  activeCode: string | null;
  lockedCode: string | null;
  onHover: (code: string | null) => void;
  onToggle: (code: string) => void;
}

function MeasuredAreasPanel({
  zones,
  header,
  scale,
  totalLabel,
  sqFtLabel,
  lfLabel,
  linearOnlyLabel,
  activeCode,
  lockedCode,
  onHover,
  onToggle,
}: MeasuredAreasPanelProps) {
  return (
    <div className="flex flex-col gap-2.5 bg-muted/50 p-3 min-h-0 lg:h-full">
      <div className="flex items-center justify-between gap-2 px-1 shrink-0">
        <span className="text-[12px] font-semibold text-foreground truncate">{header}</span>
        <span className="text-[10px] font-medium text-muted-foreground shrink-0">{scale}</span>
      </div>

      <div
        className="flex flex-col gap-2 lg:min-h-0 lg:flex-1 lg:overflow-y-auto"
        role="group"
        aria-label={header}
      >
        {zones.map((zone) => {
          const isSelected = activeCode === zone.code;
          return (
            <button
              key={zone.code}
              type="button"
              aria-pressed={lockedCode === zone.code}
              onMouseEnter={() => onHover(zone.code)}
              onMouseLeave={() => onHover(null)}
              onClick={() => onToggle(zone.code)}
              className={`w-full text-left rounded-2xl border px-3 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer lg:flex-1 ${
                isSelected
                  ? 'border-primary/25 bg-accent shadow-[0_8px_20px_rgba(7,16,26,0.06)]'
                  : 'border-border/70 bg-card hover:bg-card hover:border-border'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="size-8 rounded-xl shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: `color-mix(in srgb, ${zone.colorVar} 18%, transparent)` }}
                  aria-hidden="true"
                >
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: zone.colorVar }}
                  />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="text-[12px] font-semibold text-foreground truncate">{zone.name}</div>
                  <div className="text-[10px] text-muted-foreground truncate">{zone.spec}</div>
                </div>
              </div>
              <div className="text-right tabular-nums shrink-0 leading-tight">
                {zone.areaSf > 0 ? (
                  <>
                    <div className="text-[12px] font-semibold text-foreground">
                      {zone.areaSf.toLocaleString()}{' '}
                      <span className="text-[10px] font-normal text-muted-foreground">{sqFtLabel}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {zone.baseLf.toLocaleString()} {lfLabel}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-[12px] font-semibold text-foreground">
                      {zone.baseLf.toLocaleString()}{' '}
                      <span className="text-[10px] font-normal text-muted-foreground">{lfLabel}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">{linearOnlyLabel}</div>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-border/70 bg-card px-3 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <span className="text-[11px] font-medium text-muted-foreground truncate">{totalLabel}</span>
        <span className="text-[13px] font-semibold text-primary tabular-nums shrink-0">
          {TOTAL_TAKEOFF_SF.toLocaleString()} {sqFtLabel}
        </span>
      </div>
    </div>
  );
}

export function TakeoffWorkspace({ embedded = false }: { embedded?: boolean }) {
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
  const lfLabel = 'LF';
  const linearOnlyLabel = lang === 'es' ? 'Alcance lineal' : 'Linear scope';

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

  const takeoffBody = (
    <>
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
              ? activeZone.areaSf > 0
                ? `${activeZone.code} · ${activeZone.areaSf.toLocaleString()} ${sqFtLabel}`
                : `${activeZone.code} · ${activeZone.baseLf.toLocaleString()} ${lfLabel}`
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

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        <div className="lg:col-span-8 p-2.5 bg-card flex items-center justify-center min-h-[220px] lg:min-h-0 overflow-hidden">
          <FloorplanCadSvg
            activeCode={activeCode}
            onHover={setHoveredCode}
            onToggle={toggleLock}
          />
        </div>

        <div className="lg:col-span-4 min-h-0 lg:h-full">
          <MeasuredAreasPanel
            zones={zones}
            header={ui.finishScheduleHeader}
            scale={takeoffSheet.scale}
            totalLabel={ui.takeoffTotalsNet}
            sqFtLabel={sqFtLabel}
            lfLabel={lfLabel}
            linearOnlyLabel={linearOnlyLabel}
            activeCode={activeCode}
            lockedCode={lockedCode}
            onHover={setHoveredCode}
            onToggle={toggleLock}
          />
        </div>
      </div>
    </>
  );

  if (embedded) {
    return (
      <div className="flex h-full min-h-0 flex-col overflow-hidden bg-card">
        {takeoffBody}
      </div>
    );
  }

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
          src="/assets/takeoff/macbook-frame.webp"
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
            backgroundImage: "url('/assets/takeoff/macbook-wallpaper.webp')",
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
                          ? activeZone.areaSf > 0
                            ? `${activeZone.code} · ${activeZone.areaSf.toLocaleString()} ${sqFtLabel}`
                            : `${activeZone.code} · ${activeZone.baseLf.toLocaleString()} ${lfLabel}`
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
                    <div className="col-span-8 p-2.5 bg-card flex items-center justify-center min-h-0 overflow-hidden">
                      <FloorplanCadSvg
                        activeCode={activeCode}
                        onHover={setHoveredCode}
                        onToggle={toggleLock}
                      />
                    </div>

                    <div className="col-span-4 min-h-0">
                      <MeasuredAreasPanel
                        zones={zones}
                        header={ui.finishScheduleHeader}
                        scale={takeoffSheet.scale}
                        totalLabel={ui.takeoffTotalsNet}
                        sqFtLabel={sqFtLabel}
                        lfLabel={lfLabel}
                        linearOnlyLabel={linearOnlyLabel}
                        activeCode={activeCode}
                        lockedCode={lockedCode}
                        onHover={setHoveredCode}
                        onToggle={toggleLock}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <Suspense fallback={<div className="flex-1 bg-card" />}>
                  <MacOsMiniAppBody
                    app={activeApp}
                    onOpenTakeoff={() => {
                      setActiveApp('planpanther');
                      setWindowState('open');
                    }}
                  />
                </Suspense>
              )}
            </div>
          ) : (
            /* Clean Desktop Wallpaper View when Window is Closed or Minimized */
            <div className="flex-1" />
          )}

          {/* Authentic Interactive Frosted-Glass macOS Dock */}
          {windowState !== 'maximized' && (
            <MacOsDock
              activeApp={activeApp}
              windowState={windowState}
              onOpenApp={openApp}
            />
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
            {BRAND.domain}/takeoff
          </span>
          <button
            type="button"
            onClick={resetSelection}
            className="text-xs font-semibold text-primary"
          >
            {ui.reset}
          </button>
        </div>

        <div className="relative p-4 border-b border-border bg-card">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ink text-ink-foreground">
              {takeoffSheet.sheetCode}
            </span>
            <span className="text-xs font-semibold text-primary tabular-nums" aria-live="polite">
              {activeZone
                ? activeZone.areaSf > 0
                  ? `${activeZone.code} · ${activeZone.areaSf.toLocaleString()} ${sqFtLabel}`
                  : `${activeZone.code} · ${activeZone.baseLf.toLocaleString()} ${lfLabel}`
                : ui.allZonesActive}
            </span>
          </div>
          <FloorplanCadSvg
            activeCode={activeCode}
            onHover={setHoveredCode}
            onToggle={toggleLock}
          />
        </div>

        <MeasuredAreasPanel
          zones={zones}
          header={ui.finishScheduleHeader}
          scale={takeoffSheet.scale}
          totalLabel={ui.takeoffTotalsNet}
          sqFtLabel={sqFtLabel}
          lfLabel={lfLabel}
          linearOnlyLabel={linearOnlyLabel}
          activeCode={activeCode}
          lockedCode={lockedCode}
          onHover={setHoveredCode}
          onToggle={toggleLock}
        />
      </div>
    </div>
  );
}
