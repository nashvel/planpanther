import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Panther3DMascotProps {
  ariaLabel: string;
  fallbackAlt: string;
  className?: string;
}

type ReactionType = 'happy' | 'tilt' | 'wiggle';

const IMG_W = 587;
const IMG_H = 577;

// Exact measured eye regions in panther_peek.png (587x577)
const EYES = [
  {
    // Left eye
    box: { x1: 144, y1: 230, x2: 246, y2: 324 },
    cx: 195,
    cy: 277,
    irisCx: 201,
    irisCy: 277,
    irisR: 35,
  },
  {
    // Right eye
    box: { x1: 364, y1: 210, x2: 464, y2: 306 },
    cx: 412,
    cy: 256,
    irisCx: 408,
    irisCy: 256,
    irisR: 35,
  },
] as const;

interface PreparedArtwork {
  headBase: HTMLCanvasElement;
  headEyeFrameMask: HTMLCanvasElement;
  irisSprites: HTMLCanvasElement[];
  pawsLayer: HTMLCanvasElement;
}

function createSculptedHeadPlane(): THREE.PlaneGeometry {
  const aspect = IMG_W / IMG_H;
  const width = 2.0 * aspect;
  const height = 2.0;
  const geo = new THREE.PlaneGeometry(width, height, 72, 72);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i); // 0..1 left to right
    const py = 1 - uv.getY(i); // 0..1 top to bottom

    // Broad, chubby, round baby-panther cub dome (gentle depth so silhouette never looks pointy)
    const hx = (u - 0.505) / 0.48;
    const hy = (py - 0.44) / 0.42;
    const dome = Math.max(0, 1 - (hx * hx + hy * hy));
    let z = Math.pow(dome, 0.58) * 0.34;

    // Soft chubby cheeks
    const lc = Math.exp(-((u - 0.25) ** 2 / 0.032 + (py - 0.55) ** 2 / 0.03));
    const rc = Math.exp(-((u - 0.77) ** 2 / 0.032 + (py - 0.51) ** 2 / 0.03));
    z += (lc + rc) * 0.085;

    // Subtle soft rounded cub muzzle (kept broad & gentle)
    const muzzle = Math.exp(-((u - 0.52) ** 2 / 0.038 + (py - 0.60) ** 2 / 0.028));
    z += muzzle * 0.085;

    // Rounded ears slightly recessed
    const lEar = Math.exp(-((u - 0.13) ** 2 / 0.018 + (py - 0.20) ** 2 / 0.018));
    const rEar = Math.exp(-((u - 0.85) ** 2 / 0.018 + (py - 0.14) ** 2 / 0.018));
    z += (lEar + rEar) * 0.07;

    pos.setZ(i, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createSculptedPawsPlane(): THREE.PlaneGeometry {
  const aspect = IMG_W / IMG_H;
  const width = 2.0 * aspect;
  const height = 2.0;
  const geo = new THREE.PlaneGeometry(width, height, 56, 42);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;

  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i);
    const py = 1 - uv.getY(i);

    const lp = Math.exp(-((u - 0.24) ** 2 / 0.025 + (py - 0.85) ** 2 / 0.018));
    const rp = Math.exp(-((u - 0.82) ** 2 / 0.025 + (py - 0.85) ** 2 / 0.018));
    const chest = Math.exp(-((u - 0.51) ** 2 / 0.14 + (py - 0.82) ** 2 / 0.025));
    pos.setZ(i, (lp + rp) * 0.26 + chest * 0.1);
  }

  geo.computeVertexNormals();
  return geo;
}

