import * as THREE from 'three';
import {
  createArchitecturalWallTexture,
  createBlueprintGridTexture,
  createCeilingGridTexture,
  type FlooringPbrSet,
} from './flooringMaterials';
import {
  BUILDING_DEPTH_M,
  BUILDING_WIDTH_M,
  cadXToWorld,
  cadYToWorld,
  CEILING_HEIGHT_M,
  VR_ZONE_ORDER,
  VR_ZONES,
  type VrZoneCode,
} from './vrZonesConfig';

export interface DoorPortalNode {
  id: string;
  zoneOwner: VrZoneCode;
  targetCode: VrZoneCode;
  hitMesh: THREE.Mesh;
  discMesh: THREE.Mesh;
  group: THREE.Group;
  worldAnchor: THREE.Vector3;
  labelEn: string;
  labelEs: string;
}

export interface WallColliderBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface SheetA101Building {
  root: THREE.Group;
  portalsByZone: Record<VrZoneCode, DoorPortalNode[]>;
  blueprintGroup: THREE.Group;
  blueprintGridMats: THREE.MeshBasicMaterial[];
  blueprintCoveMats: THREE.MeshBasicMaterial[];
  blueprintWireMat: THREE.LineBasicMaterial;
  wallColliders: WallColliderBox[];
  dispose: () => void;
}

interface WallOpening {
  /** Start coordinate along wall's primary CAD axis (sx for horizontal, sy for vertical) */
  from: number;
  /** End coordinate along wall's primary CAD axis */
  to: number;
  type: 'door' | 'arch' | 'window' | 'storefront';
}

interface WallSegmentSpec {
  orientation: 'H' | 'V';
  /** Fixed CAD coordinate (sy for H, sx for V) */
  fixed: number;
  /** Span along primary CAD axis */
  start: number;
  end: number;
  thickness: number;
  openings?: WallOpening[];
  /** Baseboard color & height on the negative side (-Z/North for H, -X/West for V) */
  negBase?: { color: number; height: number; isFlashCove?: boolean };
  /** Baseboard color & height on the positive side (+Z/South for H, +X/East for V) */
  posBase?: { color: number; height: number; isFlashCove?: boolean };
  /** Optional transparent glass partition wall (for CPT-1 Open Office / Conference divider) */
  isGlassPartition?: boolean;
}

/**
 * Generates a bright, soft California morning architectural sky backdrop texture
 * so looking through North, West, and South Vestibule curtain walls reveals natural daylight.
 */
function createArchitecturalSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#89B8DF');
  grad.addColorStop(0.42, '#C8E0F4');
  grad.addColorStop(0.54, '#EEF4F9');
  grad.addColorStop(0.58, '#D7DFE7');
  grad.addColorStop(1.0, '#A5B2BF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Constructs the complete 1:1 Sheet A-101 Level 02 commercial building shell (148'-0" × 68'-0")
 * with ultra-realistic photographic Division 09 floors, cove bases, brushed aluminum Schluter
 * transitions, curtain-wall glazing, and ZERO furniture or props.
 */
