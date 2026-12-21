import * as THREE from "three";

export type WorldSceneId =
  | "enter"
  | "engineer"
  | "journey"
  | "lab"
  | "work"
  | "beyond";

export interface WorldSceneSpec {
  id: WorldSceneId;
  index: string;
  label: string;
  range: [number, number]; // normalized scroll [start, end]
  anchorProgress: number; // jump-to target scroll progress
  tone: "light" | "dark"; // adaptive ink contrast
}

export const WORLD_SCENES: WorldSceneSpec[] = [
  { id: "enter", index: "00", label: "Home", range: [0.0, 0.14], anchorProgress: 0.0, tone: "dark" },
  { id: "engineer", index: "01", label: "About", range: [0.14, 0.29], anchorProgress: 0.215, tone: "dark" },
  { id: "journey", index: "02", label: "Experience", range: [0.29, 0.48], anchorProgress: 0.365, tone: "dark" },
  { id: "lab", index: "03", label: "Skills", range: [0.48, 0.65], anchorProgress: 0.565, tone: "dark" },
  { id: "work", index: "04", label: "Projects", range: [0.65, 0.87], anchorProgress: 0.72, tone: "dark" },
  { id: "beyond", index: "05", label: "Contact", range: [0.87, 1.0], anchorProgress: 0.985, tone: "dark" },
];

// Spatial coordinates along the continuous architectural spine (z: 20 -> -152)
export const MONUMENT_POSITIONS: {
  id: string;
  pos: [number, number, number];
  progress: number;
}[] = [
  { id: "steg", pos: [-4.6, 0, -34], progress: 0.315 },
  { id: "karriery", pos: [4.6, 0, -43], progress: 0.365 },
  { id: "tunisair-handling", pos: [-4.6, 0, -52], progress: 0.415 },
  { id: "littlebig-connection", pos: [4.6, 0, -61], progress: 0.46 },
];

// 4 Engineering Lab research tables arranged in a symmetrical museum hall
export const LAB_TABLE_POSITIONS: Record<string, [number, number, number]> = {
  "ai-llms": [-4.4, 0, -76],
  "data-engineering": [4.4, 0, -76],
  "machine-learning": [-4.4, 0, -84],
  "cloud-mlops": [4.4, 0, -84],
};

// 5 Exhibition Gallery alcoves inside the Selected Work hall
export const PAVILION_POSITIONS: {
  id: string;
  pos: [number, number, number];
  progress: number;
}[] = [
  { id: "ai-sourcing-hub", pos: [-4.5, 0, -98], progress: 0.68 },
  { id: "unified-lakehouse", pos: [4.5, 0, -106.5], progress: 0.725 },
  { id: "ai-recruitment", pos: [-4.5, 0, -115], progress: 0.77 },
  { id: "tacticsense", pos: [4.5, 0, -123.5], progress: 0.81 },
  { id: "flight-delay", pos: [-4.2, 0, -132], progress: 0.85 },
];

// Continuous camera spline gliding smoothly through the museum spine
export const CAMERA_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 2.3, 18.5),     // 00 Entrance foyer looking into skylight portal
    new THREE.Vector3(0, 2.15, 7.5),     // Crossing threshold into Central Atrium
    new THREE.Vector3(-2.6, 2.35, -7.0), // 01 Engineer Central Atrium (architecture left, editorial right)
    new THREE.Vector3(-0.6, 2.25, -18.5),// Entering Chronology Colonnade
    new THREE.Vector3(1.8, 2.2, -28.0),  // 02 Journey: STEG alcove (left)
    new THREE.Vector3(-1.8, 2.25, -37.0),// Karriery alcove (right)
    new THREE.Vector3(1.8, 2.25, -46.0), // Tunisair Handling alcove (left)
    new THREE.Vector3(-1.8, 2.35, -54.5),// LittleBig Connection alcove (right)
    new THREE.Vector3(0.0, 3.6, -66.5),  // 03 Lab: rising vista framing the 4 research tables
    new THREE.Vector3(0.0, 3.2, -70.5),  // Inside Engineering Lab hall
    new THREE.Vector3(1.9, 2.3, -91.5),  // 04 Work Gallery: Exhibit 01 (left)
    new THREE.Vector3(-1.9, 2.35, -100.0),// Exhibit 02 (right)
    new THREE.Vector3(1.9, 2.3, -108.5), // Exhibit 03 (left)
    new THREE.Vector3(-1.9, 2.3, -117.0),// Exhibit 04 (right)
    new THREE.Vector3(2.0, 2.35, -125.5),// Exhibit 05 (left)
    new THREE.Vector3(0, 2.35, -138.5),  // Approaching Final Sanctuary
    new THREE.Vector3(0, 2.25, -143.5),  // 05 Beyond the Interface Sanctuary
  ],
  false,
  "catmullrom",
  0.45
);

