export type VrZoneCode = 'CPT-1' | 'LVT-1' | 'PT-1' | 'SV-1' | 'RF-1' | 'EP-1';

/**
 * Exact Sheet A-101 CAD coordinate bounds (from TakeoffCadCanvas.tsx)
 * 148'-0" (45.11m) East-West × 68'-0" (20.73m) North-South
 * -Z = North (y = 96), +Z = South (y = 428), -X = West (x = 78), +X = East (x = 686)
 */
export const CAD_X_MIN = 78;
export const CAD_X_MAX = 686;
export const CAD_Y_MIN = 96;
export const CAD_Y_MAX = 428;

export const BUILDING_WIDTH_M = 45.11; // 148'-0"
export const BUILDING_DEPTH_M = 20.73; // 68'-0"
export const CEILING_HEIGHT_M = 3.35; // 11'-0" commercial ceiling
export const EYE_HEIGHT_M = 1.65;

export function cadXToWorld(sx: number): number {
  return ((sx - CAD_X_MIN) / (CAD_X_MAX - CAD_X_MIN) - 0.5) * BUILDING_WIDTH_M;
}

export function cadYToWorld(sy: number): number {
  return ((sy - CAD_Y_MIN) / (CAD_Y_MAX - CAD_Y_MIN) - 0.5) * BUILDING_DEPTH_M;
}

export function worldXToCad(wx: number): number {
  return (wx / BUILDING_WIDTH_M + 0.5) * (CAD_X_MAX - CAD_X_MIN) + CAD_X_MIN;
}

export function worldZToCad(wz: number): number {
  return (wz / BUILDING_DEPTH_M + 0.5) * (CAD_Y_MAX - CAD_Y_MIN) + CAD_Y_MIN;
}

export interface VrPortalLink {
  id: string;
  targetCode: VrZoneCode;
  /** Exact Sheet A-101 SVG coordinates of the real doorway threshold */
  cadX: number;
  cadY: number;
  labelEn: string;
  labelEs: string;
}

export interface VrZoneDefinition {
  code: VrZoneCode;
  hexColor: string;
  csiCode: string;
  roomTag: string;
  nameEn: string;
  nameEs: string;
  spaceEn: string;
  spaceEs: string;
  specNoteEn: string;
  specNoteEs: string;
  baseNoteEn: string;
  baseNoteEs: string;
  areaSf: number;
  baseLf: number;
  /** Real close-up Division 09 finish swatch photo */
  swatchSrc: string;
  /** Exact Sheet A-101 floor polygon vertices in CAD SVG coordinates [sx, sy] */
  cadPolygon: [number, number][];
  /** Cove base height in meters (4" = 0.105m, 6" = 0.155m) */
  baseHeight: number;
  isFlashCove: boolean;
  /** Standing viewpoint in exact Sheet A-101 CAD coordinates */
  spawnCad: { x: number; y: number };
  /** Initial compass look yaw in radians (0 = North/-Z, -PI/2 = East/+X, +PI/2 = West/-X, PI = South/+Z) */
  initialYaw: number;
  initialPitch: number;
  /** Real CAD doorways visible from this zone */
  portals: VrPortalLink[];
}

export const VR_ZONE_ORDER: VrZoneCode[] = [
  'CPT-1',
  'LVT-1',
  'PT-1',
  'SV-1',
  'RF-1',
  'EP-1',
];