export function buildSheetA101Building(
  floorSets: Record<VrZoneCode, FlooringPbrSet>,
  maxAnisotropy: number,
  isSoftwareGl: boolean
): SheetA101Building {
  const root = new THREE.Group();
  const blueprintGroup = new THREE.Group();
  const wallColliders: WallColliderBox[] = [];

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Register all loaded flooring PBR textures & materials for clean disposal
  for (const code of VR_ZONE_ORDER) {
    const fs = floorSets[code];
    materials.push(fs.floorMaterial, fs.baseMaterial);
    textures.push(...fs.textures);
  }

  // 1. Exterior Architectural Sky Dome (visible through North, West & Vestibule glazing)
  const skyTex = trackTex(createArchitecturalSkyTexture());
  const skyDome = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(95, 32, 20)),
    trackMat(new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false }))
  );
  root.add(skyDome);

  // Clean exterior concrete plaza slab outside windows so nothing floats in empty space
  const plazaMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc9d0d6, roughness: 0.88, metalness: 0.02 })
  );
  const plaza = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(140, 140)), plazaMat);
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = -0.06;
  root.add(plaza);

  // 2. Shared Architectural Shell Materials (Empty Core & Shell Turnover Grade)
  const wallTex = trackTex(createArchitecturalWallTexture('#F2F4F7', maxAnisotropy));
  const wallMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.86,
      metalness: 0.01,
    })
  );

  const mullionMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2a323c,
      roughness: 0.34,
      metalness: 0.82,
    })
  );

  const schluterMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.24,
      metalness: 0.9,
    })
  );

  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xd8ecf8,
      roughness: 0.08,
      metalness: 0.08,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );

  const interiorGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe6f2f9,
      roughness: 0.06,
      metalness: 0.05,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );

  const columnMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: wallTex,
      color: 0xe8edf2,
      roughness: 0.8,
      metalness: 0.02,
    })
  );

  const blueprintGridMats: THREE.MeshBasicMaterial[] = [];
  const blueprintCoveMats: THREE.MeshBasicMaterial[] = [];
  const blueprintWireMat = trackMat(
    new THREE.LineBasicMaterial({
      color: 0x4baeed,
      transparent: true,
      opacity: 0,
    })
  );
  const blueprintWirePoints: number[] = [];

  // 3. Build Exact 1:1 Floor Slabs for All 6 Sheet A-101 Zones (World-Meter UVs)
  for (const code of VR_ZONE_ORDER) {
    const def = VR_ZONES[code];
    const pbr = floorSets[code];

    const shape = new THREE.Shape();
    def.cadPolygon.forEach(([sx, sy], idx) => {
      const wx = cadXToWorld(sx);
      const wz = cadYToWorld(sy);
      // Shape XY rotated -PI/2 around X maps (x, y, 0) -> (x, 0, -y)
      if (idx === 0) shape.moveTo(wx, -wz);
      else shape.lineTo(wx, -wz);
    });
    shape.closePath();

    // Realistic floor mesh with true 1:1 world-meter UV scale
    const floorGeo = trackGeo(new THREE.ShapeGeometry(shape));
    const posAttr = floorGeo.attributes.position;
    const uvAttr = floorGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      uvAttr.setXY(i, vx / pbr.tileSizeMeters, vy / pbr.tileSizeMeters);
    }
    uvAttr.needsUpdate = true;

    const floorMesh = new THREE.Mesh(floorGeo, pbr.floorMaterial);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = !isSoftwareGl;
    root.add(floorMesh);

    // Matching 2'-0" (0.61m) CAD Blueprint Takeoff Overlay floor mesh
    const bpGeo = trackGeo(new THREE.ShapeGeometry(shape));
    const bpPos = bpGeo.attributes.position;
    const bpUv = bpGeo.attributes.uv;
    for (let i = 0; i < bpPos.count; i++) {
      bpUv.setXY(i, bpPos.getX(i) / 0.61, bpPos.getY(i) / 0.61);
    }
    bpUv.needsUpdate = true;

    const bpTex = trackTex(createBlueprintGridTexture(def.hexColor, maxAnisotropy));
    const bpMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: bpTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    blueprintGridMats.push(bpMat);

    const bpMesh = new THREE.Mesh(bpGeo, bpMat);
    bpMesh.rotation.x = -Math.PI / 2;
    bpMesh.position.y = 0.012;
    blueprintGroup.add(bpMesh);

    // Blueprint Cove-Base LF Perimeter Highlight Ribbons
    const bpCoveMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(def.hexColor),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    blueprintCoveMats.push(bpCoveMat);

    const pts = def.cadPolygon;
    for (let i = 0; i < pts.length; i++) {
      const [sx1, sy1] = pts[i];
      const [sx2, sy2] = pts[(i + 1) % pts.length];
      const x1 = cadXToWorld(sx1);
      const z1 = cadYToWorld(sy1);
      const x2 = cadXToWorld(sx2);
      const z2 = cadYToWorld(sy2);

      blueprintWirePoints.push(x1, 0.03, z1, x2, 0.03, z2);
      blueprintWirePoints.push(x1, CEILING_HEIGHT_M - 0.02, z1, x2, CEILING_HEIGHT_M - 0.02, z2);
      blueprintWirePoints.push(x1, 0.03, z1, x1, CEILING_HEIGHT_M - 0.02, z1);

      const segLen = Math.hypot(x2 - x1, z2 - z1);
      const rail = new THREE.Mesh(
        trackGeo(new THREE.PlaneGeometry(segLen, def.baseHeight * 1.4)),
        bpCoveMat
      );
      rail.position.set((x1 + x2) * 0.5, def.baseHeight * 0.7 + 0.01, (z1 + z2) * 0.5);
      rail.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      blueprintGroup.add(rail);
    }
  }

  // 4. Suspended 2'×4' Commercial Acoustic Ceiling + Recessed Linear Architectural LEDs
  const ceilTex = trackTex(createCeilingGridTexture(maxAnisotropy));
  ceilTex.repeat.set(BUILDING_WIDTH_M / 1.22, BUILDING_DEPTH_M / 1.22);
  const ceilMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: ceilTex,
      roughness: 0.92,
      metalness: 0.0,
    })
  );

  // Main building ceiling + PT-1 South vestibule ceiling cap
  const mainCeil = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(BUILDING_WIDTH_M + 0.4, BUILDING_DEPTH_M + 0.4)),
    ceilMat
  );
  mainCeil.rotation.x = Math.PI / 2;
  mainCeil.position.set(0, CEILING_HEIGHT_M, 0);
  root.add(mainCeil);

  const vestW = cadXToWorld(436) - cadXToWorld(334) + 0.3;
  const vestD = cadYToWorld(444) - cadYToWorld(428) + 0.3;
  const vestCeil = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(vestW, vestD)), ceilMat);
  vestCeil.rotation.x = Math.PI / 2;
  vestCeil.position.set(
    (cadXToWorld(334) + cadXToWorld(436)) * 0.5,
    CEILING_HEIGHT_M,
    (cadYToWorld(428) + cadYToWorld(444)) * 0.5
  );
  root.add(vestCeil);

  // Recessed Linear Architectural LED Troffers (clean per-bay placement, zero hanging clutter)
  const ledBezelMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.65 })
  );
  const ledDiffuserMat = trackMat(
    new THREE.MeshBasicMaterial({ color: 0xfffef8 })
  );
  const addLinearLed = (cadX: number, cadY: number, lenM: number, rotate90 = false) => {
    const g = new THREE.Group();
    const bezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(lenM + 0.05, 0.025, 0.16)), ledBezelMat);
    const diff = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(lenM, 0.12)), ledDiffuserMat);
    diff.rotation.x = Math.PI / 2;
    diff.position.y = -0.014;
    g.add(bezel, diff);
    if (rotate90) g.rotation.y = Math.PI / 2;
    g.position.set(cadXToWorld(cadX), CEILING_HEIGHT_M - 0.012, cadYToWorld(cadY));
    root.add(g);
  };

  // CPT-1 Open Office + Conference LEDs
  addLinearLed(145, 145, 3.6);
  addLinearLed(145, 205, 3.6);
  addLinearLed(225, 145, 3.6);
  addLinearLed(225, 205, 3.6);
  addLinearLed(345, 145, 3.8);
  addLinearLed(345, 205, 3.8);
  // SV-1 Lab cleanroom linear panels
  addLinearLed(492, 145, 3.6);
  addLinearLed(492, 205, 3.6);
  // RF-1 Stair / Fitness
  addLinearLed(626, 150, 3.2);
  addLinearLed(626, 205, 3.2);
  // LVT-1 Corridor + Break Area
  addLinearLed(168, 282, 4.0);
  addLinearLed(320, 282, 4.4);
  addLinearLed(452, 282, 3.6);
  addLinearLed(168, 366, 3.8);
  // PT-1 Lobby + Vestibule
  addLinearLed(342, 370, 3.6);
  addLinearLed(446, 370, 3.6);
  // EP-1 Utility & Storage
  addLinearLed(600, 310, 3.6);
  addLinearLed(600, 382, 3.6);

  // 5. Architectural Wall Builder Helper (Exact Sheet A-101 Walls + Cutouts + Cove Base + Schluter)
  const baseMatCache = new Map<number, THREE.MeshStandardMaterial>();
  const getBaseMat = (hex: number) => {
    let m = baseMatCache.get(hex);
    if (!m) {
      m = trackMat(new THREE.MeshStandardMaterial({ color: hex, roughness: 0.48, metalness: 0.05 }));
      baseMatCache.set(hex, m);
    }
    return m;
  };

  const addBox = (
    cx: number,
    cy: number,
    cz: number,
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    collide = false,
    castShadow = false
  ) => {
    if (w <= 0.01 || h <= 0.01 || d <= 0.01) return;
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.set(cx, cy, cz);
    if (castShadow && !isSoftwareGl) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    root.add(mesh);

    if (collide) {
      wallColliders.push({
        minX: cx - w * 0.5,
        maxX: cx + w * 0.5,
        minZ: cz - d * 0.5,
        maxZ: cz + d * 0.5,
      });
    }
  };

  const buildWall = (spec: WallSegmentSpec) => {
    const isH = spec.orientation === 'H';
    const openings = [...(spec.openings ?? [])].sort((a, b) => a.from - b.from);
    const fixedWorld = isH ? cadYToWorld(spec.fixed) : cadXToWorld(spec.fixed);
    const t = spec.thickness;

    const addSolidPiece = (
      fromCad: number,
      toCad: number,
      yBottom: number,
      yTop: number,
      includeBaseboard: boolean,
      collide: boolean
    ) => {
      const p1 = isH ? cadXToWorld(fromCad) : cadYToWorld(fromCad);
      const p2 = isH ? cadXToWorld(toCad) : cadYToWorld(toCad);
      const len = Math.abs(p2 - p1);
      if (len < 0.03) return;
      const mid = (p1 + p2) * 0.5;
      const h = yTop - yBottom;
      const cy = yBottom + h * 0.5;

      if (spec.isGlassPartition && yBottom < 0.1 && yTop > 2.5) {
        // Architectural floor-to-ceiling office glass wall with slim aluminum tracks & vertical mullions
        addBox(
          isH ? mid : fixedWorld,
          0.04,
          isH ? fixedWorld : mid,
          isH ? len : 0.07,
          0.08,
          isH ? 0.07 : len,
          mullionMat,
          collide
        );
        addBox(
          isH ? mid : fixedWorld,
          CEILING_HEIGHT_M - 0.04,
          isH ? fixedWorld : mid,
          isH ? len : 0.07,
          0.08,
          isH ? 0.07 : len,
          mullionMat
        );
        // Glass pane
        addBox(
          isH ? mid : fixedWorld,
          CEILING_HEIGHT_M * 0.5,
          isH ? fixedWorld : mid,
          isH ? len : 0.018,
          CEILING_HEIGHT_M - 0.16,
          isH ? 0.018 : len,
          interiorGlassMat
        );
        // Vertical aluminum mullions every ~1.6m
        const panels = Math.max(1, Math.round(len / 1.6));
        for (let i = 0; i <= panels; i++) {
          const mp = p1 + (p2 - p1) * (i / panels);
          addBox(
            isH ? mp : fixedWorld,
            CEILING_HEIGHT_M * 0.5,
            isH ? fixedWorld : mp,
            0.055,
            CEILING_HEIGHT_M,
            0.055,
            mullionMat
          );
        }
        return;
      }

      addBox(
        isH ? mid : fixedWorld,
        cy,
        isH ? fixedWorld : mid,
        isH ? len : t,
        h,
        isH ? t : len,
        wallMat,
        collide,
        true
      );

      if (includeBaseboard && yBottom <= 0.01) {
        const baseThick = 0.016;
        if (spec.negBase) {
          const bh = spec.negBase.height;
          const offset = -(t * 0.5 + baseThick * 0.5);
          addBox(
            isH ? mid : fixedWorld + offset,
            bh * 0.5,
            isH ? fixedWorld + offset : mid,
            isH ? len : baseThick,
            bh,
            isH ? baseThick : len,
            getBaseMat(spec.negBase.color)
          );
          if (spec.negBase.isFlashCove) {
            // Brushed aluminum J-cap trim strip along top of 6" integral flash cove
            addBox(
              isH ? mid : fixedWorld + offset - 0.002,
              bh + 0.006,
              isH ? fixedWorld + offset - 0.002 : mid,
              isH ? len : 0.012,
              0.012,
              isH ? 0.012 : len,
              schluterMat
            );
          }
        }
        if (spec.posBase) {
          const bh = spec.posBase.height;
          const offset = t * 0.5 + baseThick * 0.5;
          addBox(
            isH ? mid : fixedWorld + offset,
            bh * 0.5,
            isH ? fixedWorld + offset : mid,
            isH ? len : baseThick,
            bh,
            isH ? baseThick : len,
            getBaseMat(spec.posBase.color)
          );
          if (spec.posBase.isFlashCove) {
            addBox(
              isH ? mid : fixedWorld + offset + 0.002,
              bh + 0.006,
              isH ? fixedWorld + offset + 0.002 : mid,
              isH ? len : 0.012,
              0.012,
              isH ? 0.012 : len,
              schluterMat
            );
          }
        }
      }
    };

    let cursor = spec.start;
    for (const op of openings) {
      if (op.from > cursor) {
        addSolidPiece(cursor, op.from, 0, CEILING_HEIGHT_M, true, true);
      }

      const p1 = isH ? cadXToWorld(op.from) : cadYToWorld(op.from);
      const p2 = isH ? cadXToWorld(op.to) : cadYToWorld(op.to);
      const len = Math.abs(p2 - p1);
      const mid = (p1 + p2) * 0.5;

      if (op.type === 'door' || op.type === 'arch') {
        const headH = op.type === 'arch' ? 2.72 : 2.28;
        // Drywall header above doorway
        addSolidPiece(op.from, op.to, headH, CEILING_HEIGHT_M, false, false);

        // Dark anodized aluminum commercial door frame jambs + head
        const jambW = 0.055;
        const frameD = t + 0.025;
        addBox(
          isH ? p1 + jambW * 0.5 : fixedWorld,
          headH * 0.5,
          isH ? fixedWorld : p1 + jambW * 0.5,
          isH ? jambW : frameD,
          headH,
          isH ? frameD : jambW,
          mullionMat
        );
        addBox(
          isH ? p2 - jambW * 0.5 : fixedWorld,
          headH * 0.5,
          isH ? fixedWorld : p2 - jambW * 0.5,
          isH ? jambW : frameD,
          headH,
          isH ? frameD : jambW,
          mullionMat
        );
        addBox(
          isH ? mid : fixedWorld,
          headH - 0.03,
          isH ? fixedWorld : mid,
          isH ? len : frameD,
          0.06,
          isH ? frameD : len,
          mullionMat
        );

        // Brushed aluminum Schluter floor finish transition strip flush across threshold
        addBox(
          isH ? mid : fixedWorld,
          0.003,
          isH ? fixedWorld : mid,
          isH ? len - 0.08 : 0.065,
          0.006,
          isH ? 0.065 : len - 0.08,
          schluterMat
        );
      } else if (op.type === 'window' || op.type === 'storefront') {
        const sillH = op.type === 'storefront' ? 0.0 : 0.52;
        const headH = op.type === 'storefront' ? 2.86 : 2.96;
        if (sillH > 0.01) {
          addSolidPiece(op.from, op.to, 0, sillH, true, true);
        } else {
          // Storefront exterior collision barrier
          wallColliders.push({
            minX: isH ? Math.min(p1, p2) : fixedWorld - t * 0.5,
            maxX: isH ? Math.max(p1, p2) : fixedWorld + t * 0.5,
            minZ: isH ? fixedWorld - t * 0.5 : Math.min(p1, p2),
            maxZ: isH ? fixedWorld + t * 0.5 : Math.max(p1, p2),
          });
        }
        addSolidPiece(op.from, op.to, headH, CEILING_HEIGHT_M, false, false);

        const winH = headH - sillH;
        const winCy = sillH + winH * 0.5;
        // Aluminum sill + head + transom + vertical curtain-wall mullions
        addBox(
          isH ? mid : fixedWorld,
          sillH + 0.035,
          isH ? fixedWorld : mid,
          isH ? len : t * 0.72,
          0.07,
          isH ? t * 0.72 : len,
          mullionMat
        );
        addBox(
          isH ? mid : fixedWorld,
          headH - 0.035,
          isH ? fixedWorld : mid,
          isH ? len : t * 0.72,
          0.07,
          isH ? t * 0.72 : len,
          mullionMat
        );
        addBox(
          isH ? mid : fixedWorld,
          2.28,
          isH ? fixedWorld : mid,
          isH ? len : 0.07,
          0.055,
          isH ? 0.07 : len,
          mullionMat
        );

        const panes = Math.max(2, Math.round(len / 1.45));
        for (let i = 0; i <= panes; i++) {
          const mp = p1 + (p2 - p1) * (i / panes);
          addBox(
            isH ? mp : fixedWorld,
            winCy,
            isH ? fixedWorld : mp,
            0.065,
            winH,
            0.065,
            mullionMat
          );
        }

        // Glazing glass sheet
        addBox(
          isH ? mid : fixedWorld,
          winCy,
          isH ? fixedWorld : mid,
          isH ? len : 0.02,
          winH - 0.08,
          isH ? 0.02 : len,
          glassMat
        );
      }

      cursor = op.to;
    }

    if (cursor < spec.end) {
      addSolidPiece(cursor, spec.end, 0, CEILING_HEIGHT_M, true, true);
    }
  };

  // EXACT SHEET A-101 WALLS (1:1 coordinates from TakeoffCadCanvas.tsx!)
  const walls: WallSegmentSpec[] = [
    // Exterior North Wall (y=96) split cleanly by zone so each room gets its exact cove base
    {
      orientation: 'H',
      fixed: 96,
      start: 78,
      end: 418,
      thickness: 0.26,
      openings: [
        { from: 110, to: 240, type: 'window' },
        { from: 280, to: 400, type: 'window' },
      ],
      posBase: { color: 0x26313d, height: 0.105 },
    },
    {
      orientation: 'H',
      fixed: 96,
      start: 418,
      end: 566,
      thickness: 0.26,
      openings: [{ from: 440, to: 546, type: 'window' }],
      posBase: { color: 0xc5cfd7, height: 0.16, isFlashCove: true },
    },
    {
      orientation: 'H',
      fixed: 96,
      start: 566,
      end: 686,
      thickness: 0.26,
      posBase: { color: 0x22252c, height: 0.105 },
    },

    // Exterior West Wall (x=78)
    {
      orientation: 'V',
      fixed: 78,
      start: 96,
      end: 252,
      thickness: 0.26,
      openings: [{ from: 120, to: 230, type: 'window' }],
      posBase: { color: 0x26313d, height: 0.105 },
    },
    {
      orientation: 'V',
      fixed: 78,
      start: 252,
      end: 428,
      thickness: 0.26,
      posBase: { color: 0x32302d, height: 0.105 },
    },

    // Exterior East Wall (x=686)
    {
      orientation: 'V',
      fixed: 686,
      start: 96,
      end: 252,
      thickness: 0.26,
      negBase: { color: 0x22252c, height: 0.105 },
    },
    {
      orientation: 'V',
      fixed: 686,
      start: 252,
      end: 428,
      thickness: 0.26,
      negBase: { color: 0x6f7f7c, height: 0.115, isFlashCove: true },
    },

    // Exterior South Wall (y=428) + PT-1 South Vestibule Bump-Out (y=444)
    {
      orientation: 'H',
      fixed: 428,
      start: 78,
      end: 258,
      thickness: 0.26,
      negBase: { color: 0x32302d, height: 0.105 },
    },
    {
      orientation: 'H',
      fixed: 428,
      start: 258,
      end: 334,
      thickness: 0.26,
      negBase: { color: 0x45494d, height: 0.155 },
    },
    {
      orientation: 'V',
      fixed: 334,
      start: 428,
      end: 444,
      thickness: 0.22,
      posBase: { color: 0x45494d, height: 0.155 },
    },
    {
      orientation: 'H',
      fixed: 444,
      start: 334,
      end: 436,
      thickness: 0.22,
      openings: [{ from: 340, to: 430, type: 'storefront' }],
      negBase: { color: 0x45494d, height: 0.155 },
    },
    {
      orientation: 'V',
      fixed: 436,
      start: 428,
      end: 444,
      thickness: 0.22,
      negBase: { color: 0x45494d, height: 0.155 },
    },
    {
      orientation: 'H',
      fixed: 428,
      start: 436,
      end: 512,
      thickness: 0.26,
      negBase: { color: 0x45494d, height: 0.155 },
    },
    {
      orientation: 'H',
      fixed: 428,
      start: 512,
      end: 686,
      thickness: 0.26,
      negBase: { color: 0x6f7f7c, height: 0.115, isFlashCove: true },
    },

    // Interior Corridor Partition (y=252) with exact Sheet A-101 door openings
    {
      orientation: 'H',
      fixed: 252,
      start: 78,
      end: 418,
      thickness: 0.16,
      openings: [
        { from: 162, to: 190, type: 'door' },
        { from: 310, to: 338, type: 'door' },
      ],
      negBase: { color: 0x26313d, height: 0.105 },
      posBase: { color: 0x32302d, height: 0.105 },
    },
    {
      orientation: 'H',
      fixed: 252,
      start: 418,
      end: 512,
      thickness: 0.16,
      openings: [{ from: 454, to: 498, type: 'door' }],
      negBase: { color: 0xc5cfd7, height: 0.16, isFlashCove: true },
      posBase: { color: 0x32302d, height: 0.105 },
    },
    {
      orientation: 'H',
      fixed: 252,
      start: 512,
      end: 566,
      thickness: 0.16,
      negBase: { color: 0xc5cfd7, height: 0.16, isFlashCove: true },
      posBase: { color: 0x6f7f7c, height: 0.115, isFlashCove: true },
    },
    {
      orientation: 'H',
      fixed: 252,
      start: 566,
      end: 686,
      thickness: 0.16,
      openings: [{ from: 596, to: 624, type: 'door' }],
      negBase: { color: 0x22252c, height: 0.105 },
      posBase: { color: 0x6f7f7c, height: 0.115, isFlashCove: true },
    },

    // CPT-1 Internal Glass Partition (x=272) dividing Open Office & Conference
    {
      orientation: 'V',
      fixed: 272,
      start: 96,
      end: 252,
      thickness: 0.1,
      isGlassPartition: true,
      openings: [{ from: 184, to: 214, type: 'door' }],
    },

    // CPT-1 / SV-1 Solid Partition (x=418) — NO door
    {
      orientation: 'V',
      fixed: 418,
      start: 96,
      end: 252,
      thickness: 0.16,
      negBase: { color: 0x26313d, height: 0.105 },
      posBase: { color: 0xc5cfd7, height: 0.16, isFlashCove: true },
    },

    // SV-1 / RF-1 Solid Partition (x=566) — NO door
    {
      orientation: 'V',
      fixed: 566,
      start: 96,
      end: 252,
      thickness: 0.16,
      negBase: { color: 0xc5cfd7, height: 0.16, isFlashCove: true },
      posBase: { color: 0x22252c, height: 0.105 },
    },

    // LVT-1 / PT-1 Lobby North Partition (y=312) with architectural corridor archway
    {
      orientation: 'H',
      fixed: 312,
      start: 258,
      end: 512,
      thickness: 0.16,
      openings: [{ from: 320, to: 364, type: 'arch' }],
      negBase: { color: 0x32302d, height: 0.105 },
      posBase: { color: 0x45494d, height: 0.155 },
    },

    // LVT-1 / PT-1 West Lobby Solid Partition (x=258)
    {
      orientation: 'V',
      fixed: 258,
      start: 312,
      end: 428,
      thickness: 0.16,
      negBase: { color: 0x32302d, height: 0.105 },
      posBase: { color: 0x45494d, height: 0.155 },
    },

    // EP-1 West Partition (x=512): Door to LVT-1 Corridor (y=270..298), Solid to PT-1 (y=312..428)
    {
      orientation: 'V',
      fixed: 512,
      start: 252,
      end: 312,
      thickness: 0.16,
      openings: [{ from: 270, to: 298, type: 'door' }],
      negBase: { color: 0x32302d, height: 0.105 },
      posBase: { color: 0x6f7f7c, height: 0.115, isFlashCove: true },
    },
    {
      orientation: 'V',
      fixed: 512,
      start: 312,
      end: 428,
      thickness: 0.16,
      negBase: { color: 0x45494d, height: 0.155 },
      posBase: { color: 0x6f7f7c, height: 0.115, isFlashCove: true },
    },
  ];

  walls.forEach(buildWall);

  // 6. Exact Structural Steel Columns (Sheet A-101 black grid intersection squares)
  const columnCoords: [number, number][] = [
    [78, 96],
    [258, 96],
    [418, 96],
    [566, 96],
    [686, 96],
    [78, 252],
    [258, 252],
    [418, 252],
    [566, 252],
    [686, 252],
    [78, 428],
    [258, 428],
    [686, 428],
  ];
  for (const [cx, cy] of columnCoords) {
    addBox(
      cadXToWorld(cx),
      CEILING_HEIGHT_M * 0.5,
      cadYToWorld(cy),
      0.42,
      CEILING_HEIGHT_M,
      0.42,
      columnMat,
      true,
      true
    );
  }

  // Finalize Blueprint Wireframe Geometry
  const wireGeo = trackGeo(new THREE.BufferGeometry());
  wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(blueprintWirePoints, 3));
  blueprintGroup.add(new THREE.LineSegments(wireGeo, blueprintWireMat));
  blueprintGroup.visible = false;
  root.add(blueprintGroup);

  // 7. Matterport Floor Waypoint Portals at Every Real Doorway Threshold
  const portalsByZone = {} as Record<VrZoneCode, DoorPortalNode[]>;
  const outerRingGeo = trackGeo(new THREE.RingGeometry(0.32, 0.39, 44));
  outerRingGeo.rotateX(-Math.PI / 2);
  const innerRingGeo = trackGeo(new THREE.RingGeometry(0.16, 0.21, 32));
  innerRingGeo.rotateX(-Math.PI / 2);
  const discGeo = trackGeo(new THREE.CircleGeometry(0.31, 32));
  discGeo.rotateX(-Math.PI / 2);
  const hitGeo = trackGeo(new THREE.CylinderGeometry(0.68, 0.68, 1.1, 14));
  const hitMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));

  for (const code of VR_ZONE_ORDER) {
    const def = VR_ZONES[code];
    const list: DoorPortalNode[] = [];

    for (const link of def.portals) {
      const targetHex = VR_ZONES[link.targetCode].hexColor;
      const wx = cadXToWorld(link.cadX);
      const wz = cadYToWorld(link.cadY);

      const portalGroup = new THREE.Group();
      portalGroup.position.set(wx, 0.022, wz);

      const outerRing = new THREE.Mesh(
        outerRingGeo,
        trackMat(
          new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.92,
            depthWrite: false,
          })
        )
      );
      const innerRing = new THREE.Mesh(
        innerRingGeo,
        trackMat(
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(targetHex),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.96,
            depthWrite: false,
          })
        )
      );
      innerRing.position.y = 0.003;

      const discMesh = new THREE.Mesh(
        discGeo,
        trackMat(
          new THREE.MeshBasicMaterial({
            color: new THREE.Color(targetHex),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.26,
            depthWrite: false,
          })
        )
      );
      discMesh.position.y = -0.002;

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = 0.45;
      hitMesh.layers.set(1);
      hitMesh.userData.portalTarget = link.targetCode;
      hitMesh.userData.portalId = link.id;

      portalGroup.add(outerRing, innerRing, discMesh, hitMesh);
      portalGroup.visible = false;
      root.add(portalGroup);

      list.push({
        id: link.id,
        zoneOwner: code,
        targetCode: link.targetCode,
        hitMesh,
        discMesh,
        group: portalGroup,
        worldAnchor: new THREE.Vector3(wx, 0.56, wz),
        labelEn: link.labelEn,
        labelEs: link.labelEs,
      });
    }
    portalsByZone[code] = list;
  }

  return {
    root,
    portalsByZone,
    blueprintGroup,
    blueprintGridMats,
    blueprintCoveMats,
    blueprintWireMat,
    wallColliders,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