// Companion lookAt spline keeping architectural exhibits balanced opposite readable overlays
export const LOOK_AT_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 2.4, -2.0),     // Entrance arch & oculus
    new THREE.Vector3(0, 2.15, -10.0),   // Threshold transition
    new THREE.Vector3(0.4, 2.2, -16.5),  // Central Atrium monolith & light louvers
    new THREE.Vector3(-0.8, 2.0, -28.0), // Colonnade vista
    new THREE.Vector3(-4.2, 1.9, -34.0), // STEG
    new THREE.Vector3(4.2, 1.95, -43.0), // Karriery
    new THREE.Vector3(-4.2, 2.0, -52.0), // Tunisair
    new THREE.Vector3(4.2, 2.1, -61.0),  // LittleBig
    new THREE.Vector3(0, 1.5, -80.0),    // Lab vista
    new THREE.Vector3(0, 1.4, -81.0),    // Lab center
    new THREE.Vector3(-4.0, 1.7, -98.0), // Exhibit 01
    new THREE.Vector3(4.0, 1.75, -106.5),// Exhibit 02
    new THREE.Vector3(-4.0, 1.75, -115.0),// Exhibit 03
    new THREE.Vector3(4.0, 1.7, -123.5), // Exhibit 04
    new THREE.Vector3(-3.8, 1.75, -132.0),// Exhibit 05
    new THREE.Vector3(0, 2.2, -155.0),   // Sanctuary infinity portal
    new THREE.Vector3(0, 2.2, -158.0),   // Final calm frame
  ],
  false,
  "catmullrom",
  0.45
);

export interface AtmosphereKeyframe {
  t: number;
  bg: THREE.Color;
  fog: THREE.Color;
  fogDensity: number;
  ambientIntensity: number;
  keyIntensity: number;
  wallColor: THREE.Color;
  floorColor: THREE.Color;
  floorRoughness: number;
  floorMetalness: number;
}

// Rich deep navy -> electric blue / cyan -> violet / lavender -> midnight silver arc
export const ATMOSPHERE_KEYFRAMES: AtmosphereKeyframe[] = [
  {
    t: 0.0,
    bg: new THREE.Color("#060c1f"),
    fog: new THREE.Color("#060c1f"),
    fogDensity: 0.017,
    ambientIntensity: 0.55,
    keyIntensity: 1.9,
    wallColor: new THREE.Color("#0d1a38"),
    floorColor: new THREE.Color("#071026"),
    floorRoughness: 0.24,
    floorMetalness: 0.56,
  },
  {
    t: 0.22,
    bg: new THREE.Color("#08142e"),
    fog: new THREE.Color("#08142e"),
    fogDensity: 0.018,
    ambientIntensity: 0.58,
    keyIntensity: 1.85,
    wallColor: new THREE.Color("#102044"),
    floorColor: new THREE.Color("#091630"),
    floorRoughness: 0.24,
    floorMetalness: 0.58,
  },
  {
    t: 0.4,
    bg: new THREE.Color("#0b1636"),
    fog: new THREE.Color("#0b1636"),
    fogDensity: 0.019,
    ambientIntensity: 0.56,
    keyIntensity: 1.8,
    wallColor: new THREE.Color("#14214d"),
    floorColor: new THREE.Color("#0a1430"),
    floorRoughness: 0.22,
    floorMetalness: 0.62,
  },
  {
    t: 0.6,
    bg: new THREE.Color("#111338"),
    fog: new THREE.Color("#111338"),
    fogDensity: 0.019,
    ambientIntensity: 0.58,
    keyIntensity: 1.85,
    wallColor: new THREE.Color("#1b1d52"),
    floorColor: new THREE.Color("#0d1030"),
    floorRoughness: 0.22,
    floorMetalness: 0.62,
  },
  {
    t: 0.8,
    bg: new THREE.Color("#071836"),
    fog: new THREE.Color("#071836"),
    fogDensity: 0.018,
    ambientIntensity: 0.6,
    keyIntensity: 1.9,
    wallColor: new THREE.Color("#0e264d"),
    floorColor: new THREE.Color("#081730"),
    floorRoughness: 0.24,
    floorMetalness: 0.58,
  },
  {
    t: 1.0,
    bg: new THREE.Color("#0a142d"),
    fog: new THREE.Color("#0a142d"),
    fogDensity: 0.016,
    ambientIntensity: 0.62,
    keyIntensity: 2.0,
    wallColor: new THREE.Color("#13234a"),
    floorColor: new THREE.Color("#081229"),
    floorRoughness: 0.24,
    floorMetalness: 0.56,
  },
];

export interface SampledAtmosphere {
  bg: THREE.Color;
  fog: THREE.Color;
  fogDensity: number;
  ambientIntensity: number;
  keyIntensity: number;
  wallColor: THREE.Color;
  floorColor: THREE.Color;
  floorRoughness: number;
  floorMetalness: number;
}

export function sampleAtmosphere(progress: number, out: SampledAtmosphere) {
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
  out.wallColor.copy(a.wallColor).lerp(b.wallColor, localT);
  out.floorColor.copy(a.floorColor).lerp(b.floorColor, localT);
  out.floorRoughness = THREE.MathUtils.lerp(a.floorRoughness, b.floorRoughness, localT);
  out.floorMetalness = THREE.MathUtils.lerp(a.floorMetalness, b.floorMetalness, localT);
}

export function getSceneAtProgress(progress: number): WorldSceneSpec {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  for (const s of WORLD_SCENES) {
    if (t >= s.range[0] && t < s.range[1]) return s;
  }
  return WORLD_SCENES[WORLD_SCENES.length - 1];
}