export const VR_ZONES: Record<VrZoneCode, VrZoneDefinition> = {
  'CPT-1': {
    code: 'CPT-1',
    hexColor: '#1F86CD',
    csiCode: '09 68 13',
    roomTag: '201',
    nameEn: 'Carpet Tile',
    nameEs: 'Alfombra Modular',
    spaceEn: 'Open Office & Conference',
    spaceEs: 'Oficina Abierta y Sala de Juntas',
    specNoteEn: '24" × 24" Modular Loop Pile · Quarter-Turn',
    specNoteEs: 'Modular 24" × 24" · Instalación a Cuarto de Giro',
    baseNoteEn: '4" Thermoplastic Rubber Cove Base',
    baseNoteEs: 'Zócalo Sanitario de Caucho 4"',
    areaSf: 21400,
    baseLf: 1840,
    swatchSrc: '/assets/finishes/finish_carpet_tile.jpg',
    cadPolygon: [
      [78, 96],
      [418, 96],
      [418, 252],
      [78, 252],
    ],
    baseHeight: 0.105,
    isFlashCove: false,
    spawnCad: { x: 186, y: 174 },
    // Look East-South-East across carpet tile toward glass conference divider & corridor doorway
    initialYaw: -1.95,
    initialPitch: -0.22,
    portals: [
      {
        id: 'cpt-open-to-lvt',
        targetCode: 'LVT-1',
        cadX: 176,
        cadY: 252,
        labelEn: 'Hallway & Break Area',
        labelEs: 'Pasillo y Comedor',
      },
      {
        id: 'cpt-conf-to-lvt',
        targetCode: 'LVT-1',
        cadX: 324,
        cadY: 252,
        labelEn: 'Corridor (Conf Door)',
        labelEs: 'Pasillo (Sala Juntas)',
      },
    ],
  },
  'LVT-1': {
    code: 'LVT-1',
    hexColor: '#16BBBC',
    csiCode: '09 65 19',
    roomTag: '206',
    nameEn: 'Luxury Vinyl Tile',
    nameEs: 'Loseta Vinílica LVT',
    spaceEn: 'Hallway & Break Area',
    spaceEs: 'Pasillo y Área de Descanso',
    specNoteEn: '5mm Commercial Plank · 20 mil Wear Layer',
    specNoteEs: 'Duela Comercial 5mm · Capa de Desgaste 20 mil',
    baseNoteEn: '4" Cove Base + Schluter Transitions',
    baseNoteEs: 'Zócalo 4" + Transiciones Schluter',
    areaSf: 9850,
    baseLf: 1120,
    swatchSrc: '/assets/finishes/finish_lvt.jpg',
    // Exact Sheet A-101 L-shaped polygon terminating cleanly at the x=512 EP-1 partition wall
    cadPolygon: [
      [78, 252],
      [512, 252],
      [512, 312],
      [258, 312],
      [258, 428],
      [78, 428],
    ],
    baseHeight: 0.105,
    isFlashCove: false,
    spawnCad: { x: 200, y: 282 },
    // Look East straight down the LVT-1 corridor showing doors to CPT-1, SV-1, PT-1 & EP-1
    initialYaw: -1.48,
    initialPitch: -0.18,
    portals: [
      {
        id: 'lvt-to-cpt-open',
        targetCode: 'CPT-1',
        cadX: 176,
        cadY: 252,
        labelEn: 'Open Office (CPT-1)',
        labelEs: 'Oficina Abierta (CPT-1)',
      },
      {
        id: 'lvt-to-cpt-conf',
        targetCode: 'CPT-1',
        cadX: 324,
        cadY: 252,
        labelEn: 'Conference (CPT-1)',
        labelEs: 'Sala de Juntas (CPT-1)',
      },
      {
        id: 'lvt-to-sv',
        targetCode: 'SV-1',
        cadX: 476,
        cadY: 252,
        labelEn: 'Lab & Prep Room',
        labelEs: 'Laboratorio y Preparación',
      },
      {
        id: 'lvt-to-pt',
        targetCode: 'PT-1',
        cadX: 342,
        cadY: 312,
        labelEn: 'Lobby & Restrooms',
        labelEs: 'Lobby y Sanitarios',
      },
      {
        id: 'lvt-to-ep',
        targetCode: 'EP-1',
        cadX: 512,
        cadY: 284,
        labelEn: 'Utility & Storage',
        labelEs: 'Cuarto Técnico y Bodega',
      },
    ],
  },
  'PT-1': {
    code: 'PT-1',
    hexColor: '#E7B643',
    csiCode: '09 30 13',
    roomTag: '207',
    nameEn: 'Porcelain Tile',
    nameEs: 'Porcelanato Rectificado',
    spaceEn: 'Lobby & Restrooms',
    spaceEs: 'Vestíbulo y Sanitarios',
    specNoteEn: '24" × 24" Rectified Porcelain · Epoxy Grout',
    specNoteEs: 'Porcelanato Rectificado 24" × 24" · Boquilla Epóxica',
    baseNoteEn: '6" Sanitary Porcelain Tile Base',
    baseNoteEs: 'Zócalo Sanitario de Porcelanato 6"',
    areaSf: 4620,
    baseLf: 640,
    swatchSrc: '/assets/finishes/finish_porcelain.jpg',
    // Exact Sheet A-101 polygon including the South glass vestibule bump-out
    cadPolygon: [
      [258, 312],
      [512, 312],
      [512, 428],
      [436, 428],
      [436, 444],
      [334, 444],
      [334, 428],
      [258, 428],
    ],
    baseHeight: 0.155,
    isFlashCove: false,
    spawnCad: { x: 384, y: 374 },
    // Look North-West across porcelain tiles toward LVT-1 corridor archway
    initialYaw: 0.36,
    initialPitch: -0.22,
    portals: [
      {
        id: 'pt-to-lvt',
        targetCode: 'LVT-1',
        cadX: 342,
        cadY: 312,
        labelEn: 'Hallway & Break Area',
        labelEs: 'Pasillo y Comedor',
      },
    ],
  },
  'SV-1': {
    code: 'SV-1',
    hexColor: '#E87045',
    csiCode: '09 65 16',
    roomTag: '204',
    nameEn: 'Sheet Vinyl',
    nameEs: 'Vinílico en Rollo',
    spaceEn: 'Lab & Prep Room',
    spaceEs: 'Laboratorio y Preparación',
    specNoteEn: 'Homogeneous Sheet Vinyl · Heat-Welded Seams',
    specNoteEs: 'Vinílico Homogéneo · Costuras Termoselladas',
    baseNoteEn: '6" Integral Flash Cove + Cap Strip',
    baseNoteEs: 'Curva Sanitaria Integral 6" con Remate',
    areaSf: 3180,
    baseLf: 520,
    swatchSrc: '/assets/finishes/finish_sheet_vinyl.jpg',
    cadPolygon: [
      [418, 96],
      [566, 96],
      [566, 252],
      [418, 252],
    ],
    baseHeight: 0.16,
    isFlashCove: true,
    spawnCad: { x: 492, y: 170 },
    // Look South-South-West across open sheet vinyl floor & flash cove toward the real double corridor doorway
    initialYaw: 2.86,
    initialPitch: -0.22,
    portals: [
      {
        id: 'sv-to-lvt',
        targetCode: 'LVT-1',
        cadX: 476,
        cadY: 252,
        labelEn: 'Hallway & Break Area',
        labelEs: 'Pasillo y Comedor',
      },
    ],
  },
  'RF-1': {
    code: 'RF-1',
    hexColor: '#9F7ED6',
    csiCode: '09 65 13',
    roomTag: '205',
    nameEn: 'Rubber Flooring',
    nameEs: 'Piso de Caucho',
    spaceEn: 'Stairs & Fitness',
    spaceEs: 'Escaleras y Gimnasio',
    specNoteEn: '8mm Vulcanized Studded Rubber Tile',
    specNoteEs: 'Caucho Vulcanizado Antiderrapante 8mm',
    baseNoteEn: '4" Heavy-Duty Rubber Wall Base',
    baseNoteEs: 'Zócalo de Caucho Alto Tráfico 4"',
    areaSf: 2110,
    baseLf: 310,
    swatchSrc: '/assets/finishes/finish_rubber.jpg',
    cadPolygon: [
      [566, 96],
      [686, 96],
      [686, 252],
      [566, 252],
    ],
    baseHeight: 0.105,
    isFlashCove: false,
    spawnCad: { x: 626, y: 174 },
    // Look South-West across studded rubber floor toward the real doorway to EP-1
    initialYaw: 2.84,
    initialPitch: -0.24,
    portals: [
      {
        id: 'rf-to-ep',
        targetCode: 'EP-1',
        cadX: 610,
        cadY: 252,
        labelEn: 'Utility & Storage',
        labelEs: 'Cuarto Técnico y Bodega',
      },
    ],
  },
  'EP-1': {
    code: 'EP-1',
    hexColor: '#53BE70',
    csiCode: '09 67 23',
    roomTag: '210',
    nameEn: 'Epoxy Coating',
    nameEs: 'Recubrimiento Epóxico',
    spaceEn: 'Utility & Storage',
    spaceEs: 'Cuarto Técnico y Bodega',
    specNoteEn: 'High-Build Quartz Broadcast Resinous Epoxy',
    specNoteEs: 'Epóxico Resinoso de Alto Espesor con Cuarzo',
    baseNoteEn: '4" Integral Epoxy Cant Cove Base',
    baseNoteEs: 'Zócalo Sanitario Epóxico Integral 4"',
    areaSf: 1400,
    baseLf: 170,
    swatchSrc: '/assets/finishes/finish_epoxy.jpg',
    cadPolygon: [
      [512, 252],
      [686, 252],
      [686, 428],
      [512, 428],
    ],
    baseHeight: 0.115,
    isFlashCove: true,
    spawnCad: { x: 604, y: 344 },
    // Look North-West across high-gloss quartz epoxy floor toward both real doorways (RF-1 & LVT-1)
    initialYaw: 0.56,
    initialPitch: -0.22,
    portals: [
      {
        id: 'ep-to-rf',
        targetCode: 'RF-1',
        cadX: 610,
        cadY: 252,
        labelEn: 'Stairs & Fitness',
        labelEs: 'Escaleras y Gimnasio',
      },
      {
        id: 'ep-to-lvt',
        targetCode: 'LVT-1',
        cadX: 512,
        cadY: 284,
        labelEn: 'Hallway & Break Area',
        labelEs: 'Pasillo y Comedor',
      },
    ],
  },
};

export function isValidVrZoneCode(value: string | null | undefined): value is VrZoneCode {
  if (!value) return false;
  return (VR_ZONE_ORDER as string[]).includes(value);
}
