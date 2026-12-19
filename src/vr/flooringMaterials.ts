import * as THREE from 'three';
import type { VrZoneCode } from './vrZonesConfig';

export interface FlooringPbrSet {
  floorMaterial: THREE.MeshPhysicalMaterial;
  baseMaterial: THREE.MeshStandardMaterial;
  textures: THREE.Texture[];
  /** Physical tile repeat size in meters per UV unit (1.0 UV = tileSizeMeters) */
  tileSizeMeters: number;
}

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Generates a real tangent-space normal map from a grayscale height canvas using Sobel gradients
 * so carpet weave, wood pores, stone clefts, rubber studs, and tile grout catch realistic grazing light.
 */
function generateNormalMapFromHeight(
  heightCanvas: HTMLCanvasElement,
  strength: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const hCtx = heightCanvas.getContext('2d')!;
  const src = hCtx.getImageData(0, 0, w, h).data;

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = w;
  normalCanvas.height = h;
  const nCtx = normalCanvas.getContext('2d')!;
  const dst = nCtx.createImageData(w, h);
  const out = dst.data;

  const sample = (x: number, y: number) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * w + x) * 4;
      out[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      out[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      out[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      out[idx + 3] = 255;
    }
  }
  nCtx.putImageData(dst, 0, 0);

  const tex = new THREE.CanvasTexture(normalCanvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Derives a high-resolution grayscale height + roughness canvas from an albedo canvas
 * with optional seam grooves so PBR roughness varies realistically across tile vs grout/bevel.
 */
function buildHeightAndRoughness(
  albedoCanvas: HTMLCanvasElement,
  baseRough: number,
  roughVariance: number,
  maxAnisotropy: number,
  normalStrength: number
): { normalMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const w = albedoCanvas.width;
  const h = albedoCanvas.height;
  const aCtx = albedoCanvas.getContext('2d')!;
  const pixels = aCtx.getImageData(0, 0, w, h).data;

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = w;
  heightCanvas.height = h;
  const hCtx = heightCanvas.getContext('2d')!;
  const hImg = hCtx.createImageData(w, h);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(w, h);

  for (let i = 0; i < w * h; i++) {
    const idx = i * 4;
    const lum = (pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114) / 255;
    const hVal = Math.round(lum * 255);
    hImg.data[idx] = hVal;
    hImg.data[idx + 1] = hVal;
    hImg.data[idx + 2] = hVal;
    hImg.data[idx + 3] = 255;

    // Darker pores/grout = slightly rougher; brighter faces = slightly smoother
    const rNorm = THREE.MathUtils.clamp(baseRough + (0.5 - lum) * roughVariance, 0.04, 0.98);
    const rVal = Math.round(rNorm * 255);
    rImg.data[idx] = rVal;
    rImg.data[idx + 1] = rVal;
    rImg.data[idx + 2] = rVal;
    rImg.data[idx + 3] = 255;
  }

  hCtx.putImageData(hImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const normalMap = generateNormalMapFromHeight(heightCanvas, normalStrength, maxAnisotropy);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.needsUpdate = true;

  return { normalMap, roughnessMap };
}

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Assembles high-resolution 1024×1024 realistic photographic PBR flooring materials
 * (albedo + Sobel tangent normalMap + calibrated roughnessMap + clearcoat/sheen)
 * directly from the real Division 09 finish photographs in /public/assets/finishes/.
 */
export async function loadAllFlooringPbrMaterials(
  maxAnisotropy: number
): Promise<Record<VrZoneCode, FlooringPbrSet>> {
  const [carpetImg, lvtImg, porcelainImg, rubberImg, epoxyImg] = await Promise.all([
    loadImage('/assets/finishes/finish_carpet_tile.jpg'),
    loadImage('/assets/finishes/finish_lvt.jpg'),
    loadImage('/assets/finishes/finish_porcelain.jpg'),
    loadImage('/assets/finishes/finish_rubber.jpg'),
    loadImage('/assets/finishes/finish_epoxy.jpg'),
  ]);

  const size = 1024;
  const results = {} as Record<VrZoneCode, FlooringPbrSet>;

  // 1. CPT-1: 24"×24" Quarter-Turn Commercial Loop-Pile Carpet Tile (from real carpet photo)
  {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const half = size / 2;

    for (let ty = 0; ty < 2; ty++) {
      for (let tx = 0; tx < 2; tx++) {
        const ox = tx * half;
        const oy = ty * half;
        const quarterTurn = (tx + ty) % 2 === 1;
        ctx.save();
        ctx.translate(ox + half / 2, oy + half / 2);
        if (quarterTurn) ctx.rotate(Math.PI / 2);
        if (carpetImg) {
          // Subtle tile-to-tile commercial dye-lot sheen shift so quarter-turn reads authentically
          ctx.filter = quarterTurn ? 'brightness(1.16) contrast(1.04)' : 'brightness(1.04) contrast(1.04)';
          ctx.drawImage(carpetImg, -half / 2, -half / 2, half, half);
          ctx.filter = 'none';
        } else {
          ctx.fillStyle = quarterTurn ? '#314459' : '#2A3B4E';
          ctx.fillRect(-half / 2, -half / 2, half, half);
        }
        ctx.restore();

        // Crisp 24"×24" modular carpet tile seam hairline
        ctx.strokeStyle = 'rgba(10, 18, 28, 0.45)';
        ctx.lineWidth = 3;
        ctx.strokeRect(ox + 1.5, oy + 1.5, half - 3, half - 3);
      }
    }

    const map = finalizeColorTexture(c, maxAnisotropy);
    const { normalMap, roughnessMap } = buildHeightAndRoughness(c, 0.92, 0.14, maxAnisotropy, 1.85);

    const floorMaterial = new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap,
      roughness: 1.0,
      metalness: 0.0,
      sheen: 0.35,
      sheenRoughness: 0.82,
      sheenColor: new THREE.Color('#6C85A3'),
      envMapIntensity: 0.55,
    });
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x26313d,
      roughness: 0.62,
      metalness: 0.04,
    });
    results['CPT-1'] = {
      floorMaterial,
      baseMaterial,
      textures: [map, normalMap, roughnessMap],
      tileSizeMeters: 1.22, // 2 tiles × 24" = 48" = 1.22m
    };
  }

  // 2. LVT-1: Commercial 7"×48" Natural White-Oak Staggered LVT Planks (from real oak LVT photo)
  {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const rng = createRng(206);
    const rows = 8;
    const plankH = size / rows;

    // Pre-rotate source wood grain 90° so grain runs lengthwise along horizontal planks
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 512;
    grainCanvas.height = 512;
    const gCtx = grainCanvas.getContext('2d')!;
    if (lvtImg) {
      gCtx.translate(256, 256);
      gCtx.rotate(Math.PI / 2);
      gCtx.drawImage(lvtImg, -256, -256, 512, 512);
    } else {
      gCtx.fillStyle = '#C4A886';
      gCtx.fillRect(0, 0, 512, 512);
    }

    const brightnessTones = [0.95, 1.0, 1.05, 0.92, 1.03, 0.98];

    for (let r = 0; r < rows; r++) {
      const y = r * plankH;
      const jointX = ((r * 347 + 140) % (size - 220)) + 110;
      const segments = [
        { x: 0, w: jointX },
        { x: jointX, w: size - jointX },
      ];

      for (const seg of segments) {
        const tone = brightnessTones[Math.floor(rng() * brightnessTones.length)];
        const srcY = Math.floor(rng() * (512 - 140));
        const flipX = rng() > 0.5;
        ctx.save();
        ctx.beginPath();
        ctx.rect(seg.x, y, seg.w, plankH);
        ctx.clip();
        ctx.filter = `brightness(${tone}) saturate(1.04)`;
        if (flipX) {
          ctx.translate(seg.x + seg.w, y);
          ctx.scale(-1, 1);
          ctx.drawImage(grainCanvas, 0, srcY, 512, 140, 0, 0, seg.w, plankH);
        } else {
          ctx.drawImage(grainCanvas, 0, srcY, 512, 140, seg.x, y, seg.w, plankH);
        }
        ctx.filter = 'none';
        ctx.restore();

        // Realistic micro-beveled commercial LVT plank seam
        ctx.strokeStyle = 'rgba(62, 46, 30, 0.52)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(seg.x + 1, y + 1, seg.w - 2, plankH - 2);
      }
    }

    const map = finalizeColorTexture(c, maxAnisotropy);
    const { normalMap, roughnessMap } = buildHeightAndRoughness(c, 0.44, 0.24, maxAnisotropy, 1.35);

    const floorMaterial = new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap,
      roughness: 1.0,
      metalness: 0.02,
      clearcoat: 0.26,
      clearcoatRoughness: 0.34,
      envMapIntensity: 0.9,
    });
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x32302d,
      roughness: 0.54,
      metalness: 0.04,
    });
    results['LVT-1'] = {
      floorMaterial,
      baseMaterial,
      textures: [map, normalMap, roughnessMap],
      tileSizeMeters: 1.85,
    };
  }

  // 3. PT-1: 24"×24" Rectified Architectural Stone Porcelain Tile + Epoxy Grout (from real porcelain photo)
  {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const half = size / 2;

    // Warm architectural grout background
    ctx.fillStyle = '#3B3D3F';
    ctx.fillRect(0, 0, size, size);

    const tileOps = [
      { rot: 0, sx: 1, sy: 1, bright: 1.24 },
      { rot: Math.PI / 2, sx: 1, sy: 1, bright: 1.18 },
      { rot: Math.PI, sx: -1, sy: 1, bright: 1.28 },
      { rot: -Math.PI / 2, sx: 1, sy: -1, bright: 1.21 },
    ];

    const grout = 5;
    for (let ty = 0; ty < 2; ty++) {
      for (let tx = 0; tx < 2; tx++) {
        const op = tileOps[ty * 2 + tx];
        const ox = tx * half + grout;
        const oy = ty * half + grout;
        const tw = half - grout * 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(ox, oy, tw, tw);
        ctx.clip();
        ctx.translate(ox + tw / 2, oy + tw / 2);
        ctx.rotate(op.rot);
        ctx.scale(op.sx, op.sy);
        if (porcelainImg) {
          // Lift slight slate tone so cleft texture & specular reflections shine beautifully under architectural light
          ctx.filter = `brightness(${op.bright}) contrast(1.06)`;
          ctx.drawImage(porcelainImg, -tw / 2, -tw / 2, tw, tw);
          ctx.filter = 'none';
        } else {
          ctx.fillStyle = '#565A5E';
          ctx.fillRect(-tw / 2, -tw / 2, tw, tw);
        }
        ctx.restore();
      }
    }

    const map = finalizeColorTexture(c, maxAnisotropy);
    const { normalMap, roughnessMap } = buildHeightAndRoughness(c, 0.34, 0.32, maxAnisotropy, 1.9);

    const floorMaterial = new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughnessMap,
      roughness: 1.0,
      metalness: 0.04,
      clearcoat: 0.44,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.15,
    });
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x45494d,
      roughness: 0.36,
      metalness: 0.05,
    });
    results['PT-1'] = {
      floorMaterial,
      baseMaterial,
      textures: [map, normalMap, roughnessMap],
      tileSizeMeters: 1.22, // 2 tiles × 24" = 1.22m
    };
  }

  // 4. SV-1: Seamless Homogeneous Commercial Sheet Vinyl + 6'-6" Heat-Welded Seam + Flecks
  {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const rng = createRng(204);

    // Clean clinical light blue-gray base matching /assets/finishes/finish_sheet_vinyl.jpg (without glare banding)
    ctx.fillStyle = '#D5DDE4';
    ctx.fillRect(0, 0, size, size);

    // Subtle organic tonal clouding of real homogeneous calendered sheet vinyl
    for (let i = 0; i < 60; i++) {
      const gx = rng() * size;
      const gy = rng() * size;
      const rad = 60 + rng() * 140;
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
      const tone = rng() > 0.5 ? 'rgba(248, 251, 253, 0.14)' : 'rgba(164, 178, 192, 0.14)';
      grad.addColorStop(0, tone);
      grad.addColorStop(1, 'rgba(213, 221, 228, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }

    // Authentic directional vinyl chips (white, cool slate, subtle terracotta accent)
    const chipPalette = [
      'rgba(255, 255, 255, 0.72)',
      'rgba(130, 148, 166, 0.58)',
      'rgba(92, 110, 128, 0.45)',
      'rgba(232, 112, 69, 0.55)',
    ];
    for (let i = 0; i < 5200; i++) {
      ctx.fillStyle = chipPalette[Math.floor(rng() * chipPalette.length)];
      const cx = rng() * size;
      const cy = rng() * size;
      const cw = 3 + rng() * 11;
      const ch = 1.5 + rng() * 4;
      ctx.fillRect(cx, cy, cw, ch);
      // Wrap across edges for 100% seamless repeat
      if (cx + cw > size) ctx.fillRect(cx - size, cy, cw, ch);
      if (cy + ch > size) ctx.fillRect(cx, cy - size, cw, ch);
    }

    // Authentic 6'-6" (2.0m) commercial heat-welded vinyl weld-rod seam
    ctx.fillStyle = 'rgba(148, 160, 172, 0.78)';
    ctx.fillRect(size * 0.5 - 3, 0, 6, size);
    ctx.fillStyle = 'rgba(250, 252, 254, 0.45)';
    ctx.fillRect(size * 0.5 - 1, 0, 2, size);

    const map = finalizeColorTexture(c, maxAnisotropy);
    const { normalMap, roughnessMap } = buildHeightAndRoughness(c, 0.3, 0.16, maxAnisotropy, 0.75);

    const floorMaterial = new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(0.32, 0.32),
      roughnessMap,
      roughness: 1.0,
      metalness: 0.02,
      clearcoat: 0.48,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.1,
    });
    // Integral sheet vinyl flash cove matches the floor finish cleanly!
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0xc5cfd7,
      roughness: 0.34,
      metalness: 0.03,
    });
    results['SV-1'] = {
      floorMaterial,
      baseMaterial,
      textures: [map, normalMap, roughnessMap],
      tileSizeMeters: 2.0, // Standard 2m (6'-6") sheet vinyl roll width
    };
  }

  // 5. RF-1: 8mm Vulcanized Raised-Stud Commercial Rubber Tile (from real rubber stud photo)
  {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const half = size / 2;

    for (let ty = 0; ty < 2; ty++) {
      for (let tx = 0; tx < 2; tx++) {
        const ox = tx * half;
        const oy = ty * half;
        if (rubberImg) {
          ctx.filter = 'brightness(1.12) contrast(1.06)';
          ctx.drawImage(rubberImg, ox, oy, half, half);
          ctx.filter = 'none';
        } else {
          ctx.fillStyle = '#383C44';
          ctx.fillRect(ox, oy, half, half);
        }
        // Tight commercial square rubber tile seam
        ctx.strokeStyle = 'rgba(14, 16, 20, 0.55)';
        ctx.lineWidth = 3;
        ctx.strokeRect(ox + 1.5, oy + 1.5, half - 3, half - 3);
      }
    }

    const map = finalizeColorTexture(c, maxAnisotropy);
    // Strong normal map makes every raised rubber coin stud catch crisp specular rim light!
    const { normalMap, roughnessMap } = buildHeightAndRoughness(c, 0.72, 0.28, maxAnisotropy, 2.4);

    const floorMaterial = new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(1.05, 1.05),
      roughnessMap,
      roughness: 1.0,
      metalness: 0.03,
      clearcoat: 0.14,
      clearcoatRoughness: 0.48,
      envMapIntensity: 0.78,
    });
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x22252c,
      roughness: 0.68,
      metalness: 0.04,
    });
    results['RF-1'] = {
      floorMaterial,
      baseMaterial,
      textures: [map, normalMap, roughnessMap],
      tileSizeMeters: 1.0, // 2 × 500mm commercial rubber tiles
    };
  }

  // 6. EP-1: High-Build Quartz Broadcast Resinous Epoxy Coating (from real epoxy flake photo)
  {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const half = size / 2;

    // 2×2 mirrored seamless quilt so zero tiling seam is visible across the entire epoxy floor
    for (let ty = 0; ty < 2; ty++) {
      for (let tx = 0; tx < 2; tx++) {
        ctx.save();
        ctx.translate(tx * half + half / 2, ty * half + half / 2);
        ctx.scale(tx === 1 ? -1 : 1, ty === 1 ? -1 : 1);
        if (epoxyImg) {
          ctx.filter = 'brightness(1.02) contrast(1.02)';
          ctx.drawImage(epoxyImg, -half / 2, -half / 2, half, half);
          ctx.filter = 'none';
        } else {
          ctx.fillStyle = '#9BA8A6';
          ctx.fillRect(-half / 2, -half / 2, half, half);
        }
        ctx.restore();
      }
    }

    const map = finalizeColorTexture(c, maxAnisotropy);
    const { normalMap, roughnessMap } = buildHeightAndRoughness(c, 0.18, 0.16, maxAnisotropy, 0.85);

    const floorMaterial = new THREE.MeshPhysicalMaterial({
      map,
      normalMap,
      normalScale: new THREE.Vector2(0.28, 0.28),
      roughnessMap,
      roughness: 1.0,
      metalness: 0.05,
      clearcoat: 0.94,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.45,
    });
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x6f7f7c,
      roughness: 0.26,
      metalness: 0.06,
    });
    results['EP-1'] = {
      floorMaterial,
      baseMaterial,
      textures: [map, normalMap, roughnessMap],
      tileSizeMeters: 1.35,
    };
  }

  return results;
}

