import * as THREE from "three";

export type WorldSceneId =
  | "enter"
  | "discover"
  | "journey"
  | "explore"
  | "build"
  | "connect";

export interface WorldSceneSpec {
  id: WorldSceneId;
  index: string;
  label: string;
  range: [number, number]; // normalized scroll [start, end]
  anchorProgress: number; // jump-to target scroll progress
  tone: "light" | "dark"; // controls adaptive editorial ink contrast
}

export const WORLD_SCENES: WorldSceneSpec[] = [
  { id: "enter", index: "01", label: "Enter", range: [0.0, 0.14], anchorProgress: 0.0, tone: "light" },
  { id: "discover", index: "02", label: "Discover", range: [0.14, 0.29], anchorProgress: 0.22, tone: "dark" },
  { id: "journey", index: "03", label: "Journey", range: [0.29, 0.49], anchorProgress: 0.39, tone: "dark" },
  { id: "explore", index: "04", label: "Explore", range: [0.49, 0.65], anchorProgress: 0.57, tone: "dark" },
  { id: "build", index: "05", label: "Build", range: [0.65, 0.87], anchorProgress: 0.76, tone: "dark" },
  { id: "connect", index: "06", label: "Connect", range: [0.87, 1.0], anchorProgress: 0.985, tone: "light" },
];

export const MONUMENT_POSITIONS: { id: string; pos: [number, number, number]; focusCam: [number, number, number]; progress: number }[] = [
  { id: "steg", pos: [-3.4, 0, -25], focusCam: [0.6, 1.8, -19.5], progress: 0.32 },
  { id: "karriery", pos: [3.4, 0, -31.5], focusCam: [-0.8, 2.0, -26], progress: 0.37 },
  { id: "tunisair-handling", pos: [-3.3, 0, -38], focusCam: [0.9, 2.1, -32.2], progress: 0.42 },
  { id: "littlebig-connection", pos: [3.2, 0, -44.5], focusCam: [-1.0, 2.3, -38.5], progress: 0.47 },
];

export const CONSTELLATION_POSITIONS: Record<string, [number, number, number]> = {
  "ai-llms": [-3.0, 3.2, -58.5],
  "data-engineering": [3.0, 3.3, -59.5],
  "machine-learning": [-2.6, 1.2, -62.5],
  "cloud-mlops": [2.7, 1.3, -62.0],
};

export const PAVILION_POSITIONS: {
  id: string;
  pos: [number, number, number];
  cam: [number, number, number];
  progress: number;
}[] = [
  { id: "ai-sourcing-hub", pos: [-3.2, 0, -76], cam: [1.4, 2.1, -69.5], progress: 0.68 },
  { id: "unified-lakehouse", pos: [3.2, 0, -84.5], cam: [-1.4, 2.3, -78], progress: 0.725 },
  { id: "ai-recruitment", pos: [-3.2, 0, -93], cam: [1.4, 2.2, -86.5], progress: 0.77 },
  { id: "tacticsense", pos: [3.1, 0, -101.5], cam: [-1.4, 2.1, -95], progress: 0.81 },
  { id: "flight-delay", pos: [-2.8, 0, -110], cam: [1.6, 2.2, -103.5], progress: 0.85 },
];

// Master camera spline winding continuously through all 6 scenes
export const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 2.0, 17.5),     // 01 Enter: outside glass threshold
    new THREE.Vector3(0, 1.85, 8.8),     // Crossing Portal 01
    new THREE.Vector3(-2.8, 2.25, -4.5), // 02 Discover: curving past Latent Atrium
    new THREE.Vector3(-1.4, 2.0, -13.5), // Approaching Colonnade
    new THREE.Vector3(0.7, 1.85, -20.5), // 03 Journey: STEG
    new THREE.Vector3(-0.7, 1.95, -26.8),// Karriery
    new THREE.Vector3(0.8, 2.05, -33.2), // Tunisair Handling
    new THREE.Vector3(-0.9, 2.25, -39.5),// LittleBig Connection
    new THREE.Vector3(0.0, 3.3, -49.5),  // 04 Explore: rising toward Constellation
    new THREE.Vector3(0.2, 2.8, -53.0),  // Centered facing Constellation
    new THREE.Vector3(1.2, 2.2, -68.5),  // 05 Build: Pavilion 01 Copilot
    new THREE.Vector3(-1.3, 2.3, -77.5), // Pavilion 02 Lakehouse
    new THREE.Vector3(1.3, 2.2, -86.0),  // Pavilion 03 Recruitment
    new THREE.Vector3(-1.3, 2.15, -94.5),// Pavilion 04 TacTicSense
    new THREE.Vector3(1.4, 2.2, -103.5), // Pavilion 05 Flight Delay
    new THREE.Vector3(0, 2.0, -118.0),   // 06 Connect: approaching Horizon Sanctuary
    new THREE.Vector3(0, 1.85, -124.5),  // Final stillness
  ],
  false,
  "catmullrom",
  0.5
);

