import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * Ultra-lightweight single-pass WebGL2 GridScan shader adapted from React Bits <GridScan />.
 * Computes the 3D wireframe room, LiDAR scan laser, trailing wall wake, sparkling LiDAR points,
 * glossy floor reflection, and analytic bloom in ONE draw call with ZERO extra framebuffers.
 */
const FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;

uniform float uAspect;
uniform float uPixel;
uniform vec3 uEye;
uniform float uDepth;
uniform vec3 uCell;
uniform float uThick;
uniform float uDot;
uniform vec3 uLineColor;
uniform vec3 uScanColor;
uniform vec3 uCoreColor;
uniform float uFade;
uniform float uScanZ;
uniform float uScanDir;
uniform float uScanAlpha;
uniform float uScanWidth;
uniform float uTrail;
uniform float uReveal;
uniform float uReflect;
uniform float uShade;
uniform float uGlow;
uniform float uTime;

in vec2 vUv;
out vec4 outColor;

struct Light {
  float grid;
  float fade;
  float core;
  float trail;
  float spill;
  float reveal;
};

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 hash2(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float gridLine(float across, float period, float fa) {
  float u = across / period;
  float du = fa / period;
  float d = abs(fract(u + 0.5) - 0.5) / max(du, 1e-5);
  float dense = smoothstep(0.1, 0.4, du);
  float cov = clamp(uThick + 0.5 - d, 0.0, 1.0);
  float mean = min(1.0, 2.0 * uThick * du);
  return mix(cov, mean, dense);
}

float depthFade(float z) {
  float n = clamp(z / uDepth, 0.0, 1.0);
  return mix(1.0, (exp(-3.0 * n) - 0.0497871) / 0.9502129, uFade);
}

vec3 projectPoint(vec3 eye, vec3 o, int face, float plane) {
  vec3 d = o - eye;
  float t = face == 0 ? (plane - o.x) / d.x : (face == 1 ? (plane - o.y) / d.y : (plane - o.z) / d.z);
  return o + d * t;
}

void traceRoom(vec3 o, vec3 d, out int face, out float plane, out vec3 h) {
  float sx = d.x > 0.0 ? 0.5 * uAspect : -0.5 * uAspect;
  float sy = d.y > 0.0 ? 0.5 : -0.5;
  float tx = abs(d.x) > 1e-6 ? (sx - o.x) / d.x : 1e9;
  float ty = abs(d.y) > 1e-6 ? (sy - o.y) / d.y : 1e9;
  float t = (uDepth - o.z) / d.z;
  face = 2;
  plane = uDepth;
  if (tx < t) {
    face = 0;
    plane = sx;
    t = tx;
  }
  if (ty < t) {
    face = 1;
    plane = sy;
    t = ty;
  }
  h = o + d * t;
}

vec2 faceUv(vec3 h, int face) {
  if (face == 0) return vec2(h.z, h.y + 0.5);
  if (face == 1) return vec2(h.x + 0.5 * uAspect, h.z);
  return vec2(h.x + 0.5 * uAspect, h.y + 0.5);
}

Light illuminate(vec3 h, int face, vec2 uv, vec2 foot, float blur) {
  Light l;
  vec2 cell = face == 0 ? uCell.zy : (face == 1 ? uCell.xz : uCell.xy);
  vec2 f = foot * blur;
  float minor = max(gridLine(uv.x, cell.x, f.x), gridLine(uv.y, cell.y, f.y));
  float major = max(gridLine(uv.x, cell.x * 4.0, f.x), gridLine(uv.y, cell.y * 4.0, f.y));
  l.grid = max(minor * 0.72, major) / blur;
  float z = h.z;
  l.fade = depthFade(z);
  l.reveal = smoothstep(uReveal, uReveal - 0.28, z);
  float zFoot = face == 0 ? f.x : (face == 1 ? f.y : 0.0);
  float width = max(uScanWidth, zFoot * 1.1);
  float dz = z - uScanZ;
  l.core = exp(-dz * dz / (width * width)) * (face == 2 ? 0.55 : 1.0) * uScanAlpha;
  float behind = -dz * uScanDir;
  l.trail = exp(-max(behind, 0.0) / uTrail) * smoothstep(-width, width * 0.5, behind) * uScanAlpha;
  l.spill = exp(-dz * dz / 0.055) * uScanAlpha;
  return l;
}

void over(inout vec4 acc, vec3 color, float alpha) {
  alpha = clamp(alpha, 0.0, 1.0);
  acc = vec4(color * alpha, alpha) + acc * (1.0 - alpha);
}

void paint(inout vec4 color, Light l, float gain, float lift) {
  float base = l.grid * l.fade * l.reveal * lift;
  float far = l.fade * l.reveal * gain;
  float lit = l.grid * (l.core * 1.35 + l.trail * 0.85) * far;
  float sheen = (l.core * 0.18 + l.spill * 0.08 + l.trail * 0.045) * far;
  float laser = l.core * far;
  over(color, uLineColor, base);
  over(color, uScanColor, sheen);
  over(color, uScanColor, lit);
  over(color, uCoreColor, laser * 0.95);
  // Single-pass analytic bloom halo around the laser plane (replaces multi-FBO bloom)
  float halo = (l.spill * 0.24 + l.core * 0.42 + lit * 0.16) * far * uGlow;
  color.rgb += uScanColor * halo * 0.65;
}

void main() {
  vec3 p = vec3((vUv.x - 0.5) * uAspect, vUv.y - 0.5, 0.0);
  vec3 d = p - uEye;
  int face;
  float plane;
  vec3 h;
  traceRoom(p, d, face, plane, h);

  vec3 hx = projectPoint(uEye, p + vec3(uPixel, 0.0, 0.0), face, plane);
  vec3 hy = projectPoint(uEye, p + vec3(0.0, uPixel, 0.0), face, plane);
  vec2 uv = faceUv(h, face);
  vec2 ux = faceUv(hx, face) - uv;
  vec2 uy = faceUv(hy, face) - uv;
  vec2 foot = vec2(length(vec2(ux.x, uy.x)), length(vec2(ux.y, uy.y)));
  Light l = illuminate(h, face, uv, foot, 1.0);

  vec4 color = vec4(0.0);

  // Subtle architectural corner occlusion and wall depth shading
  if (uShade > 0.0) {
    vec2 gaps = face == 0
      ? vec2(0.5 - abs(h.y), uDepth - h.z)
      : (face == 1 ? vec2(0.5 * uAspect - abs(h.x), uDepth - h.z) : vec2(0.5 * uAspect - abs(h.x), 0.5 - abs(h.y)));
    vec2 crease = 1.0 - exp(-max(gaps, 0.0) / 0.16);
    float occlusion = crease.x * crease.y;
    float lamp = 1.0 / (1.0 + h.z * h.z * 0.85);
    float tilt = face == 1 ? (plane < 0.0 ? 1.1 : 0.85) : (face == 2 ? 0.8 : 1.0);
    float glowSpill = (l.spill * 0.55 + l.trail * 0.16) * l.reveal * l.fade;
    over(color, vec3(1.0), lamp * tilt * occlusion * 0.1 * uShade * l.reveal * l.fade);
    over(color, uScanColor, glowSpill * uShade * occlusion * 0.42);
  }

  // Glossy floor reflection of the LiDAR scan sweep
  if (face == 1 && plane < 0.0 && uReflect > 0.0) {
    vec3 mirror = vec3(uEye.x, -1.0 - uEye.y, uEye.z);
    vec3 r = h - mirror;
    int face2;
    float plane2;
    vec3 h2;
    traceRoom(h, r, face2, plane2, h2);
    vec2 uv2 = faceUv(h2, face2);
    vec2 ux2 = faceUv(projectPoint(mirror, hx, face2, plane2), face2) - uv2;
    vec2 uy2 = faceUv(projectPoint(mirror, hy, face2, plane2), face2) - uv2;
    vec2 foot2 = vec2(length(vec2(ux2.x, uy2.x)), length(vec2(ux2.y, uy2.y)));
    float travel = length(h2 - h);
    Light m = illuminate(h2, face2, uv2, foot2, 1.0 + travel * 4.0);
    m.reveal *= l.reveal;
    float grazing = 1.0 - normalize(r).y;
    float gain = (0.3 + 0.7 * grazing * grazing * grazing * grazing) * uReflect * exp(-travel * 1.15);
    paint(color, m, gain, 0.0);
  }

  paint(color, l, 1.0, 1.0);

  // Sparkling LiDAR capture points revealed as the scan plane passes
  vec2 cell = face == 0 ? uCell.zy : (face == 1 ? uCell.xz : uCell.xy);
  vec2 spacing = cell / 2.4;
  vec2 q = uv / spacing;
  vec2 id = floor(q);
  vec2 seed = id + vec2(float(face) * 13.7 + plane * 5.3, float(face) * 3.1);
  vec2 delta = (q - id - (0.2 + 0.6 * hash2(seed))) * spacing;
  float det = ux.x * uy.y - ux.y * uy.x;
  if (abs(det) > 1e-7) {
    vec2 s = vec2(delta.x * uy.y - delta.y * uy.x, ux.x * delta.y - ux.y * delta.x) / det;
    float radius = uDot * mix(1.0, 0.55, clamp(h.z / uDepth, 0.0, 1.0));
    float spot = clamp(radius + 0.5 - length(s), 0.0, 1.0);
    float gap = min(spacing.x / max(foot.x, 1e-5), spacing.y / max(foot.y, 1e-5));
    float r = hash(seed + 7.7);
    float flicker = 0.75 + 0.25 * sin(uTime * (4.0 + r * 6.0) + r * 40.0);
    float dots = spot * smoothstep(5.0, 10.0, gap) * smoothstep(0.28, 0.62, r) * (0.35 + 0.65 * r * r) * flicker;
    float hot = l.core * 2.6;
    float warm = l.trail * l.trail * 1.4;
    float spark = dots * (hot + warm) * l.fade * l.reveal;
    over(color, mix(uScanColor, uCoreColor, clamp(hot / max(hot + warm, 1e-4), 0.0, 1.0)), spark);
  }

  // Subtle holographic scan plane haze
  if (uScanAlpha > 0.0 && uScanZ > 0.0 && h.z > uScanZ) {
    vec3 c = p + d * (uScanZ / d.z);
    float edge = min(0.5 * uAspect - abs(c.x), 0.5 - abs(c.y));
    float rim = exp(-edge / 0.07);
    float veil = 0.055 * uScanAlpha * (0.55 + rim * 1.55);
    over(color, uScanColor, veil * depthFade(uScanZ) * l.reveal);
  }

  outColor = color;
}`;

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length === 6) {
    const n = parseInt(clean, 16);
    if (!Number.isNaN(n)) {
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }
  }
  return [0.49, 0.83, 0.99];
}

export interface GridScanLiteProps {
  linesColor?: string;
  scanColor?: string;
  cells?: number;
  depth?: number;
  direction?: 'forward' | 'backward';
  duration?: number;
  className?: string;
}

export function GridScanLite({
  linesColor = '#3a4f66',
  scanColor = '#7dd3fc',
  cells = 8,
  depth = 3.2,
  direction = 'forward',
  duration = 0.85,
  className = '',
}: GridScanLiteProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
      gl.deleteShader(sh);
      return null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    const u = {
      uAspect: gl.getUniformLocation(program, 'uAspect'),
      uPixel: gl.getUniformLocation(program, 'uPixel'),
      uEye: gl.getUniformLocation(program, 'uEye'),
      uDepth: gl.getUniformLocation(program, 'uDepth'),
      uCell: gl.getUniformLocation(program, 'uCell'),
      uThick: gl.getUniformLocation(program, 'uThick'),
      uDot: gl.getUniformLocation(program, 'uDot'),
      uLineColor: gl.getUniformLocation(program, 'uLineColor'),
      uScanColor: gl.getUniformLocation(program, 'uScanColor'),
      uCoreColor: gl.getUniformLocation(program, 'uCoreColor'),
      uFade: gl.getUniformLocation(program, 'uFade'),
      uScanZ: gl.getUniformLocation(program, 'uScanZ'),
      uScanDir: gl.getUniformLocation(program, 'uScanDir'),
      uScanAlpha: gl.getUniformLocation(program, 'uScanAlpha'),
      uScanWidth: gl.getUniformLocation(program, 'uScanWidth'),
      uTrail: gl.getUniformLocation(program, 'uTrail'),
      uReveal: gl.getUniformLocation(program, 'uReveal'),
      uReflect: gl.getUniformLocation(program, 'uReflect'),
      uShade: gl.getUniformLocation(program, 'uShade'),
      uGlow: gl.getUniformLocation(program, 'uGlow'),
      uTime: gl.getUniformLocation(program, 'uTime'),
    };

    const lineRgb = parseHexRgb(linesColor);
    const scanRgb = parseHexRgb(scanColor);
    const coreRgb: [number, number, number] = [
      scanRgb[0] + (1 - scanRgb[0]) * 0.72,
      scanRgb[1] + (1 - scanRgb[1]) * 0.72,
      scanRgb[2] + (1 - scanRgb[2]) * 0.72,
    ];

    // Cap DPR at 1.25 for ultra-fast lightweight transition frame times
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const resize = () => {
      const w = Math.max(1, canvas.clientWidth || window.innerWidth);
      const h = Math.max(1, canvas.clientHeight || window.innerHeight);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };
    resize();

    const startTime = performance.now();
    let rafId = 0;
    let disposed = false;

    const renderFrame = (now: number) => {
      if (disposed) return;
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(1, elapsed / Math.max(0.25, duration));

      // Smooth cubic ease-out for crisp LiDAR corridor dive
      const eased = 1 - Math.pow(1 - progress, 2.2);

      const width = canvas.width;
      const height = canvas.height;
      const aspect = width / Math.max(1, height);
      const cy = 1 / Math.max(4, Math.round(cells));
      const cx = aspect / Math.max(1, Math.round(aspect / cy));
      const roomDepth = Math.max(cy, Math.round(depth / cy) * cy);

      const isForward = direction === 'forward';
      const travel = eased * (roomDepth + 0.35) - 0.15;
      const scanZ = isForward ? travel : roomDepth - travel;
      const scanDir = isForward ? 1 : -1;
      const scanAlpha = Math.min(1, progress / 0.1) * Math.min(1, (1 - progress * 0.85) / 0.25);

      // Subtle forward camera push into the room on entry (or gentle pullback on exit)
      const eyeZ = isForward ? -1.28 + eased * 0.42 : -0.92 - eased * 0.36;

      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(vao);
      gl.useProgram(program);

      gl.uniform1f(u.uAspect, aspect);
      gl.uniform1f(u.uPixel, 1 / Math.max(1, height));
      gl.uniform3f(u.uEye, 0, 0, eyeZ);
      gl.uniform1f(u.uDepth, roomDepth);
      gl.uniform3f(u.uCell, cx, cy, cy);
      gl.uniform1f(u.uThick, 0.55 * dpr);
      gl.uniform1f(u.uDot, 1.75 * dpr);
      gl.uniform3fv(u.uLineColor, lineRgb);
      gl.uniform3fv(u.uScanColor, scanRgb);
      gl.uniform3fv(u.uCoreColor, coreRgb);
      gl.uniform1f(u.uFade, 0.58);
      gl.uniform1f(u.uScanZ, scanZ);
      gl.uniform1f(u.uScanDir, scanDir);
      gl.uniform1f(u.uScanAlpha, Math.max(0, scanAlpha));
      gl.uniform1f(u.uScanWidth, 0.0085);
      gl.uniform1f(u.uTrail, 0.65);
      gl.uniform1f(u.uReveal, isForward ? scanZ + 0.14 : 1e4);
      gl.uniform1f(u.uReflect, 0.35);
      gl.uniform1f(u.uShade, 0.72);
      gl.uniform1f(u.uGlow, 0.75);
      gl.uniform1f(u.uTime, elapsed);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (progress < 1) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [linesColor, scanColor, cells, depth, direction, duration]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 block w-full h-full ${className}`}
    />
  );
}