function prepareMascotLayers(img: HTMLImageElement): PreparedArtwork {
  // 1. Separate head from paws with a smooth curved chin seam
  const makeSplit = (mode: 'head' | 'paws') => {
    const canvas = document.createElement('canvas');
    canvas.width = IMG_W;
    canvas.height = IMG_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;
    ctx.drawImage(img, 0, 0, IMG_W, IMG_H);
    const imgData = ctx.getImageData(0, 0, IMG_W, IMG_H);
    const d = imgData.data;

    for (let y = 0; y < IMG_H; y++) {
      for (let x = 0; x < IMG_W; x++) {
        const idx = (y * IMG_W + x) * 4;
        const a = d[idx + 3];
        if (a === 0) continue;
        const nx = (x - IMG_W * 0.51) / (IMG_W * 0.36);
        const seamY = 452 - Math.min(1, nx * nx) * 42;
        const feather = 18;
        const t = THREE.MathUtils.clamp((y - (seamY - feather)) / (feather * 2), 0, 1);
        d[idx + 3] = Math.round(a * (mode === 'head' ? 1 - t : t));
      }
    }
    ctx.putImageData(imgData, 0, 0);
    return canvas;
  };

  const headBase = makeSplit('head');
  const pawsLayer = makeSplit('paws');

  // 2. Crop the EXACT original Pixar irises directly from panther_peek.png
  const irisSprites = EYES.map((eye) => {
    const size = eye.irisR * 2 + 8;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return c;

    ctx.drawImage(
      img,
      eye.irisCx - size / 2,
      eye.irisCy - size / 2,
      size,
      size,
      0,
      0,
      size,
      size
    );

    // Soft circular feather right at the outer iris rim so it blends cleanly over sclera
    const data = ctx.getImageData(0, 0, size, size);
    const px = data.data;
    const half = size / 2;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dist = Math.hypot(x - half, y - half);
        const idx = (y * size + x) * 4;
        if (dist > eye.irisR) {
          px[idx + 3] = 0;
        } else if (dist > eye.irisR - 2.5) {
          const fade = 1 - (dist - (eye.irisR - 2.5)) / 2.5;
          px[idx + 3] = Math.round(px[idx + 3] * fade);
        }
      }
    }
    ctx.putImageData(data, 0, 0);
    return c;
  });

  // 3. Create exact pixel-accurate eyelid frame mask (transparent ONLY inside actual eye openings)
  const headEyeFrameMask = document.createElement('canvas');
  headEyeFrameMask.width = IMG_W;
  headEyeFrameMask.height = IMG_H;
  const maskCtx = headEyeFrameMask.getContext('2d');
  if (maskCtx) {
    maskCtx.drawImage(headBase, 0, 0);
    const imgData = maskCtx.getImageData(0, 0, IMG_W, IMG_H);
    const d = imgData.data;

    for (const eye of EYES) {
      for (let y = eye.box.y1; y <= eye.box.y2; y++) {
        for (let x = eye.box.x1; x <= eye.box.x2; x++) {
          const idx = (y * IMG_W + x) * 4;
          const a = d[idx + 3];
          if (a === 0) continue;

          const r = d[idx];
          const g = d[idx + 1];
          const b = d[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const isAmber = r > 85 && r - b > 32;
          const distIris = Math.hypot(x - eye.irisCx, y - eye.irisCy);

          // Inside the original iris/pupil circle OR bright sclera/amber -> transparent window
          let cutout = 0;
          if (distIris < eye.irisR - 1.5) {
            cutout = 1;
          } else if (isAmber) {
            cutout = 1;
          } else if (lum > 72) {
            cutout = THREE.MathUtils.clamp((lum - 72) / 48, 0, 1);
          }

          if (cutout > 0) {
            d[idx + 3] = Math.round(a * (1 - cutout));
          }
        }
      }
    }
    maskCtx.putImageData(imgData, 0, 0);
  }

  return { headBase, headEyeFrameMask, irisSprites, pawsLayer };
}