// Master lookAt spline keeping sculptures composed cleanly in the viewport
export const LOOK_AT_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 1.5, 0),        // Glass core
    new THREE.Vector3(0, 1.55, -2.5),    // Through portal
    new THREE.Vector3(0.2, 1.8, -14.5),  // Astrolabe
    new THREE.Vector3(-1.5, 1.65, -22),  // Colonnade entry
    new THREE.Vector3(-2.6, 1.65, -25.2),// STEG
    new THREE.Vector3(2.6, 1.75, -31.8), // Karriery
    new THREE.Vector3(-2.6, 1.85, -38.2),// Tunisair
    new THREE.Vector3(2.4, 2.0, -44.8),  // LittleBig
    new THREE.Vector3(0, 2.35, -60.5),   // Constellation rise
    new THREE.Vector3(0, 2.25, -60.8),   // Constellation center
    new THREE.Vector3(-2.4, 1.65, -76.2),// Copilot
    new THREE.Vector3(2.4, 1.75, -84.6), // Lakehouse
    new THREE.Vector3(-2.4, 1.75, -93.2),// Recruitment
    new THREE.Vector3(2.3, 1.65, -101.6),// TacTicSense
    new THREE.Vector3(-2.0, 1.7, -110.2),// Flight Delay
    new THREE.Vector3(0, 1.75, -134.0),  // Horizon Portal
    new THREE.Vector3(0, 1.7, -136.5),   // Final sanctuary calm
  ],
  false,
  "catmullrom",
  0.5
);

export interface AtmosphereKeyframe {
  t: number;
  bg: THREE.Color;
  fog: THREE.Color;
  fogDensity: number;
  ambientIntensity: number;
  keyIntensity: number;
  floorColor: THREE.Color;
  floorMetalness: number;
}

export const ATMOSPHERE_KEYFRAMES: AtmosphereKeyframe[] = [
  {
    t: 0.0,
    bg: new THREE.Color("#e8eef6"),
    fog: new THREE.Color("#e3ebf5"),
    fogDensity: 0.022,
    ambientIntensity: 0.85,
    keyIntensity: 2.2,
    floorColor: new THREE.Color("#dce5f2"),
    floorMetalness: 0.25,
  },
  {
    t: 0.16,
    bg: new THREE.Color("#b7cae4"),
    fog: new THREE.Color("#afc4e0"),
    fogDensity: 0.026,
    ambientIntensity: 0.72,
    keyIntensity: 1.9,
    floorColor: new THREE.Color("#93aecf"),
    floorMetalness: 0.35,
  },
  {
    t: 0.24,
    bg: new THREE.Color("#102344"),
    fog: new THREE.Color("#0f2140"),
    fogDensity: 0.03,
    ambientIntensity: 0.52,
    keyIntensity: 1.65,
    floorColor: new THREE.Color("#0c1c38"),
    floorMetalness: 0.62,
  },
  {
    t: 0.55,
    bg: new THREE.Color("#09162e"),
    fog: new THREE.Color("#09162e"),
    fogDensity: 0.028,
    ambientIntensity: 0.48,
    keyIntensity: 1.55,
    floorColor: new THREE.Color("#071226"),
    floorMetalness: 0.72,
  },
  {
    t: 0.8,
    bg: new THREE.Color("#112649"),
    fog: new THREE.Color("#102344"),
    fogDensity: 0.027,
    ambientIntensity: 0.58,
    keyIntensity: 1.75,
    floorColor: new THREE.Color("#0d1e3b"),
    floorMetalness: 0.58,
  },
  {
    t: 0.91,
    bg: new THREE.Color("#c8d7ea"),
    fog: new THREE.Color("#c4d4e8"),
    fogDensity: 0.023,
    ambientIntensity: 0.78,
    keyIntensity: 2.0,
    floorColor: new THREE.Color("#b7cae2"),
    floorMetalness: 0.32,
  },
  {
    t: 1.0,
    bg: new THREE.Color("#e5edf7"),
    fog: new THREE.Color("#e2eaf5"),
    fogDensity: 0.019,
    ambientIntensity: 0.88,
    keyIntensity: 2.25,
    floorColor: new THREE.Color("#dae4f2"),
    floorMetalness: 0.22,
  },
];

export function sampleAtmosphere(progress: number, out: {
  bg: THREE.Color;
  fog: THREE.Color;
  fogDensity: number;
  ambientIntensity: number;
  keyIntensity: number;
  floorColor: THREE.Color;
  floorMetalness: number;
}) {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  let i = 0;
  while (i < ATMOSPHERE_KEYFRAMES.length - 2 && t > ATMOSPHERE_KEYFRAMES[i + 1].t) {
    i++;
  }
  const a = ATMOSPHERE_KEYFRAMES[i];
  const b = ATMOSPHERE_KEYFRAMES[i + 1];
  const localT = THREE.MathUtils.smoothstep(t, a.t, b.t);

  out.bg.copy(a.bg).lerp(b.bg, localT);
  out.fog.copy(a.fog).lerp(b.fog, localT);
  out.fogDensity = THREE.MathUtils.lerp(a.fogDensity, b.fogDensity, localT);
  out.ambientIntensity = THREE.MathUtils.lerp(a.ambientIntensity, b.ambientIntensity, localT);
  out.keyIntensity = THREE.MathUtils.lerp(a.keyIntensity, b.keyIntensity, localT);
  out.floorColor.copy(a.floorColor).lerp(b.floorColor, localT);
  out.floorMetalness = THREE.MathUtils.lerp(a.floorMetalness, b.floorMetalness, localT);
}

export function getSceneAtProgress(progress: number): WorldSceneSpec {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  for (const s of WORLD_SCENES) {
    if (t >= s.range[0] && t < s.range[1]) return s;
  }
  return WORLD_SCENES[WORLD_SCENES.length - 1];
}
