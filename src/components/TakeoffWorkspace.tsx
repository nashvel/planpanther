import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, RotateCcwIcon } from './Icons';
import { FloorplanCadSvg } from './TakeoffCadCanvas';
import { MacOsDock } from './MacOsDock';
import type { MacAppId } from './MacOsMiniApps';
import { useLanguage } from '../context/LanguageContext';
import { TOTAL_TAKEOFF_SF, type TakeoffZoneItem } from '../data/planpantherData';
import type { PortalRect } from './PortalTransitionOverlay';
import { isValidVrZoneCode, type VrZoneCode } from '../vr/vrZonesConfig';
import {
  VrLiquidGlassLayers,
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../vr/VrLiquidGlass';

const MacOsMiniAppBody = lazy(() =>
  import('./MacOsMiniApps').then((m) => ({ default: m.MacOsMiniAppBody }))
);

const APP_TITLES: Record<MacAppId, { menu: string; bar: string }> = {
  planpanther: { menu: 'PlanPanther', bar: 'planpanther.pro/takeoff' },
  finder: { menu: 'Finder', bar: 'DIV 09 Package — 4 items' },
  messages: { menu: 'Messages', bar: 'PlanPanther Estimating Desk' },
  mail: { menu: 'Mail', bar: 'Inbox — Bid Package Ready' },
  calendar: { menu: 'Calendar', bar: 'Bid Schedule — Northern California' },
  notes: { menu: 'Notes', bar: 'Estimator Takeoff Notes' },
};

interface TakeoffWorkspaceProps {
  initialLockedZone?: VrZoneCode | null;
  onEnterVr?: (zoneCode: VrZoneCode, originRect: PortalRect | null) => void;
}

export function TakeoffWorkspace({ initialLockedZone, onEnterVr }: TakeoffWorkspaceProps) {
  const { lang, data, ui } = useLanguage();
  const { takeoffSheet } = data;
  const zones = takeoffSheet.zones as TakeoffZoneItem[];
  const [lockedCode, setLockedCode] = useState<string | null>(initialLockedZone ?? null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [activeApp, setActiveApp] = useState<MacAppId>('planpanther');
  const [windowState, setWindowState] = useState<'open' | 'minimized' | 'closed' | 'maximized'>('open');
  const desktopScreenRef = useRef<HTMLDivElement>(null);
  const mobileScreenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialLockedZone) {
      setLockedCode(initialLockedZone);
      setActiveApp('planpanther');
      setWindowState('open');
    }
  }, [initialLockedZone]);

  const handleLaunchVr = (isMobile = false) => {
    if (!onEnterVr || !isValidVrZoneCode(lockedCode)) return;
    const screenEl = isMobile ? mobileScreenRef.current : desktopScreenRef.current;
    const rect = screenEl ? screenEl.getBoundingClientRect() : null;
    onEnterVr(
      lockedCode,
      rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null
    );
  };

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
          ref={desktopScreenRef}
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
                    <div className="relative col-span-8 p-2.5 bg-card border-r border-border flex items-center justify-center min-h-0 overflow-hidden">
                      <FloorplanCadSvg
                        activeCode={activeCode}
                        onHover={setHoveredCode}
                        onToggle={toggleLock}
                      />

                      {/* Contextual Floating Liquid Glass Enter 3D VR Trigger */}
                      {onEnterVr && lockedCode && activeZone && isValidVrZoneCode(lockedCode) && (
                        <button
                          type="button"
                          onClick={() => handleLaunchVr(false)}
                          onPointerMove={handleGlassPointerMove}
                          onPointerLeave={handleGlassPointerLeave}
                          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 rounded-full vr-liquid-glass hover:scale-[1.03] active:scale-[0.98] px-3.5 py-1.5 text-[10.5px] font-semibold tracking-tight text-white whitespace-nowrap cursor-pointer vr-lg-text-shadow"
                        >
                          <VrLiquidGlassLayers variant="pill" />
                          <span className="relative z-10 inline-flex items-center gap-1.5">
                            <span
                              className="size-2 rounded-full shrink-0 ring-1 ring-white/60"
                              style={{ backgroundColor: activeZone.colorVar }}
                              aria-hidden="true"
                            />
                            <span>
                              {lang === 'es'
                                ? `Entrar en 3D VR · ${activeZone.code}`
                                : `Enter 3D VR · ${activeZone.code}`}
                            </span>
                            <ArrowUpRightIcon className="size-3 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                          </span>
                        </button>
                      )}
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
      <div
        ref={mobileScreenRef}
        className="md:hidden relative z-10 rounded-[18px] bg-card border border-border shadow-sheet overflow-hidden"
      >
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

        <div className="relative p-4 border-b border-border bg-card">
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
          {onEnterVr && lockedCode && activeZone && isValidVrZoneCode(lockedCode) && (
            <button
              type="button"
              onClick={() => handleLaunchVr(true)}
              onPointerMove={handleGlassPointerMove}
              onPointerLeave={handleGlassPointerLeave}
              className="mt-3 w-full rounded-full vr-liquid-glass px-4 py-2.5 text-xs font-semibold text-white cursor-pointer vr-lg-text-shadow"
            >
              <VrLiquidGlassLayers variant="pill" />
              <span className="relative z-10 inline-flex items-center justify-center gap-2">
                <span
                  className="size-2.5 rounded-full shrink-0 ring-1 ring-white/60"
                  style={{ backgroundColor: activeZone.colorVar }}
                  aria-hidden="true"
                />
                <span>
                  {lang === 'es'
                    ? `Entrar en 3D VR · ${activeZone.code} ${activeZone.name}`
                    : `Enter 3D VR · ${activeZone.code} ${activeZone.name}`}
                </span>
                <ArrowUpRightIcon className="size-3.5 text-[#7DD3FC] shrink-0" aria-hidden="true" />
              </span>
            </button>
          )}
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
