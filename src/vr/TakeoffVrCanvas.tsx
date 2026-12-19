import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  buildSheetA101Building,
  type SheetA101Building,
  type WallColliderBox,
} from './buildingBuilder';
import { loadAllFlooringPbrMaterials } from './flooringMaterials';
import type { VrJoystickState } from './VrVirtualJoystick';
import {
  cadXToWorld,
  cadYToWorld,
  EYE_HEIGHT_M,
  VR_ZONE_ORDER,
  VR_ZONES,
  worldXToCad,
  worldZToCad,
  type VrZoneCode,
} from './vrZonesConfig';

export interface ProjectedPortalHud {
  id: string;
  targetCode: VrZoneCode;
  labelEn: string;
  labelEs: string;
  hexColor: string;
  screenX: number;
  screenY: number;
  hovered: boolean;
  visible: boolean;
}

export interface CameraMiniMapPose {
  cadX: number;
  cadY: number;
  yawDeg: number;
}

export interface TakeoffVrCanvasProps {
  zoneCode: VrZoneCode;
  blueprintMode: boolean;
  resetSignal: number;
  exiting: boolean;
  joystickRef: RefObject<VrJoystickState>;
  joystickWakeRef: RefObject<(() => void) | null>;
  onJumpToZone: (target: VrZoneCode) => void;
  onWalkIntoZone: (zone: VrZoneCode) => void;
  onPortalsProjected: (portals: ProjectedPortalHud[]) => void;
  onCameraPoseChange: (pose: CameraMiniMapPose) => void;
  onSceneReady: (ready: boolean) => void;
  onWebglError: () => void;
}

// Module-scope scratch math objects (zero per-frame GC allocations)
const _pointerNdc = new THREE.Vector2();
const _projVec = new THREE.Vector3();
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/** Shortest angular delta so camera yaw smoothly turns the shortest way between rooms */
function shortestAngleTarget(current: number, desired: number): number {
  let diff = ((desired - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff;
}

/** Point-in-polygon check in exact Sheet A-101 CAD coordinates to track free-walk room changes */
function detectZoneAtCad(cx: number, cy: number): VrZoneCode | null {
  for (const code of VR_ZONE_ORDER) {
    const poly = VR_ZONES[code].cadPolygon;
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0];
      const yi = poly[i][1];
      const xj = poly[j][0];
      const yj = poly[j][1];
      const intersect =
        yi > cy !== yj > cy && cx < ((xj - xi) * (cy - yi)) / (yj - yi + 1e-6) + xi;
      if (intersect) inside = !inside;
    }
    if (inside) return code;
  }
  return null;
}

/** Resolves 2D circle-vs-AABB collision so free-walk stays cleanly inside Sheet A-101 walls */
function resolveWallCollision(
  x: number,
  z: number,
  radius: number,
  colliders: WallColliderBox[]
): [number, number] {
  let rx = x;
  let rz = z;
  for (let pass = 0; pass < 2; pass++) {
    for (const box of colliders) {
      const closestX = THREE.MathUtils.clamp(rx, box.minX, box.maxX);
      const closestZ = THREE.MathUtils.clamp(rz, box.minZ, box.maxZ);
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 1e-5) {
          const push = radius - dist;
          rx += (dx / dist) * push;
          rz += (dz / dist) * push;
        } else {
          // Inside box fallback: push out along nearest edge
          const penL = Math.abs(rx - box.minX);
          const penR = Math.abs(box.maxX - rx);
          const penT = Math.abs(rz - box.minZ);
          const penB = Math.abs(box.maxZ - rz);
          const m = Math.min(penL, penR, penT, penB);
          if (m === penL) rx = box.minX - radius;
          else if (m === penR) rx = box.maxX + radius;
          else if (m === penT) rz = box.minZ - radius;
          else rz = box.maxZ + radius;
        }
      }
    }
  }
  return [rx, rz];
}

