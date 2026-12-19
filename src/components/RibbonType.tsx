import { useEffect, useId, useRef } from 'react';

interface RibbonTypeProps {
  primaryText: string;
  secondaryText?: string;
  className?: string;
}

function buildWavePath(
  width: number,
  centerY: number,
  amplitude: number,
  phase: number,
  cycles: number
): string {
  const steps = 48;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = -80 + t * (width + 160);
    const y = centerY + Math.sin(t * Math.PI * 2 * cycles + phase) * amplitude;
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(' ');
}

function buildRibbonBand(
  width: number,
  centerY: number,
  amplitude: number,
  phase: number,
  cycles: number,
  halfThickness: number
): string {
  const steps = 48;
  const topPts: string[] = [];
  const botPts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = -80 + t * (width + 160);
    const wave = Math.sin(t * Math.PI * 2 * cycles + phase);
    const twist = Math.cos(t * Math.PI * 2 * cycles + phase);
    const localHalf = halfThickness * (0.86 + 0.14 * Math.abs(twist));
    const y = centerY + wave * amplitude;
    topPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(y - localHalf).toFixed(1)}`);
    botPts.unshift(`L ${x.toFixed(1)} ${(y + localHalf).toFixed(1)}`);
  }
  return `${topPts.join(' ')} ${botPts.join(' ')} Z`;
}

export function RibbonType({
  primaryText,
  secondaryText,
  className = '',
}: RibbonTypeProps) {
  const uid = useId().replace(/:/g, '');
  const backBandRef = useRef<SVGPathElement>(null);
  const backPathRef = useRef<SVGPathElement>(null);
  const backTextRef = useRef<SVGTextPathElement>(null);
  const frontBandRef = useRef<SVGPathElement>(null);
  const frontTopRimRef = useRef<SVGPathElement>(null);
  const frontPathRef = useRef<SVGPathElement>(null);
  const frontTextRef = useRef<SVGTextPathElement>(null);

  const repeatedPrimary = `${primaryText}   ✦   `.repeat(7);
  const repeatedSecondary = `${secondaryText ?? primaryText}   ✦   `.repeat(7);

  useEffect(() => {
    const W = 1600;
    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const renderFrame = (timeSec: number) => {
      const phaseFront = timeSec * 1.1;
      const phaseBack = -timeSec * 0.8 + 1.4;

      if (backBandRef.current) {
        backBandRef.current.setAttribute(
          'd',
          buildRibbonBand(W, 50, 7.5, phaseBack, 1.35, 13)
        );
      }
      if (backPathRef.current) {
        backPathRef.current.setAttribute(
          'd',
          buildWavePath(W, 54.5, 7.5, phaseBack, 1.35)
        );
      }
      if (frontBandRef.current) {
        frontBandRef.current.setAttribute(
          'd',
          buildRibbonBand(W, 47, 9, phaseFront, 1.5, 14.5)
        );
      }
      if (frontTopRimRef.current) {
        frontTopRimRef.current.setAttribute(
          'd',
          buildWavePath(W, 33.5, 9, phaseFront, 1.5)
        );
      }
      if (frontPathRef.current) {
        frontPathRef.current.setAttribute(
          'd',
          buildWavePath(W, 52, 9, phaseFront, 1.5)
        );
      }

      if (!reduce) {
        const frontOffset = -((timeSec * 3.6) % 24);
        const backOffset = -24 + ((timeSec * 2.4) % 24);
        frontTextRef.current?.setAttribute('startOffset', `${frontOffset.toFixed(2)}%`);
        backTextRef.current?.setAttribute('startOffset', `${backOffset.toFixed(2)}%`);
      }
    };

    renderFrame(0);
    if (reduce) return undefined;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      renderFrame((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-label={primaryText}
      className={`relative w-full overflow-hidden bg-background select-none -my-1 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/70 to-card"
      />

      <svg
        viewBox="0 0 1600 96"
        preserveAspectRatio="xMidYMid slice"
        className="relative z-10 w-full h-[64px] sm:h-[76px] lg:h-[84px] block"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`satin-back-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#005A94" />
            <stop offset="28%" stopColor="#0071B6" />
            <stop offset="52%" stopColor="#1287CF" />
            <stop offset="76%" stopColor="#0071B6" />
            <stop offset="100%" stopColor="#005288" />
          </linearGradient>

          <linearGradient id={`satin-front-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4C430" />
            <stop offset="22%" stopColor="#FEF08A" />
            <stop offset="48%" stopColor="#FDE047" />
            <stop offset="74%" stopColor="#FEF5A8" />
            <stop offset="100%" stopColor="#F2C22E" />
          </linearGradient>

          <filter id={`ribbon-shadow-${uid}`} x="-5%" y="-25%" width="110%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#07101A" floodOpacity="0.14" />
          </filter>

          <path id={`back-text-path-${uid}`} ref={backPathRef} d="" fill="none" />
          <path id={`front-text-path-${uid}`} ref={frontPathRef} d="" fill="none" />
        </defs>

        <g transform="rotate(-1.1 800 48)" filter={`url(#ribbon-shadow-${uid})`}>
          <path
            ref={backBandRef}
            fill={`url(#satin-back-${uid})`}
            stroke="#004470"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <text
            fill="#FAFCFE"
            fillOpacity="0.95"
            fontFamily="'Barlow Condensed', sans-serif"
            fontSize="15"
            fontWeight="700"
            letterSpacing="0.09em"
          >
            <textPath
              ref={backTextRef}
              href={`#back-text-path-${uid}`}
              startOffset="-14%"
            >
              {repeatedSecondary}
            </textPath>
          </text>
        </g>

        <g transform="rotate(0.9 800 48)" filter={`url(#ribbon-shadow-${uid})`}>
          <path
            ref={frontBandRef}
            fill={`url(#satin-front-${uid})`}
            stroke="#CA9A16"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            ref={frontTopRimRef}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <text
            fill="#07101A"
            fontFamily="'Barlow Condensed', sans-serif"
            fontSize="16.5"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            <textPath
              ref={frontTextRef}
              href={`#front-text-path-${uid}`}
              startOffset="-6%"
            >
              {repeatedPrimary}
            </textPath>
          </text>
        </g>
      </svg>
    </div>
  );
}

export default RibbonType;
