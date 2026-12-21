"use client";

import React, { useState } from "react";
import { MONUMENT_POSITIONS } from "@/components/world/sceneConfig";

interface JourneyColonnadeProps {
  activeMilestoneId: string | null;
  onSelectMilestone: (id: string) => void;
}

/**
 * 02 — THE JOURNEY (Architectural Chronology)
 * Four museum gallery alcoves flanking the main colonnade, each with a grounded
 * plinth, illuminated architectural backdrop niche, and bespoke relief structure
 * communicating the actual nature of each engineering experience.
 */
export function JourneyColonnade({
  activeMilestoneId,
  onSelectMilestone,
}: JourneyColonnadeProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group>
      {MONUMENT_POSITIONS.map((item, idx) => {
        const isActive = activeMilestoneId === item.id;
        const isHovered = hoveredId === item.id;
        const highlight = isActive || isHovered;
        const side = item.pos[0] < 0 ? -1 : 1;

        return (
          <group
            key={item.id}
            position={item.pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectMilestone(item.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(item.id);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = "auto";
            }}
          >
            {/* Architectural alcove wall niche framing the exhibit */}
            <mesh position={[side * 2.1, 2.8, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.35, 5.6, 5.2]} />
              <meshStandardMaterial
                color={highlight ? "#2d4363" : "#1c2b42"}
                roughness={0.68}
                metalness={0.14}
              />
            </mesh>
            {/* Soft linear cove light at top of alcove */}
            <mesh position={[side * 1.85, 5.45, 0]}>
              <boxGeometry args={[0.1, 0.08, 4.4]} />
              <meshBasicMaterial color={highlight ? "#cde5ff" : "#7eb4f0"} />
            </mesh>

            {/* Honed stone gallery pedestal */}
            <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.9, 0.96, 2.5]} />
              <meshStandardMaterial
                color={highlight ? "#e8eff7" : "#cdd7e4"}
                roughness={0.38}
                metalness={0.16}
              />
            </mesh>
            {/* Brushed silver plinth reveal */}
            <mesh position={[0, 0.97, 0]}>
              <boxGeometry args={[2.96, 0.04, 2.56]} />
              <meshStandardMaterial
                color={highlight ? "#a7ceff" : "#8fa4bf"}
                emissive={highlight ? "#3b82e0" : "#000000"}
                emissiveIntensity={highlight ? 0.65 : 0}
                metalness={0.82}
                roughness={0.22}
              />
            </mesh>

            {/* Illuminated connector inlay leading from central axis to pedestal */}
            <mesh
              position={[-side * 3.0, 0.012, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <planeGeometry args={[3.4, 0.04]} />
              <meshBasicMaterial
                color={highlight ? "#9ecaff" : "#4d78ad"}
                transparent
                opacity={highlight ? 0.9 : 0.42}
              />
            </mesh>

            {/* Bespoke architectural installation per role */}
            {idx === 0 && (
              /* 2022 STEG — Structured grid & vertical energy busbars */
              <group position={[0, 1.0, 0]}>
                {[-0.85, -0.28, 0.28, 0.85].map((zOff, i) => (
                  <mesh key={i} position={[0, 1.0 + i * 0.26, zOff]} castShadow>
                    <boxGeometry args={[0.42, 2.0 + i * 0.52, 0.28]} />
                    <meshStandardMaterial
                      color={i === 3 ? "#8fc2ff" : "#e5ecf4"}
                      roughness={0.4}
                      metalness={i === 3 ? 0.55 : 0.14}
                    />
                  </mesh>
                ))}
                <mesh position={[0.38, 1.4, 0]}>
                  <boxGeometry args={[0.06, 0.06, 2.1]} />
                  <meshStandardMaterial color="#8fbdf5" metalness={0.85} roughness={0.2} />
                </mesh>
              </group>
            )}

            {idx === 1 && (
              /* 2024 Karriery — Full-stack architectural layers (UI / API / DB) */
              <group position={[0, 1.0, 0]}>
                {[
                  { y: 0.45, col: "#324c70", label: "DB" },
                  { y: 1.35, col: "#7db2f0", label: "API" },
                  { y: 2.25, col: "#eef3f8", label: "UI" },
                ].map((tier, i) => (
                  <mesh key={i} position={[0, tier.y, 0]} castShadow>
                    <boxGeometry args={[1.85, 0.16, 1.65]} />
                    <meshStandardMaterial
                      color={tier.col}
                      roughness={0.28}
                      metalness={i === 1 ? 0.65 : 0.25}
                    />
                  </mesh>
                ))}
                {/* Clean structural vertical tie columns */}
                {[
                  [-0.75, -0.65],
                  [0.75, -0.65],
                  [-0.75, 0.65],
                  [0.75, 0.65],
                ].map(([x, z], cIdx) => (
                  <mesh key={cIdx} position={[x, 1.35, z]}>
                    <cylinderGeometry args={[0.035, 0.035, 2.3, 12]} />
                    <meshStandardMaterial color="#b4c4d8" metalness={0.88} roughness={0.2} />
                  </mesh>
                ))}
              </group>
            )}

            {idx === 2 && (
              /* 2025 Tunisair Handling — Flight trajectory arches over schedule datum */
              <group position={[0, 1.0, 0]}>
                {/* Ground datum grid */}
                <mesh position={[0, 0.1, 0]}>
                  <boxGeometry args={[2.1, 0.08, 1.85]} />
                  <meshStandardMaterial color="#2a3f5e" roughness={0.4} metalness={0.4} />
                </mesh>
                {/* Sweeping curved architectural flight arcs */}
                {[-0.42, 0.0, 0.42].map((zOff, i) => (
                  <mesh
                    key={i}
                    position={[0, 0.2, zOff]}
                    rotation={[0, 0, 0]}
                    castShadow
                  >
                    <torusGeometry args={[0.78 + i * 0.22, 0.055, 12, 48, Math.PI]} />
                    <meshStandardMaterial
                      color={i === 2 ? "#8cc1ff" : "#e8eff7"}
                      emissive={i === 2 ? "#2b6fd8" : "#000000"}
                      emissiveIntensity={i === 2 ? 0.35 : 0}
                      roughness={0.28}
                      metalness={0.55}
                    />
                  </mesh>
                ))}
                {/* Clean threshold marker bar */}
                <mesh position={[0, 1.45, 0]}>
                  <boxGeometry args={[0.04, 0.04, 1.65]} />
                  <meshBasicMaterial color="#b8b0f0" />
                </mesh>
              </group>
            )}

            {idx === 3 && (
              /* 2026 LittleBig Connection — Monumental twin-track Data & AI monument */
              <group position={[0, 1.0, 0]}>
                {/* Left track: AI structured extraction arch */}
                <mesh position={[-0.42, 1.65, -0.42]} castShadow>
                  <boxGeometry args={[0.45, 3.3, 0.45]} />
                  <meshStandardMaterial color="#f0f4fa" roughness={0.34} metalness={0.18} />
                </mesh>
                <mesh position={[-0.42, 1.65, 0.42]} castShadow>
                  <boxGeometry args={[0.45, 3.3, 0.45]} />
                  <meshStandardMaterial color="#f0f4fa" roughness={0.34} metalness={0.18} />
                </mesh>
                <mesh position={[-0.42, 3.15, 0]} castShadow>
                  <boxGeometry args={[0.52, 0.32, 1.45]} />
                  <meshStandardMaterial color="#9bc7fa" metalness={0.72} roughness={0.2} />
                </mesh>

                {/* Right track: Stepped Medallion Lakehouse tower */}
                {[
                  { y: 0.42, w: 0.95, col: "#254470" },
                  { y: 1.08, w: 0.82, col: "#5a97e3" },
                  { y: 1.74, w: 0.68, col: "#dbe8f8" },
                ].map((slab, sIdx) => (
                  <mesh key={sIdx} position={[0.48, slab.y, 0]} castShadow>
                    <boxGeometry args={[slab.w, 0.38, 1.15]} />
                    <meshStandardMaterial
                      color={slab.col}
                      roughness={0.28}
                      metalness={0.48}
                    />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
