import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  ChevronDownIcon,
  CloseIcon,
  LayersIcon,
  MapIcon,
  RotateCcwIcon,
} from './Icons';
import {
  TakeoffVrCanvas,
  type CameraMiniMapPose,
  type ProjectedPortalHud,
} from '../vr/TakeoffVrCanvas';
import { TakeoffVrMiniMap } from '../vr/TakeoffVrMiniMap';
import {
  VrLiquidGlassLayers,
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../vr/VrLiquidGlass';
import { VrVirtualJoystick, type VrJoystickState } from '../vr/VrVirtualJoystick';
import {
  VR_ZONE_ORDER,
  VR_ZONES,
  type VrZoneCode,
} from '../vr/vrZonesConfig';

export interface TakeoffVrPageProps {
  zoneCode: VrZoneCode;
  exiting: boolean;
  onChangeZone: (code: VrZoneCode) => void;
  onExitVr: (lastZone: VrZoneCode) => void;
}

export function TakeoffVrPage({
  zoneCode,
  exiting,
  onChangeZone,
  onExitVr,
}: TakeoffVrPageProps) {
  const { lang } = useLanguage();
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [showMiniMap, setShowMiniMap] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [showJoysticks, setShowJoysticks] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [portalLabels, setPortalLabels] = useState<ProjectedPortalHud[]>([]);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const joystickRef = useRef<VrJoystickState>({ moveX: 0, moveY: 0, lookX: 0, lookY: 0 });
  const joystickWakeRef = useRef<(() => void) | null>(null);

  const activeDef = VR_ZONES[zoneCode];
  const [cameraPose, setCameraPose] = useState<CameraMiniMapPose>(() => ({
    cadX: activeDef.spawnCad.x,
    cadY: activeDef.spawnCad.y,
    yawDeg: Math.round(((-activeDef.initialYaw * 180) / Math.PI + 720) % 360),
  }));

  const isEs = lang === 'es';
  const sqFtUnit = isEs ? 'pies²' : 'sq ft';
  const baseUnit = isEs ? 'ft zócalo' : 'ft base';

  const handleWalkJoystick = useCallback((x: number, y: number) => {
    joystickRef.current.moveX = x;
    joystickRef.current.moveY = y;
    joystickWakeRef.current?.();
  }, []);

  const handleLookJoystick = useCallback((x: number, y: number) => {
    joystickRef.current.lookX = x;
    joystickRef.current.lookY = y;
    joystickWakeRef.current?.();
  }, []);

  const handleTeleport = useCallback(
    (target: VrZoneCode) => {
      if (target === zoneCode) return;
      onChangeZone(target);
    },
    [zoneCode, onChangeZone]
  );

  // Sync URL & HUD cleanly when user walks across a doorway threshold
  const handleWalkIntoZone = useCallback(
    (nextZone: VrZoneCode) => {
      onChangeZone(nextZone);
    },
    [onChangeZone]
  );

  // Keyboard shortcuts: Esc exit, B blueprint, H hide dock, M mini-map, J joysticks, R reset, 1-6 jump zones
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onExitVr(zoneCode);
      } else if (e.key === 'b' || e.key === 'B') {
        setBlueprintMode((prev) => !prev);
      } else if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        setShowMiniMap((prev) => !prev);
      } else if (e.key === 'j' || e.key === 'J') {
        setShowJoysticks((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        setResetSignal((n) => n + 1);
      } else if (e.key >= '1' && e.key <= '6') {
        const idx = Number(e.key) - 1;
        const target = VR_ZONE_ORDER[idx];
        if (target) handleTeleport(target);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoneCode, onExitVr, handleTeleport]);

  return (
    <div
      className="fixed inset-0 z-40 bg-[#07101A] text-[#F2F6F9] overflow-hidden select-none"
      role="region"
      aria-label={isEs ? 'Recorrido 3D VR de Pisos División 09' : 'Division 09 3D VR Takeoff Experience'}
    >
      {/* Isolated Full-Viewport 1:1 Sheet A-101 3D WebGL Walkthrough */}
      {!webglUnavailable ? (
        <TakeoffVrCanvas
          zoneCode={zoneCode}
          blueprintMode={blueprintMode}
          resetSignal={resetSignal}
          exiting={exiting}
          joystickRef={joystickRef}
          joystickWakeRef={joystickWakeRef}
          onJumpToZone={handleTeleport}
          onWalkIntoZone={handleWalkIntoZone}
          onPortalsProjected={setPortalLabels}
          onCameraPoseChange={setCameraPose}
          onSceneReady={setSceneReady}
          onWebglError={() => setWebglUnavailable(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-[#07101A] flex flex-col items-center justify-center p-6 text-center">
          <img
            src={activeDef.swatchSrc}
            alt={isEs ? activeDef.nameEs : activeDef.nameEn}
            className="size-28 rounded-xl object-cover border border-[#1C2B3B] mb-4"
          />
          <p className="display text-2xl text-[#F2F6F9]">
            {activeDef.code} · {isEs ? activeDef.nameEs : activeDef.nameEn}
          </p>
          <p className="mt-1 text-sm text-[#A1B0BD]">
            {isEs
              ? 'WebGL no está disponible en este navegador.'
              : 'WebGL is unavailable in this browser.'}
          </p>
        </div>
      )}

      {/* Clean Architectural Loading Curtain while PBR Floor Maps Initialize */}
      {!webglUnavailable && !sceneReady && (
        <div className="pointer-events-none absolute inset-0 z-20 bg-[#07101A] flex flex-col items-center justify-center gap-2">
          <span className="font-mono text-xs text-[#4BAEED] tracking-widest">
            {activeDef.code} · {isEs ? 'CONSTRUYENDO PLANO 3D A-101' : 'BUILDING 1:1 SHEET A-101 3D'}
          </span>
          <span className="display text-2xl text-[#F2F6F9]">
            {isEs ? activeDef.spaceEs : activeDef.spaceEn}
          </span>
        </div>
      )}

      {/* Projected Clickable Doorway Portal Tags (Liquid Glass Droplets w/ Refraction) */}
      {!webglUnavailable && sceneReady && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {portalLabels.map((portal) =>
            portal.visible ? (
              <button
                key={portal.id}
                type="button"
                onClick={() => handleTeleport(portal.targetCode)}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                style={{
                  transform: `translate3d(${portal.screenX}px, ${portal.screenY}px, 0) translate(-50%, -100%)`,
                }}
                className={`pointer-events-auto absolute top-0 left-0 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer vr-liquid-glass vr-lg-text-shadow ${
                  portal.hovered ? 'vr-liquid-glass-active text-white' : 'text-white'
                }`}
              >
                <VrLiquidGlassLayers variant="pill" />
                <span className="relative z-10 flex items-center gap-2">
                  <span
                    className="size-2 rounded-full shrink-0 ring-1 ring-white/50"
                    style={{ backgroundColor: portal.hexColor }}
                    aria-hidden="true"
                  />
                  <span className="font-mono font-semibold">{portal.targetCode}</span>
                  <span className="text-white/60" aria-hidden="true">·</span>
                  <span>{isEs ? portal.labelEs : portal.labelEn}</span>
                </span>
              </button>
            ) : null
          )}
        </div>
      )}

      {/* Minimal Top Bar: Liquid Glass Zone Spec Card (Left) + Exit VR Liquid Glass Pill (Right) */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-30 px-4 sm:px-6 pt-4 sm:pt-5 flex items-start justify-between gap-3">
        <div
          onPointerMove={handleGlassPointerMove}
          onPointerLeave={handleGlassPointerLeave}
          className="pointer-events-auto rounded-2xl vr-liquid-glass px-3.5 py-2.5 max-w-[min(420px,68vw)]"
        >
          <VrLiquidGlassLayers variant="panel" />
          <div className="relative z-10 flex items-center gap-3 vr-lg-text-shadow">
            <img
              src={activeDef.swatchSrc}
              alt={isEs ? activeDef.nameEs : activeDef.nameEn}
              className="size-11 rounded-lg object-cover border border-white/40 shadow-md shrink-0 hidden sm:block"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[10.5px] sm:text-[11px] font-mono text-white/80">
                <span
                  className="size-2 rounded-xs shrink-0 ring-1 ring-white/50"
                  style={{ backgroundColor: activeDef.hexColor }}
                  aria-hidden="true"
                />
                <span className="font-semibold text-white">{activeDef.code}</span>
                <span aria-hidden="true">·</span>
                <span className="hidden xs:inline">CSI {activeDef.csiCode}</span>
                <span className="hidden xs:inline" aria-hidden="true">·</span>
                <span className="truncate">
                  {isEs ? 'Cuarto' : 'Room'} {activeDef.roomTag}
                </span>
              </div>
              <h1 className="display text-lg sm:text-2xl leading-tight text-white truncate">
                {isEs ? activeDef.nameEs : activeDef.nameEn} — {isEs ? activeDef.spaceEs : activeDef.spaceEn}
              </h1>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] sm:text-[11.5px] text-white/80 font-mono tabular-nums">
                <span className="text-[#7DD3FC] font-semibold">
                  {activeDef.areaSf.toLocaleString()} {sqFtUnit}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeDef.baseLf.toLocaleString()} {baseUnit}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onExitVr(zoneCode)}
          onPointerMove={handleGlassPointerMove}
          onPointerLeave={handleGlassPointerLeave}
          className="pointer-events-auto rounded-full vr-liquid-glass px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer vr-lg-text-shadow"
        >
          <VrLiquidGlassLayers variant="pill" />
          <span className="relative z-10 inline-flex items-center gap-2">
            <CloseIcon className="size-4 text-[#7DD3FC]" aria-hidden="true" />
            <span>{isEs ? 'Salir VR' : 'Exit VR'}</span>
            <span className="hidden sm:inline font-mono text-[11px] text-white/70">ESC</span>
          </span>
        </button>
      </div>

      {/* Live Interactive 1:1 Sheet A-101 Liquid Glass Mini Map (top-right below Exit VR, zero overlap w/ joysticks) */}
      {showMiniMap && !dockCollapsed && (
        <div className="fixed right-4 sm:right-6 top-[68px] sm:top-[74px] z-30">
          <TakeoffVrMiniMap
            currentZone={zoneCode}
            cameraPose={cameraPose}
            isEs={isEs}
            onSelectZone={handleTeleport}
            onClose={() => setShowMiniMap(false)}
          />
        </div>
      )}

      {/* Dual Liquid Glass Virtual Joysticks — Desktop (mouse) & Mobile (simultaneous multi-touch) */}
      {!webglUnavailable && sceneReady && showJoysticks && (
        <>
          <div
            className={`fixed left-4 sm:left-6 z-30 transition-[bottom] duration-300 ease-out ${
              dockCollapsed ? 'bottom-8' : 'bottom-[156px] sm:bottom-[118px]'
            }`}
          >
            <VrVirtualJoystick
              mode="walk"
              label={isEs ? 'Caminar' : 'Walk'}
              onVectorChange={handleWalkJoystick}
            />
          </div>

          <div
            className={`fixed right-4 sm:right-6 z-30 transition-[bottom] duration-300 ease-out ${
              dockCollapsed ? 'bottom-8' : 'bottom-[156px] sm:bottom-[118px]'
            }`}
          >
            <VrVirtualJoystick
              mode="look"
              label={isEs ? 'Mirar' : 'Look'}
              onVectorChange={handleLookJoystick}
            />
          </div>
        </>
      )}

      {/* Unified Collapsible Bottom Control Dock (Liquid Glass + Specular Reflection + Bevel Refraction) */}
      <div
        className={`fixed left-1/2 bottom-3 sm:bottom-4 z-30 -translate-x-1/2 w-[min(980px,94vw)] flex flex-col items-center transition-transform duration-300 ease-out ${
          dockCollapsed ? 'translate-y-[calc(100%-24px)]' : 'translate-y-0'
        }`}
      >
        <button
          type="button"
          onClick={() => setDockCollapsed((prev) => !prev)}
          onPointerMove={handleGlassPointerMove}
          onPointerLeave={handleGlassPointerLeave}
          aria-expanded={!dockCollapsed}
          className="rounded-t-xl border-b-0 vr-liquid-glass px-3.5 py-1 text-[11px] font-medium text-white/90 hover:text-white whitespace-nowrap cursor-pointer vr-lg-text-shadow"
        >
          <VrLiquidGlassLayers variant="pill" />
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <ChevronDownIcon
              className={`size-3.5 transition-transform duration-200 ${dockCollapsed ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
            <span>
              {dockCollapsed
                ? isEs
                  ? 'Mostrar controles'
                  : 'Show Controls'
                : isEs
                  ? 'Ocultar controles'
                  : 'Hide Controls'}
            </span>
          </span>
        </button>

        <div
          onPointerMove={handleGlassPointerMove}
          onPointerLeave={handleGlassPointerLeave}
          className="w-full rounded-2xl vr-liquid-glass px-3 py-2.5"
        >
          <VrLiquidGlassLayers variant="panel" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 vr-lg-text-shadow">
            {/* 6 Division 09 Zone Jump Controls */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5 sm:pb-0"
              role="group"
              aria-label={isEs ? 'Saltar a zona de piso' : 'Jump to flooring zone'}
            >
              {VR_ZONE_ORDER.map((code) => {
                const z = VR_ZONES[code];
                const isActive = code === zoneCode;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleTeleport(code)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'vr-lg-chip-active' : 'vr-lg-chip'
                    }`}
                  >
                    <span
                      className="size-2 rounded-full shrink-0 ring-1 ring-white/50"
                      style={{ backgroundColor: z.hexColor }}
                      aria-hidden="true"
                    />
                    <span className="font-mono">{code}</span>
                    <span className="hidden lg:inline font-normal opacity-90">
                      {isEs ? z.nameEs.split(' ')[0] : z.nameEn.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Mode & Utility Controls */}
            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
              <button
                type="button"
                onClick={() => setShowJoysticks((prev) => !prev)}
                aria-pressed={showJoysticks}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  showJoysticks ? 'vr-lg-chip-toggle-on' : 'vr-lg-chip'
                }`}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="size-3.5"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="8" cy="8" r="2.2" fill="currentColor" />
                </svg>
                <span>{isEs ? 'Controles' : 'Joysticks'}</span>
              </button>

              <button
                type="button"
                onClick={() => setBlueprintMode((prev) => !prev)}
                aria-pressed={blueprintMode}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  blueprintMode ? 'vr-lg-chip-toggle-on' : 'vr-lg-chip'
                }`}
              >
                <LayersIcon className="size-3.5" aria-hidden="true" />
                <span>
                  {blueprintMode
                    ? isEs
                      ? 'CAD: ON'
                      : 'Blueprint: ON'
                    : isEs
                      ? 'Plano CAD'
                      : 'Blueprint'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowMiniMap((prev) => !prev)}
                aria-pressed={showMiniMap}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  showMiniMap ? 'vr-lg-chip-toggle-on' : 'vr-lg-chip'
                }`}
              >
                <MapIcon className="size-3.5" aria-hidden="true" />
                <span>{isEs ? 'Mapa' : 'Mini Map'}</span>
              </button>

              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                aria-label={isEs ? 'Restablecer cámara' : 'Reset camera view'}
                title={isEs ? 'Restablecer vista (R)' : 'Reset view (R)'}
                className="inline-flex items-center justify-center p-2 rounded-xl vr-lg-chip cursor-pointer"
              >
                <RotateCcwIcon className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Quiet 1-line Interaction Hint Pill (legible over bright floors & sunlit windows) */}
        <p className="mt-1.5 px-3 py-0.5 rounded-full bg-[#07101A]/42 backdrop-blur-md border border-white/20 text-[10.5px] sm:text-[11px] text-white/90 font-sans tracking-wide text-center vr-lg-text-shadow">
          {isEs
            ? 'Usa los joysticks o WASD para caminar · Arrastra o usa el joystick derecho para mirar 360°'
            : 'Use joysticks or WASD to walk · Drag or right stick to look 360° · Walk through any doorway'}
        </p>
      </div>
    </div>
  );
}
