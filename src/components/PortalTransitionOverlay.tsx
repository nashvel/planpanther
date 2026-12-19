import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { VR_ZONES, type VrZoneCode } from '../vr/vrZonesConfig';
import { VrLiquidGlassLayers } from '../vr/VrLiquidGlass';
import { useLanguage } from '../context/LanguageContext';
import { GridScanLite } from './GridScanLite';

export interface PortalRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface PortalTransitionState {
  id: number;
  direction: 'in' | 'out';
  zoneCode: VrZoneCode;
  originRect: PortalRect | null;
}

interface PortalTransitionOverlayProps {
  transition: PortalTransitionState | null;
  onMidpoint: (transition: PortalTransitionState) => void;
  onComplete: (transition: PortalTransitionState) => void;
}

export function PortalTransitionOverlay({
  transition,
  onMidpoint,
  onComplete,
}: PortalTransitionOverlayProps) {
  const { lang } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const scanWrapRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const callbacksRef = useRef({ onMidpoint, onComplete });
  callbacksRef.current = { onMidpoint, onComplete };

  useEffect(() => {
    if (!transition) return;

    const root = rootRef.current;
    const scanWrap = scanWrapRef.current;
    const badge = badgeRef.current;
    if (!root || !scanWrap || !badge) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const tl = gsap.timeline({
        onComplete: () => callbacksRef.current.onComplete(transition),
      });
      tl.fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: 'power2.out' })
        .call(() => callbacksRef.current.onMidpoint(transition))
        .to(root, { opacity: 0, duration: 0.18, ease: 'power2.in' });
      return () => {
        tl.kill();
      };
    }

    const tl = gsap.timeline({
      onComplete: () => callbacksRef.current.onComplete(transition),
    });

    if (transition.direction === 'in') {
      // Lightweight GridScan LiDAR sweep into 3D VR space
      gsap.set(root, { opacity: 0 });
      gsap.set(scanWrap, { scale: 0.96, opacity: 1 });
      gsap.set(badge, { opacity: 0, y: 10, scale: 0.94 });

      tl.to(root, { opacity: 1, duration: 0.16, ease: 'power2.out' }, 0)
        .to(scanWrap, { scale: 1.04, duration: 0.56, ease: 'power1.inOut' }, 0)
        .to(badge, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: 'power2.out' }, 0.08)
        .call(() => callbacksRef.current.onMidpoint(transition), undefined, 0.54)
        .to(scanWrap, { scale: 1.14, opacity: 0, duration: 0.34, ease: 'power2.in' }, 0.62)
        .to(badge, { opacity: 0, scale: 1.06, duration: 0.22, ease: 'power2.in' }, 0.58)
        .to(root, { opacity: 0, duration: 0.32, ease: 'power2.out' }, 0.64);
    } else {
      // Quick reverse GridScan sweep returning cleanly to the MacBook floorplan
      gsap.set(root, { opacity: 0 });
      gsap.set(scanWrap, { scale: 1.08, opacity: 1 });
      gsap.set(badge, { opacity: 0, scale: 1.04 });

      tl.to(root, { opacity: 1, duration: 0.14, ease: 'power2.out' }, 0)
        .to(scanWrap, { scale: 0.98, duration: 0.42, ease: 'power2.inOut' }, 0)
        .to(badge, { opacity: 1, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.04)
        .call(() => callbacksRef.current.onMidpoint(transition), undefined, 0.36)
        .to(scanWrap, { scale: 0.92, opacity: 0, duration: 0.28, ease: 'power2.out' }, 0.42)
        .to(badge, { opacity: 0, scale: 0.94, duration: 0.18, ease: 'power2.in' }, 0.4)
        .to(root, { opacity: 0, duration: 0.28, ease: 'power2.out' }, 0.44);
    }

    return () => {
      tl.kill();
    };
  }, [transition]);

  if (!transition) return null;

  const zone = VR_ZONES[transition.zoneCode];
  const isEs = lang === 'es';
  const isIn = transition.direction === 'in';

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden bg-[#060D16] flex items-center justify-center"
    >
      {/* Lightweight Single-Pass WebGL2 GridScan LiDAR Room Transition */}
      <div ref={scanWrapRef} className="absolute inset-0 will-change-transform">
        <GridScanLite
          key={transition.id}
          linesColor="#334B63"
          scanColor="#7dd3fc"
          cells={8}
          depth={3.2}
          direction={isIn ? 'forward' : 'backward'}
          duration={isIn ? 0.9 : 0.68}
        />
      </div>

      {/* Liquid Glass Center Zone Readout */}
      <div
        ref={badgeRef}
        className="relative z-10 rounded-2xl vr-liquid-glass px-6 py-3.5 text-center"
      >
        <VrLiquidGlassLayers variant="panel" />
        <div className="relative z-10 vr-lg-text-shadow">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#7DD3FC] mb-0.5">
            <span
              className="size-2 rounded-full ring-1 ring-white/60"
              style={{ backgroundColor: zone.hexColor }}
            />
            <span>
              {isIn
                ? isEs
                  ? `ESCANEANDO 3D · ${zone.code}`
                  : `SCANNING 3D · ${zone.code}`
                : isEs
                  ? 'VOLVIENDO AL PLANO'
                  : 'RETURNING TO TAKEOFF'}
            </span>
          </div>
          <div className="display text-2xl text-white">
            {isEs ? zone.spaceEs : zone.spaceEn}
          </div>
        </div>
      </div>
    </div>
  );
}