/**
 * Generates a realistic architectural painted gypsum wall texture with baked vertical
 * ambient occlusion at ceiling reveal (top) and floor cove base (bottom) + fine roller stipple.
 */
export function createArchitecturalWallTexture(
  baseHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(701);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural eggshell paint micro-stipple
  for (let i = 0; i < 6500; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.03)';
    ctx.fillRect(rng() * w, rng() * h, 2, 2);
  }

  // Soft vertical architectural AO gradient (realistic bounce shadow at ceiling & floor cove)
  const aoGrad = ctx.createLinearGradient(0, 0, 0, h);
  aoGrad.addColorStop(0.0, 'rgba(15, 23, 42, 0.20)');
  aoGrad.addColorStop(0.11, 'rgba(15, 23, 42, 0.04)');
  aoGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.02)');
  aoGrad.addColorStop(0.88, 'rgba(15, 23, 42, 0.05)');
  aoGrad.addColorStop(1.0, 'rgba(15, 23, 42, 0.24)');
  ctx.fillStyle = aoGrad;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a realistic 2'×4' suspended commercial acoustic ceiling tile (ACT) texture.
 */
export function createCeilingGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(909);

  ctx.fillStyle = '#EDF1F5';
  ctx.fillRect(0, 0, size, size);

  // Fine mineral-fiber acoustic ceiling pinhole texture
  for (let i = 0; i < 3600; i++) {
    ctx.fillStyle = rng() > 0.4 ? 'rgba(100,116,139,0.08)' : 'rgba(255,255,255,0.12)';
    ctx.fillRect(rng() * size, rng() * size, 1.5, 1.5);
  }

  // Crisp 9/16" aluminum T-bar ceiling grid lines
  ctx.strokeStyle = '#C4CED9';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, size - 6, size - 6);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp 2-foot architectural CAD drafting grid texture for Blueprint Overlay mode.
 */
export function createBlueprintGridTexture(
  hexColor: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = `${hexColor}3D`;
  ctx.fillRect(0, 0, size, size);

  // 1-foot sub-grid
  ctx.strokeStyle = 'rgba(75, 174, 237, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  // 2-foot primary takeoff grid
  ctx.strokeStyle = hexColor;
  ctx.lineWidth = 3.5;
  ctx.strokeRect(1.75, 1.75, size - 3.5, size - 3.5);

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(size / 2 - 9, size / 2);
  ctx.lineTo(size / 2 + 9, size / 2);
  ctx.moveTo(size / 2, size / 2 - 9);
  ctx.lineTo(size / 2, size / 2 + 9);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}