function renderDynamicHeadFrame(
  ctx: CanvasRenderingContext2D,
  art: PreparedArtwork,
  gazeX: number,
  gazeY: number,
  blink: number,
  happySquint: number,
  blush: number
) {
  ctx.clearRect(0, 0, IMG_W, IMG_H);

  const eyeMoved = Math.abs(gazeX) > 0.015 || Math.abs(gazeY) > 0.015;
  const needsComposite = eyeMoved || blink > 0.01 || happySquint > 0.01;

  if (!needsComposite) {
    // At rest: 100% untouched original panther_peek.png pixels
    ctx.drawImage(art.headBase, 0, 0);
  } else {
    // Step 1: Fill clean shaded sclera behind the exact eye openings
    for (let i = 0; i < EYES.length; i++) {
      const eye = EYES[i];
      const scleraGrad = ctx.createRadialGradient(
        eye.cx,
        eye.cy + 4,
        10,
        eye.cx,
        eye.cy,
        48
      );
      scleraGrad.addColorStop(0, '#fcfaf7');
      scleraGrad.addColorStop(0.68, '#ebe5de');
      scleraGrad.addColorStop(1, '#bcb3a9');
      ctx.fillStyle = scleraGrad;
      ctx.fillRect(eye.box.x1, eye.box.y1, eye.box.x2 - eye.box.x1, eye.box.y2 - eye.box.y1);

      // Step 2: Draw the EXACT original Pixar iris sprite shifted smoothly toward cursor
      const sprite = art.irisSprites[i];
      const shiftX = gazeX * 6.5;
      const shiftY = gazeY * 4.5;
      ctx.drawImage(
        sprite,
        eye.irisCx + shiftX - sprite.width / 2,
        eye.irisCy + shiftY - sprite.height / 2
      );

      // Step 3: Natural blinking upper eyelid inside the eye window
      if (blink > 0.01) {
        const lidTop = eye.box.y1;
        const lidBottom = eye.box.y1 + (eye.box.y2 - eye.box.y1) * blink;
        const lidGrad = ctx.createLinearGradient(0, lidTop, 0, lidBottom);
        lidGrad.addColorStop(0, '#2a2a2d');
        lidGrad.addColorStop(0.75, '#1b1b1e');
        lidGrad.addColorStop(1, '#101012');
        ctx.fillStyle = lidGrad;
        ctx.fillRect(eye.box.x1, lidTop, eye.box.x2 - eye.box.x1, lidBottom - lidTop);
      }

      // Step 4: Soft happy cheek rise when petted
      if (happySquint > 0.01) {
        const rise = happySquint * 38;
        const yTop = eye.box.y2 - rise;
        const cheekGrad = ctx.createLinearGradient(0, yTop, 0, eye.box.y2);
        cheekGrad.addColorStop(0, '#161618');
        cheekGrad.addColorStop(0.35, '#27272a');
        cheekGrad.addColorStop(1, '#313135');
        ctx.fillStyle = cheekGrad;
        ctx.beginPath();
        ctx.moveTo(eye.box.x1, eye.box.y2);
        ctx.lineTo(eye.box.x1, yTop + 10);
        ctx.quadraticCurveTo(eye.cx, yTop - 10 * happySquint, eye.box.x2, yTop + 10);
        ctx.lineTo(eye.box.x2, eye.box.y2);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Step 5: Stamp the pixel-exact original fur, eyelids & lashes right on top!
    ctx.drawImage(art.headEyeFrameMask, 0, 0);
  }

  // Soft warm rosy cheek blush when hovered or petted
  if (blush > 0.01) {
    for (const [bx, by] of [
      [148, 345],
      [454, 322],
    ]) {
      const grad = ctx.createRadialGradient(bx, by, 4, bx, by, 44);
      grad.addColorStop(0, `rgba(255, 126, 150, ${(blush * 0.36).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 126, 150, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, 44, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function Panther3DMascot({
  ariaLabel,
  fallbackAlt,
  className = '',
}: Panther3DMascotProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [sparkleTick, setSparkleTick] = useState(0);

  const interactionRef = useRef({
    hovered: false,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    pointerNdcX: 0,
    pointerNdcY: 0,
    reaction: null as ReactionType | null,
    reactionStart: 0,
    reactionPending: false,
    reactionCount: 0,
    visible: true,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
    camera.position.set(0, 0.03, 4.75);
    camera.lookAt(0, -0.02, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.16);
    scene.add(ambient);

    const sheenLight = new THREE.DirectionalLight(0xeef6ff, 0.32);
    sheenLight.position.set(-2.0, 3.2, 4.0);
    scene.add(sheenLight);

    const headCanvas = document.createElement('canvas');
    headCanvas.width = IMG_W;
    headCanvas.height = IMG_H;
    const headCtx = headCanvas.getContext('2d');

    const headTexture = new THREE.CanvasTexture(headCanvas);
    headTexture.colorSpace = THREE.SRGBColorSpace;
    headTexture.minFilter = THREE.LinearFilter;
    headTexture.magFilter = THREE.LinearFilter;

    const pawsCanvas = document.createElement('canvas');
    pawsCanvas.width = IMG_W;
    pawsCanvas.height = IMG_H;
    const pawsTexture = new THREE.CanvasTexture(pawsCanvas);
    pawsTexture.colorSpace = THREE.SRGBColorSpace;
    pawsTexture.minFilter = THREE.LinearFilter;
    pawsTexture.magFilter = THREE.LinearFilter;

    const headMat = new THREE.MeshStandardMaterial({
      map: headTexture,
      emissiveMap: headTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.94,
      roughness: 0.65,
      metalness: 0.04,
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
    });

    const pawsMat = new THREE.MeshStandardMaterial({
      map: pawsTexture,
      emissiveMap: pawsTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.94,
      roughness: 0.68,
      metalness: 0.04,
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
    });

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, -0.06, 0);
    scene.add(rootGroup);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, -0.35, 0);
    rootGroup.add(headPivot);

    const headGeo = createSculptedHeadPlane();
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.position.set(0, 0.35, 0);
    headMesh.renderOrder = 1;
    headPivot.add(headMesh);

    const pawsGeo = createSculptedPawsPlane();
    const pawsMesh = new THREE.Mesh(pawsGeo, pawsMat);
    pawsMesh.position.set(0, 0, 0.01);
    pawsMesh.renderOrder = 2;
    rootGroup.add(pawsMesh);

    let preparedArt: PreparedArtwork | null = null;
    let disposed = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (disposed) return;
      preparedArt = prepareMascotLayers(img);
      const pCtx = pawsCanvas.getContext('2d');
      if (pCtx) {
        pCtx.clearRect(0, 0, IMG_W, IMG_H);
        pCtx.drawImage(preparedArt.pawsLayer, 0, 0);
        pawsTexture.needsUpdate = true;
      }
      if (headCtx) {
        renderDynamicHeadFrame(headCtx, preparedArt, 0, 0, 0, 0, 0);
        headTexture.needsUpdate = true;
      }
    };
    img.onerror = () => {
      if (!disposed) setFallbackMode(true);
    };
    img.src = '/assets/mascot/panther_peek.png';

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        interactionRef.current.visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const st = interactionRef.current;
      if (st.dragging) {
        st.dragOffsetX = THREE.MathUtils.clamp((e.clientX - st.dragStartX) / 90, -1, 1);
        st.dragOffsetY = THREE.MathUtils.clamp((e.clientY - st.dragStartY) / 90, -0.8, 0.8);
      }

      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.48;
      const dx = (e.clientX - cx) / Math.max(window.innerWidth * 0.42, 240);
      const dy = (e.clientY - cy) / Math.max(window.innerHeight * 0.42, 200);
      st.pointerNdcX = THREE.MathUtils.clamp(dx, -1, 1);
      st.pointerNdcY = THREE.MathUtils.clamp(dy, -1, 1);
    };

    const onPointerUp = () => {
      interactionRef.current.dragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();
    let nextBlinkAt = 2.8;
    let blinkProgress = 0;

    let curYaw = 0;
    let curPitch = 0;
    let curRoll = 0;
    let curGazeX = 0;
    let curGazeY = 0;
    let curHover = 0;
    let curBlush = 0;
    let lastDrawnKey = '';

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const st = interactionRef.current;
      if (!st.visible || !preparedArt) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!st.dragging) {
        st.dragOffsetX = THREE.MathUtils.lerp(st.dragOffsetX, 0, dt * 6.5);
        st.dragOffsetY = THREE.MathUtils.lerp(st.dragOffsetY, 0, dt * 6.5);
      }

      curHover = THREE.MathUtils.lerp(curHover, st.hovered ? 1 : 0, dt * 7);

      const breath = prefersReducedMotion ? 0 : Math.sin(t * 2.1) * 0.016;
      let targetYaw = st.pointerNdcX * 0.22 + st.dragOffsetX * 0.34;
      let targetPitch = st.pointerNdcY * 0.14 + st.dragOffsetY * 0.22;
      let targetRoll = -st.pointerNdcX * 0.05;

      let hopY = 0;
      let pawBounceY = 0;
      let happySquint = 0;
      let blushTarget = curHover * 0.22;
      let scalePop = 1 + curHover * 0.028;

      if (st.reactionPending) {
        st.reactionStart = t;
        st.reactionPending = false;
      }

      if (st.reaction) {
        const elapsed = t - st.reactionStart;
        const duration = 1.0;
        if (elapsed >= duration) {
          st.reaction = null;
        } else {
          const p = elapsed / duration;
          const bell = Math.sin(p * Math.PI);
          blushTarget = 0.78 * bell;

          if (st.reaction === 'happy') {
            hopY = bell * 0.13;
            pawBounceY = bell * 0.035;
            happySquint = bell * 0.9;
            scalePop += bell * 0.035;
            targetRoll += Math.sin(p * Math.PI * 2) * 0.07;
          } else if (st.reaction === 'tilt') {
            hopY = bell * 0.075;
            targetRoll += 0.2 * bell;
            targetPitch -= 0.08 * bell;
            scalePop += bell * 0.025;
          } else if (st.reaction === 'wiggle') {
            hopY = Math.abs(Math.sin(p * Math.PI * 2)) * 0.1;
            pawBounceY = Math.abs(Math.sin(p * Math.PI * 2)) * 0.045;
            targetYaw += Math.sin(p * Math.PI * 4) * 0.15 * bell;
            happySquint = bell * 0.65;
          }
        }
      }

      const smooth = 1 - Math.exp(-dt * 9);
      curYaw = THREE.MathUtils.lerp(curYaw, targetYaw, smooth);
      curPitch = THREE.MathUtils.lerp(curPitch, targetPitch, smooth);
      curRoll = THREE.MathUtils.lerp(curRoll, targetRoll, smooth);
      curGazeX = THREE.MathUtils.lerp(curGazeX, st.pointerNdcX, 1 - Math.exp(-dt * 12));
      curGazeY = THREE.MathUtils.lerp(curGazeY, st.pointerNdcY, 1 - Math.exp(-dt * 12));
      curBlush = THREE.MathUtils.lerp(curBlush, blushTarget, dt * 8);

      if (!prefersReducedMotion && t >= nextBlinkAt) {
        blinkProgress += dt * 10;
        if (blinkProgress >= Math.PI) {
          blinkProgress = 0;
          nextBlinkAt = t + 2.8 + Math.random() * 2.8;
        }
      }
      const blinkAmount = blinkProgress > 0 ? Math.sin(blinkProgress) : 0;

      headPivot.position.y = -0.35 + breath + hopY + curHover * 0.02;
      headPivot.rotation.set(curPitch, curYaw, curRoll);
      headPivot.scale.setScalar(scalePop);

      pawsMesh.position.y = pawBounceY;
      pawsMesh.rotation.z = curRoll * 0.16;

      sheenLight.position.set(-1.6 + curYaw * 4, 3.0 - curPitch * 3, 4.0);

      const drawKey = `${curGazeX.toFixed(2)}|${curGazeY.toFixed(2)}|${blinkAmount.toFixed(2)}|${happySquint.toFixed(2)}|${curBlush.toFixed(2)}`;
      if (headCtx && drawKey !== lastDrawnKey) {
        renderDynamicHeadFrame(
          headCtx,
          preparedArt,
          curGazeX,
          curGazeY,
          blinkAmount,
          happySquint,
          curBlush
        );
        headTexture.needsUpdate = true;
        lastDrawnKey = drawKey;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      headGeo.dispose();
      pawsGeo.dispose();
      headMat.dispose();
      pawsMat.dispose();
      headTexture.dispose();
      pawsTexture.dispose();
      renderer.dispose();
    };
  }, []);

  const triggerReaction = () => {
    const st = interactionRef.current;
    const reactions: ReactionType[] = ['happy', 'tilt', 'wiggle'];
    st.reaction = reactions[st.reactionCount % reactions.length];
    st.reactionCount += 1;
    st.reactionPending = true;
    setSparkleTick((c) => c + 1);
  };

  if (fallbackMode) {
    return (
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={() => setSparkleTick((c) => c + 1)}
        className={`cursor-pointer border-0 bg-transparent p-0 ${className}`}
      >
        <img
          key={sparkleTick}
          src="/assets/mascot/panther_peek.png"
          alt={fallbackAlt}
          width={IMG_W}
          height={IMG_H}
          className={`block h-auto w-full select-none ${sparkleTick > 0 ? 'animate-panther-hop' : ''}`}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title="Pet or drag the PlanPanther mascot"
      onClick={triggerReaction}
      onMouseEnter={() => {
        interactionRef.current.hovered = true;
      }}
      onMouseLeave={() => {
        interactionRef.current.hovered = false;
      }}
      onPointerDown={(e) => {
        interactionRef.current.dragging = true;
        interactionRef.current.dragStartX = e.clientX;
        interactionRef.current.dragStartY = e.clientY;
      }}
      className={`group cursor-grab active:cursor-grabbing border-0 bg-transparent p-0 select-none ${className}`}
    >
      <div ref={containerRef} className="aspect-square w-full" />
      {sparkleTick > 0 && (
        <span
          key={sparkleTick}
          aria-hidden="true"
          className="animate-panther-sparkle pointer-events-none absolute top-1 right-2 text-[15px] text-[#0071B6] drop-shadow-xs"
        >
          ✦
        </span>
      )}
    </button>
  );
}
