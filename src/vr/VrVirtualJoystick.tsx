import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import {
  VrLiquidGlassLayers,
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from './VrLiquidGlass';

export interface VrJoystickState {
  /** Left Walk stick: x = strafe (-1 left .. +1 right), y = forward (-1 back .. +1 forward) */
  moveX: number;
  moveY: number;
  /** Right Look stick: x = turn (-1 left .. +1 right), y = pitch (-1 down .. +1 up) */
  lookX: number;
  lookY: number;
}

interface VrVirtualJoystickProps {
  mode: 'walk' | 'look';
  label: string;
  onVectorChange: (x: number, y: number) => void;
}

const DEADZONE = 0.08;

/**
 * Tactile Liquid Glass virtual thumbstick supporting both desktop mouse-drag and mobile multi-touch.
 * Uses direct DOM transforms + pointer capture so dragging runs at 60fps with zero React re-renders.
 */
export function VrVirtualJoystick({ mode, label, onVectorChange }: VrVirtualJoystickProps) {
  const padRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const onVectorRef = useRef(onVectorChange);
  onVectorRef.current = onVectorChange;

  useEffect(() => {
    return () => {
      onVectorRef.current(0, 0);
    };
  }, []);

  const updateFromClient = (clientX: number, clientY: number) => {
    const pad = padRef.current;
    const knob = knobRef.current;
    if (!pad || !knob) return;

    const rect = pad.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxRadius = rect.width * 0.34;

    const rawDx = clientX - cx;
    const rawDy = clientY - cy;
    const dist = Math.hypot(rawDx, rawDy);
    const clampedDist = Math.min(dist, maxRadius);
    const angle = Math.atan2(rawDy, rawDx);

    const knobX = Math.cos(angle) * clampedDist;
    const knobY = Math.sin(angle) * clampedDist;

    knob.style.transform = `translate3d(${knobX.toFixed(1)}px, ${knobY.toFixed(1)}px, 0) scale(1.06)`;
    knob.dataset.active = 'true';

    // Update Liquid Glass specular catchlight to follow the thumb
    const mx = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const my = ((clientY - rect.top) / Math.max(1, rect.height)) * 100;
    pad.style.setProperty('--lg-mx', `${Math.max(0, Math.min(100, mx)).toFixed(1)}%`);
    pad.style.setProperty('--lg-my', `${Math.max(0, Math.min(100, my)).toFixed(1)}%`);
    pad.style.setProperty('--lg-active', '1');

    const normMag = clampedDist / Math.max(1, maxRadius);
    if (normMag < DEADZONE) {
      onVectorRef.current(0, 0);
      return;
    }

    // Smooth non-linear response curve so slight nudges give precision control
    const scaledMag = Math.pow((normMag - DEADZONE) / (1 - DEADZONE), 1.25);
    const outX = Math.cos(angle) * scaledMag;
    // Invert screen Y so pushing UP produces +1 (forward / look up)
    const outY = -Math.sin(angle) * scaledMag;
    onVectorRef.current(outX, outY);
  };

  const resetKnob = () => {
    activePointerIdRef.current = null;
    const knob = knobRef.current;
    const pad = padRef.current;
    if (knob) {
      knob.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
      knob.dataset.active = 'false';
    }
    if (pad) {
      pad.style.setProperty('--lg-active', '0');
    }
    onVectorRef.current(0, 0);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (activePointerIdRef.current !== null) return;
    e.stopPropagation();
    e.preventDefault();
    activePointerIdRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClient(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current === e.pointerId) {
      e.stopPropagation();
      e.preventDefault();
      updateFromClient(e.clientX, e.clientY);
      return;
    }
    if (e.pointerType === 'mouse') {
      handleGlassPointerMove(e);
    }
  };

  const handlePointerUpOrCancel = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    resetKnob();
  };

  return (
    <div className="flex flex-col items-center gap-1.5 select-none">
      <div
        ref={padRef}
        role="application"
        aria-label={mode === 'walk' ? 'Walk movement joystick' : 'Look camera joystick'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onPointerLeave={(e) => {
          if (activePointerIdRef.current === null) {
            handleGlassPointerLeave(e);
          }
        }}
        className="size-[98px] sm:size-[112px] rounded-full vr-liquid-glass flex items-center justify-center touch-none cursor-grab active:cursor-grabbing"
      >
        <VrLiquidGlassLayers variant="pill" />

        {/* Subtle Inner Compass Ring & Directional Ticks */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 w-full h-full"
        >
          <circle
            cx="50"
            cy="50"
            r="35"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            strokeDasharray={mode === 'walk' ? '3 4' : 'none'}
          />
          {/* Top / Bottom / Left / Right directional micro-chevrons */}
          <path d="M46 15 L50 10 L54 15" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 85 L50 90 L54 85" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 46 L10 50 L15 54" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M85 46 L90 50 L85 54" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Liquid Glass Tactile Thumb Puck */}
        <div
          ref={knobRef}
          data-active="false"
          className="pointer-events-none relative z-20 size-10 sm:size-11 rounded-full border border-white/75 transition-transform duration-75 ease-out data-[active=true]:duration-0 flex items-center justify-center"
          style={{
            background:
              mode === 'walk'
                ? 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.88) 0%, rgba(125,211,252,0.58) 38%, rgba(0,113,182,0.72) 100%)'
                : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.88) 0%, rgba(226,232,240,0.48) 40%, rgba(15,32,52,0.74) 100%)',
            boxShadow:
              '0 8px 18px -4px rgba(4,10,18,0.65), inset 0 1.5px 2px rgba(255,255,255,0.95), inset -1.5px -1.5px 3px rgba(75,174,237,0.45)',
          }}
        >
          <span className="size-2 rounded-full bg-white/90 shadow-sm" aria-hidden="true" />
        </div>
      </div>

      {/* Crisp Micro-Label */}
      <span className="px-2.5 py-0.5 rounded-full bg-[#07101A]/46 backdrop-blur-md border border-white/25 text-[10px] font-mono font-semibold tracking-widest uppercase text-white/90 vr-lg-text-shadow">
        {label}
      </span>
    </div>
  );
}
