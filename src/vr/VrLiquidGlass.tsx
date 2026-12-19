import { useMemo, type PointerEvent as ReactPointerEvent } from 'react';

/**
 * Generates an exact SDF rounded-rectangle bevel + subtle convex liquid-lens normal map
 * matching the physical glass optics of Folder.jsx's WebGL GLASS shader:
 *   bend = -n * pow(t, 2) * strength + (center - pos) * lens
 *
 * Red channel encodes X displacement (128 = 0), Green channel encodes Y displacement (128 = 0).
 * Inward-pointing normals along the curved rim guarantee distortion samples inside the backdrop
 * with zero black-edge clamping artifacts.
 */
function generateBevelNormalMap(
  width: number,
  height: number,
  cornerRadiusRatio: number,
  bevelRatio: number,
  bevelStrength: number,
  lensStrength: number
): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(width, height);
  const data = img.data;

  const minDim = Math.min(width, height);
  const ax = width / minDim;
  const ay = height / minDim;
  const radius = Math.min(ax, ay) * cornerRadiusRatio;
  const bevel = Math.min(ax, ay) * bevelRatio;

  const sdf = (sx: number, sy: number): number => {
    const qx = Math.abs(sx) - (ax - radius);
    const qy = Math.abs(sy) - (ay - radius);
    const outDist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
    const inDist = Math.min(Math.max(qx, qy), 0);
    return outDist + inDist - radius;
  };

  const eps = 0.012;

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    const py = (v - 0.5) * 2;
    const sy = py * ay;

    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const px = (u - 0.5) * 2;
      const sx = px * ax;

      const d = sdf(sx, sy);
      const inside = Math.max(0, -d);

      // Outward SDF gradient normal
      const gx = sdf(sx + eps, sy) - sdf(sx - eps, sy);
      const gy = sdf(sx, sy + eps) - sdf(sx, sy - eps);
      const len = Math.hypot(gx, gy) || 1;
      const nx = gx / len;
      const ny = gy / len;

      // Smooth cubic/quadratic bevel curvature along perimeter (0 in center -> 1 at glass rim)
      const t = 1 - Math.min(1, inside / bevel);
      const bevelCurve = t * t * (0.45 + 0.55 * t);

      // Gentle liquid organic wave + convex magnifying lens bow across the glass body
      const liquidRippleX = Math.sin(v * Math.PI * 2 + u * Math.PI) * 0.045 * (1 - t * 0.5);
      const liquidRippleY = Math.cos(u * Math.PI * 2 - v * Math.PI) * 0.045 * (1 - t * 0.5);

      // Inward bevel refraction (-n bends edges inward like convex thick crystal glass)
      const dx = Math.max(
        -1,
        Math.min(1, -nx * bevelCurve * bevelStrength - px * lensStrength + liquidRippleX)
      );
      const dy = Math.max(
        -1,
        Math.min(1, -ny * bevelCurve * bevelStrength - py * lensStrength + liquidRippleY)
      );

      const idx = (y * width + x) * 4;
      data[idx] = Math.round(128 + dx * 127);
      data[idx + 1] = Math.round(128 + dy * 127);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Mounts hidden SVG optical refraction & chromatic dispersion filters for VR Liquid Glass HUDs.
 * Referenced via CSS `backdrop-filter: url(#vr-liquid-glass-refract)` / `url(#vr-liquid-glass-pill)`.
 */
export function VrLiquidGlassDefs() {
  const maps = useMemo(() => {
    const panel = generateBevelNormalMap(256, 256, 0.24, 0.42, 0.92, 0.16);
    const pill = generateBevelNormalMap(256, 128, 0.72, 0.56, 0.88, 0.14);
    return { panel, pill };
  }, []);

  if (!maps.panel || !maps.pill) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed w-0 h-0 overflow-hidden opacity-0"
    >
      <defs>
        {/* Curved thick-bevel optical refraction + prismatic RGB edge dispersion for panels/cards */}
        <filter
          id="vr-liquid-glass-refract"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={maps.panel}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="bevelMap"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="bevelMap"
            scale="28"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispR"
          />
          <feColorMatrix
            in="dispR"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="chanR"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="bevelMap"
            scale="23"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispG"
          />
          <feColorMatrix
            in="dispG"
            type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="chanG"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="bevelMap"
            scale="18"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispB"
          />
          <feColorMatrix
            in="dispB"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="chanB"
          />

          <feBlend in="chanR" in2="chanG" mode="screen" result="rg" />
          <feBlend in="rg" in2="chanB" mode="screen" result="rgb" />
          <feGaussianBlur in="rgb" stdDeviation="0.85" />
        </filter>

        {/* Compact pill/droplet refraction + chromatic split for floating buttons & doorway portals */}
        <filter
          id="vr-liquid-glass-pill"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={maps.pill}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="pillMap"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="pillMap"
            scale="20"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispR"
          />
          <feColorMatrix
            in="dispR"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="chanR"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="pillMap"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispG"
          />
          <feColorMatrix
            in="dispG"
            type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="chanG"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="pillMap"
            scale="12"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispB"
          />
          <feColorMatrix
            in="dispB"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="chanB"
          />

          <feBlend in="chanR" in2="chanG" mode="screen" result="rg" />
          <feBlend in="rg" in2="chanB" mode="screen" result="rgb" />
          <feGaussianBlur in="rgb" stdDeviation="0.65" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Updates cursor-tracked specular glass reflection coordinates directly on the DOM node
 * (zero React re-renders) so highlights glide smoothly across every floating HUD surface.
 */
export function handleGlassPointerMove(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  el.style.setProperty('--lg-mx', `${x.toFixed(1)}%`);
  el.style.setProperty('--lg-my', `${y.toFixed(1)}%`);
  el.style.setProperty('--lg-active', '1');
}

export function handleGlassPointerLeave(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty('--lg-active', '0');
}

/**
 * Shared optical backdrop + refraction distortion + specular reflection overlay layers.
 * Place directly inside any `relative overflow-hidden vr-liquid-glass*` container.
 */
export function VrLiquidGlassLayers({ variant = 'panel' }: { variant?: 'panel' | 'pill' }) {
  return (
    <>
      <span className="vr-lg-backdrop" aria-hidden="true" />
      <span
        className={variant === 'pill' ? 'vr-lg-refract-pill' : 'vr-lg-refract'}
        aria-hidden="true"
      />
      <span className="vr-lg-sheen" aria-hidden="true" />
    </>
  );
}