export function TakeoffVrCanvas({
  zoneCode,
  blueprintMode,
  resetSignal,
  exiting,
  joystickRef,
  joystickWakeRef,
  onJumpToZone,
  onWalkIntoZone,
  onPortalsProjected,
  onCameraPoseChange,
  onSceneReady,
  onWebglError,
}: TakeoffVrCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const callbacksRef = useRef({
    onJumpToZone,
    onWalkIntoZone,
    onPortalsProjected,
    onCameraPoseChange,
    onSceneReady,
    onWebglError,
  });
  callbacksRef.current = {
    onJumpToZone,
    onWalkIntoZone,
    onPortalsProjected,
    onCameraPoseChange,
    onSceneReady,
    onWebglError,
  };

  const stateRef = useRef({
    zoneCode,
    blueprintTarget: blueprintMode ? 1 : 0,
    exiting,
  });

  const engineRef = useRef<{
    glideToZone: (nextCode: VrZoneCode) => void;
    resetView: () => void;
    triggerExitPullback: () => void;
    requestRender: () => void;
  } | null>(null);

  useEffect(() => {
    stateRef.current.blueprintTarget = blueprintMode ? 1 : 0;
    engineRef.current?.requestRender();
  }, [blueprintMode]);

  useEffect(() => {
    if (stateRef.current.zoneCode !== zoneCode) {
      stateRef.current.zoneCode = zoneCode;
      engineRef.current?.glideToZone(zoneCode);
    }
  }, [zoneCode]);

  useEffect(() => {
    if (resetSignal > 0) {
      engineRef.current?.resetView();
    }
  }, [resetSignal]);

  useEffect(() => {
    stateRef.current.exiting = exiting;
    if (exiting) {
      engineRef.current?.triggerExitPullback();
    }
  }, [exiting]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      callbacksRef.current.onWebglError();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initW = Math.max(container.clientWidth, 1);
    const initH = Math.max(container.clientHeight, 1);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xc8e0f4);

    // Mandatory studio environment map (RoomEnvironment) for realistic floor specular sheen
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRenderTarget.texture;
    pmremGenerator.dispose();

    // Warm/cool architectural daylight lighting rig (1 shadow caster max)
    const hemiLight = new THREE.HemisphereLight(0xeef6ff, 0xa8b0b8, 0.98);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff5e6, 1.3);
    sunLight.position.set(-20, 24, -22);
    if (!isSoftwareGl) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.near = 2;
      sunLight.shadow.camera.far = 75;
      sunLight.shadow.camera.left = -28;
      sunLight.shadow.camera.right = 28;
      sunLight.shadow.camera.top = 18;
      sunLight.shadow.camera.bottom = -18;
      sunLight.shadow.bias = -0.0004;
      sunLight.shadow.normalBias = 0.02;
    }
    scene.add(sunLight);

    // Subtle overhead ceiling bounce light that follows smoothly above the viewer for crisp floor micro-detail
    const roomFillLight = new THREE.PointLight(0xfffcf5, 11, 20, 1.8);
    roomFillLight.position.set(0, 3.05, 0);
    scene.add(roomFillLight);

    const camera = new THREE.PerspectiveCamera(62, initW / initH, 0.08, 160);
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const initDef = VR_ZONES[stateRef.current.zoneCode];
    const startX = cadXToWorld(initDef.spawnCad.x);
    const startZ = cadYToWorld(initDef.spawnCad.y);

    const camState = {
      posX: startX,
      posZ: startZ,
      targetPosX: startX,
      targetPosZ: startZ,
      velX: 0,
      velZ: 0,
      yaw: initDef.initialYaw,
      targetYaw: initDef.initialYaw,
      pitch: initDef.initialPitch,
      targetPitch: initDef.initialPitch,
      fov: 74,
      targetFov: 62,
      blueprintAlpha: stateRef.current.blueprintTarget,
    };

    const keysHeld = {
      w: false,
      a: false,
      s: false,
      d: false,
      arrowLeft: false,
      arrowRight: false,
      arrowUp: false,
      arrowDown: false,
    };

    let building: SheetA101Building | null = null;
    let disposed = false;

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let hoveredPortalId: string | null = null;
    let lastRaycastMs = 0;
    let lastHudEmitMs = 0;
    let lastPoseEmitMs = 0;

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTickTime = performance.now();

    function syncVisiblePortals(activeZone: VrZoneCode) {
      if (!building) return;
      for (const code of VR_ZONE_ORDER) {
        const show = code === activeZone;
        for (const p of building.portalsByZone[code]) {
          p.group.visible = show;
        }
      }
    }

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function applyBlueprintAlpha(alpha: number) {
      if (!building) return;
      const visible = alpha > 0.005;
      building.blueprintGroup.visible = visible;
      if (!visible) return;
      for (const m of building.blueprintGridMats) m.opacity = alpha * 0.84;
      for (const m of building.blueprintCoveMats) m.opacity = alpha * 0.78;
      building.blueprintWireMat.opacity = alpha * 0.65;
    }

    function updatePortalVisuals() {
      if (!building) return;
      const portals = building.portalsByZone[stateRef.current.zoneCode];
      for (const p of portals) {
        const isHovered = hoveredPortalId === p.id;
        p.group.scale.setScalar(isHovered ? 1.18 : 1.0);
        const discMat = p.discMesh.material as THREE.MeshBasicMaterial;
        discMat.opacity = isHovered ? 0.54 : 0.26;
      }
    }

    function emitProjectedPortals(force = false) {
      if (!building) return;
      const now = performance.now();
      if (!force && now - lastHudEmitMs < 40) return;
      lastHudEmitMs = now;

      const width = container!.clientWidth;
      const height = container!.clientHeight;
      const portals = building.portalsByZone[stateRef.current.zoneCode];
      const projected: ProjectedPortalHud[] = [];

      for (const p of portals) {
        _projVec.copy(p.worldAnchor);
        _projVec.project(camera);
        const inFront = _projVec.z < 1 && _projVec.z > -1;
        const sx = (_projVec.x + 1) * 0.5 * width;
        const sy = (-_projVec.y + 1) * 0.5 * height;
        const onScreen = inFront && sx > 44 && sx < width - 44 && sy > 60 && sy < height - 108;

        projected.push({
          id: p.id,
          targetCode: p.targetCode,
          labelEn: p.labelEn,
          labelEs: p.labelEs,
          hexColor: VR_ZONES[p.targetCode].hexColor,
          screenX: Math.round(sx),
          screenY: Math.round(sy),
          hovered: hoveredPortalId === p.id,
          visible: onScreen,
        });
      }
      callbacksRef.current.onPortalsProjected(projected);
    }

    function emitCameraPose(force = false) {
      const now = performance.now();
      if (!force && now - lastPoseEmitMs < 32) return;
      lastPoseEmitMs = now;
      const cadX = worldXToCad(camState.posX);
      const cadY = worldZToCad(camState.posZ);
      const yawDeg = Math.round(((-camState.yaw * 180) / Math.PI + 720) % 360);
      callbacksRef.current.onCameraPoseChange({ cadX, cadY, yawDeg });
    }

    function requestRender() {
      if (disposed || !building) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed || !building) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTickTime) / 1000, 0.08);
        lastTickTime = now;

        // Combine Keyboard (WASD) + Left Walk Joystick for smooth eye-level free-walk (no feet/hands)
        const joy = joystickRef.current;
        const rawFwd = THREE.MathUtils.clamp(
          (keysHeld.w ? 1 : 0) - (keysHeld.s ? 1 : 0) + (joy?.moveY ?? 0),
          -1,
          1
        );
        const rawStrafe = THREE.MathUtils.clamp(
          (keysHeld.d ? 1 : 0) - (keysHeld.a ? 1 : 0) + (joy?.moveX ?? 0),
          -1,
          1
        );
        const inputMag = Math.hypot(rawFwd, rawStrafe);
        const hasWalkInput = inputMag > 0.01;

        // Combine Right Look Joystick + Arrow Keys for smooth 360° camera rotation
        const rawLookX = THREE.MathUtils.clamp(
          (keysHeld.arrowRight ? 0.85 : 0) - (keysHeld.arrowLeft ? 0.85 : 0) + (joy?.lookX ?? 0),
          -1,
          1
        );
        const rawLookY = THREE.MathUtils.clamp(
          (keysHeld.arrowUp ? 0.85 : 0) - (keysHeld.arrowDown ? 0.85 : 0) + (joy?.lookY ?? 0),
          -1,
          1
        );
        const hasLookInput = Math.abs(rawLookX) > 0.01 || Math.abs(rawLookY) > 0.01;

        if (hasLookInput) {
          camState.targetYaw -= rawLookX * 2.15 * dt;
          camState.targetPitch = THREE.MathUtils.clamp(
            camState.targetPitch + rawLookY * 1.45 * dt,
            -1.08,
            0.92
          );
        }

        if (hasWalkInput) {
          const walkSpeed = 4.4 * Math.min(1, inputMag);
          const normFwd = rawFwd / inputMag;
          const normStrafe = rawStrafe / inputMag;

          const forwardX = -Math.sin(camState.yaw);
          const forwardZ = -Math.cos(camState.yaw);
          const rightX = Math.cos(camState.yaw);
          const rightZ = -Math.sin(camState.yaw);

          const desiredVx = (forwardX * normFwd + rightX * normStrafe) * walkSpeed;
          const desiredVz = (forwardZ * normFwd + rightZ * normStrafe) * walkSpeed;
          camState.velX = THREE.MathUtils.damp(camState.velX, desiredVx, 12, dt);
          camState.velZ = THREE.MathUtils.damp(camState.velZ, desiredVz, 12, dt);
        } else {
          camState.velX = THREE.MathUtils.damp(camState.velX, 0, 14, dt);
          camState.velZ = THREE.MathUtils.damp(camState.velZ, 0, 14, dt);
        }

        const isCoasting = Math.hypot(camState.velX, camState.velZ) > 0.025;
        const isWalking = hasWalkInput || isCoasting;

        if (isWalking) {
          const [nx, nz] = resolveWallCollision(
            camState.posX + camState.velX * dt,
            camState.posZ + camState.velZ * dt,
            0.36,
            building.wallColliders
          );
          camState.posX = nx;
          camState.posZ = nz;
          camState.targetPosX = nx;
          camState.targetPosZ = nz;

          // Detect if user walked across a doorway threshold into an adjacent zone
          const walkedZone = detectZoneAtCad(worldXToCad(nx), worldZToCad(nz));
          if (walkedZone && walkedZone !== stateRef.current.zoneCode) {
            stateRef.current.zoneCode = walkedZone;
            syncVisiblePortals(walkedZone);
            callbacksRef.current.onWalkIntoZone(walkedZone);
          }
        } else {
          const posDamp = isSoftwareGl ? 12 : 6.2;
          camState.posX = THREE.MathUtils.damp(camState.posX, camState.targetPosX, posDamp, dt);
          camState.posZ = THREE.MathUtils.damp(camState.posZ, camState.targetPosZ, posDamp, dt);
        }

        const rotDamp = isSoftwareGl ? 18 : 11.5;
        camState.yaw = THREE.MathUtils.damp(camState.yaw, camState.targetYaw, rotDamp, dt);
        camState.pitch = THREE.MathUtils.damp(camState.pitch, camState.targetPitch, rotDamp, dt);
        camState.fov = THREE.MathUtils.damp(camState.fov, camState.targetFov, rotDamp, dt);
        camState.blueprintAlpha = THREE.MathUtils.damp(
          camState.blueprintAlpha,
          stateRef.current.blueprintTarget,
          8.5,
          dt
        );

        _euler.set(camState.pitch, camState.yaw, 0, 'YXZ');
        camera.quaternion.setFromEuler(_euler);
        camera.position.set(camState.posX, EYE_HEIGHT_M, camState.posZ);
        roomFillLight.position.set(camState.posX, 3.05, camState.posZ);

        if (Math.abs(camera.fov - camState.fov) > 0.02) {
          camera.fov = camState.fov;
          camera.updateProjectionMatrix();
        }
        camera.updateMatrixWorld();

        applyBlueprintAlpha(camState.blueprintAlpha);
        updatePortalVisuals();
        renderer.render(scene, camera);

        const stillMoving =
          isWalking ||
          hasLookInput ||
          Math.abs(camState.posX - camState.targetPosX) > 0.012 ||
          Math.abs(camState.posZ - camState.targetPosZ) > 0.012 ||
          Math.abs(camState.yaw - camState.targetYaw) > 0.0015 ||
          Math.abs(camState.pitch - camState.targetPitch) > 0.0015 ||
          Math.abs(camState.fov - camState.targetFov) > 0.08 ||
          Math.abs(camState.blueprintAlpha - stateRef.current.blueprintTarget) > 0.004;

        emitProjectedPortals(!stillMoving);
        emitCameraPose(!stillMoving);

        const done = () => {
          renderBusy = false;
          if (renderDirty || stillMoving) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    // Load all 6 real photographic Division 09 PBR floor materials and construct the 1:1 Sheet A-101 3D shell
    callbacksRef.current.onSceneReady(false);
    loadAllFlooringPbrMaterials(maxAnisotropy)
      .then((floorSets) => {
        if (disposed) {
          Object.values(floorSets).forEach((fs) => {
            fs.floorMaterial.dispose();
            fs.baseMaterial.dispose();
            fs.textures.forEach((t) => t.dispose());
          });
          return;
        }
        building = buildSheetA101Building(floorSets, maxAnisotropy, isSoftwareGl);
        scene.add(building.root);
        syncVisiblePortals(stateRef.current.zoneCode);
        applyBlueprintAlpha(camState.blueprintAlpha);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        callbacksRef.current.onSceneReady(true);
        emitCameraPose(true);
        lastTickTime = performance.now();
        requestRender();
      })
      .catch(() => {
        if (!disposed) callbacksRef.current.onWebglError();
      });

    // Imperative 3D room glide & view controls
    const wakeLoop = () => {
      lastTickTime = performance.now();
      requestRender();
    };
    joystickWakeRef.current = wakeLoop;

    engineRef.current = {
      glideToZone: (nextCode: VrZoneCode) => {
        const nextDef = VR_ZONES[nextCode];
        camState.velX = 0;
        camState.velZ = 0;
        camState.targetPosX = cadXToWorld(nextDef.spawnCad.x);
        camState.targetPosZ = cadYToWorld(nextDef.spawnCad.y);
        camState.targetYaw = shortestAngleTarget(camState.yaw, nextDef.initialYaw);
        camState.targetPitch = nextDef.initialPitch;
        camState.targetFov = 62;
        hoveredPortalId = null;
        syncVisiblePortals(nextCode);
        wakeLoop();
      },
      resetView: () => {
        const def = VR_ZONES[stateRef.current.zoneCode];
        camState.velX = 0;
        camState.velZ = 0;
        camState.targetPosX = cadXToWorld(def.spawnCad.x);
        camState.targetPosZ = cadYToWorld(def.spawnCad.y);
        camState.targetYaw = shortestAngleTarget(camState.yaw, def.initialYaw);
        camState.targetPitch = def.initialPitch;
        camState.targetFov = 62;
        wakeLoop();
      },
      triggerExitPullback: () => {
        camState.targetFov = 86;
        wakeLoop();
      },
      requestRender,
    };

    // Pointer Drag 360° VR Look (pointerId-isolated for simultaneous mobile multi-touch w/ joysticks)
    let activePointerId: number | null = null;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;
    const canvasEl = renderer.domElement;

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = canvasEl.getBoundingClientRect();
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const raycastPortals = (
      clientX: number,
      clientY: number
    ): { id: string; targetCode: VrZoneCode } | null => {
      if (!building) return null;
      updateNdc(clientX, clientY);
      raycaster.setFromCamera(_pointerNdc, camera);
      const portals = building.portalsByZone[stateRef.current.zoneCode];
      const hitMeshes = portals.map((p) => p.hitMesh);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const targetCode = hits[0].object.userData.portalTarget as VrZoneCode | undefined;
        const id = hits[0].object.userData.portalId as string | undefined;
        if (targetCode && id) return { id, targetCode };
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (activePointerId !== null) return;
      activePointerId = e.pointerId;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvasEl.setPointerCapture(e.pointerId);
      canvasEl.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activePointerId !== null) {
        if (e.pointerId !== activePointerId) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragDistance += Math.hypot(dx, dy);

        const sensitivity = e.pointerType === 'touch' ? 0.0052 : 0.0044;
        camState.targetYaw += dx * sensitivity;
        camState.targetPitch = THREE.MathUtils.clamp(
          camState.targetPitch + dy * sensitivity,
          -1.08,
          0.92
        );
        wakeLoop();
        return;
      }

      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastRaycastMs < 36) return;
      lastRaycastMs = now;
      const hit = raycastPortals(e.clientX, e.clientY);
      const nextId = hit ? hit.id : null;
      if (nextId !== hoveredPortalId) {
        hoveredPortalId = nextId;
        canvasEl.style.cursor = nextId ? 'pointer' : 'grab';
        requestRender();
      }
    };

    const onPointerUpOrCancel = (e: PointerEvent) => {
      if (activePointerId !== e.pointerId) return;
      activePointerId = null;
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId);
      }

      if (e.type === 'pointerup' && dragDistance < 8) {
        const hit = raycastPortals(e.clientX, e.clientY);
        if (hit) {
          callbacksRef.current.onJumpToZone(hit.targetCode);
        }
      }
      canvasEl.style.cursor = hoveredPortalId ? 'pointer' : 'grab';
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camState.targetFov = THREE.MathUtils.clamp(camState.targetFov + e.deltaY * 0.03, 38, 78);
      wakeLoop();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'w') {
        keysHeld.w = true;
        wakeLoop();
      } else if (k === 's') {
        keysHeld.s = true;
        wakeLoop();
      } else if (k === 'a') {
        keysHeld.a = true;
        wakeLoop();
      } else if (k === 'd') {
        keysHeld.d = true;
        wakeLoop();
      } else if (e.key === 'ArrowLeft') {
        keysHeld.arrowLeft = true;
        wakeLoop();
      } else if (e.key === 'ArrowRight') {
        keysHeld.arrowRight = true;
        wakeLoop();
      } else if (e.key === 'ArrowUp') {
        keysHeld.arrowUp = true;
        wakeLoop();
      } else if (e.key === 'ArrowDown') {
        keysHeld.arrowDown = true;
        wakeLoop();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'w') keysHeld.w = false;
      else if (k === 's') keysHeld.s = false;
      else if (k === 'a') keysHeld.a = false;
      else if (k === 'd') keysHeld.d = false;
      else if (e.key === 'ArrowLeft') keysHeld.arrowLeft = false;
      else if (e.key === 'ArrowRight') keysHeld.arrowRight = false;
      else if (e.key === 'ArrowUp') keysHeld.arrowUp = false;
      else if (e.key === 'ArrowDown') keysHeld.arrowDown = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const onContextRestored = () => {
      requestRender();
    };

    canvasEl.style.cursor = 'grab';
    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUpOrCancel);
    window.addEventListener('pointercancel', onPointerUpOrCancel);
    canvasEl.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      engineRef.current = null;
      joystickWakeRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUpOrCancel);
      window.removeEventListener('pointercancel', onPointerUpOrCancel);
      canvasEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);

      if (building) {
        scene.remove(building.root);
        building.dispose();
        building = null;
      }
      envRenderTarget.dispose();
      renderer.dispose();
      if (canvasEl.parentElement === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 overflow-hidden select-none" />;
}
