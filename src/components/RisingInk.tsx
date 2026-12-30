import { useEffect, useRef } from 'react';

export interface RisingInkProps {
  text: string;
  tone?: 'light' | 'dark';
  radius?: number;
  maxLift?: number;
  className?: string;
}

export function RisingInk({
  text,
  tone = 'light',
  radius = 135,
  maxLift = 12,
  className = '',
}: RisingInkProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return undefined;

    const chars = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-ri-char]'));
    if (!chars.length) return undefined;

    const state = chars.map(() => ({ lift: 0, rx: 0, ry: 0 }));
    let centers: Array<{ cx: number; cy: number }> = [];
    let rectsDirty = true;
    let pointer = { active: false, x: 0, y: 0 };
    let raf = 0;

    const shadowColor =
      tone === 'dark' ? 'rgba(0, 0, 0, 0.72)' : 'rgba(7, 16, 26, 0.24)';

    const measureCenters = () => {
      // Single batched DOM read pass (zero interleaved writes = zero layout thrashing)
      centers = chars.map((node) => {
        const rect = node.getBoundingClientRect();
        return {
          cx: rect.left + rect.width / 2,
          cy: rect.top + rect.height / 2,
        };
      });
      rectsDirty = false;
    };

    const step = () => {
      raf = 0;
      let moving = false;

      if (pointer.active && rectsDirty) {
        measureCenters();
      }

      for (let i = 0; i < chars.length; i++) {
        const node = chars[i];
        const st = state[i];
        let targetLift = 0;
        let targetRx = 0;
        let targetRy = 0;

        if (pointer.active && centers[i]) {
          const { cx, cy } = centers[i];
          const dx = pointer.x - cx;
          const dy = pointer.y - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < radius) {
            const t = 1 - dist / radius;
            const ease = t * t * (3 - 2 * t);
            targetLift = ease * maxLift;
            targetRx = (-dy / radius) * 18 * ease;
            targetRy = (dx / radius) * 18 * ease;
          }
        }

        const lerp = pointer.active ? 0.22 : 0.14;
        st.lift += (targetLift - st.lift) * lerp;
        st.rx += (targetRx - st.rx) * lerp;
        st.ry += (targetRy - st.ry) * lerp;

        if (
          Math.abs(targetLift - st.lift) > 0.04 ||
          Math.abs(targetRx - st.rx) > 0.04 ||
          Math.abs(targetRy - st.ry) > 0.04 ||
          st.lift > 0.05
        ) {
          moving = true;
        }

        if (st.lift < 0.03 && !pointer.active) {
          st.lift = 0;
          st.rx = 0;
          st.ry = 0;
          node.style.transform = '';
          node.style.textShadow = '';
        } else {
          const p = st.lift / maxLift;
          const scale = 1 + p * 0.055;
          const z = st.lift * 1.4;
          node.style.transform = `translate3d(0px, ${(-st.lift).toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          const shadowY = (st.lift * 0.95).toFixed(1);
          const shadowBlur = (st.lift * 1.15).toFixed(1);
          node.style.textShadow = `0 ${shadowY}px ${shadowBlur}px ${shadowColor}`;
        }
      }

      if (moving || pointer.active) {
        raf = requestAnimationFrame(step);
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const markDirty = () => {
      rectsDirty = true;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      rectsDirty = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer = { active: true, x: e.clientX, y: e.clientY };
      wake();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      wake();
    };

    el.addEventListener('pointerenter', onPointerEnter);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', markDirty, { passive: true });
    window.addEventListener('resize', markDirty, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', onPointerEnter);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', markDirty);
      window.removeEventListener('resize', markDirty);
    };
  }, [text, tone, radius, maxLift]);

  const words = text.split(' ');

  return (
    <span
      ref={containerRef}
      aria-label={text}
      style={{ perspective: '700px' }}
      className={`inline-block max-w-full whitespace-normal cursor-default select-none ${className}`}
    >
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map((ch, cIdx) => (
            <span
              key={`${wIdx}-${cIdx}`}
              data-ri-char=""
              className="inline-block will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {ch}
            </span>
          ))}
          {wIdx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

export default RisingInk;
