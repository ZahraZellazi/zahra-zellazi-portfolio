"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MONUMENT_POSITIONS } from "@/components/world/sceneConfig";

interface JourneyColonnadeProps {
  activeMilestoneId: string | null;
  onSelectMilestone: (id: string) => void;
}

export function JourneyColonnade({
  activeMilestoneId,
  onSelectMilestone,
}: JourneyColonnadeProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const floatRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    floatRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      grp.position.y = Math.sin(t * 0.7 + idx * 1.4) * 0.08;
    });
  });

  return (
    <group>
      {/* Delicate overhead colonnade ribs establishing continuous depth */}
      {[-22, -28.5, -35, -41.5, -47.5].map((z, idx) => (
        <mesh key={idx} position={[0, 4.9, z]} rotation={[0, 0, 0]}>
          <torusGeometry args={[6.4, 0.045, 12, 64, Math.PI]} />
          <meshStandardMaterial
            color="#c6d7ee"
            roughness={0.28}
            metalness={0.62}
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}

      {MONUMENT_POSITIONS.map((item, idx) => {
        const isActive = activeMilestoneId === item.id;
        const isHovered = hoveredId === item.id;
        const highlight = isActive || isHovered;
        const faceSign = item.pos[0] < 0 ? 1 : -1;

        return (
          <group
            key={item.id}
            position={item.pos}
            rotation={[0, faceSign * 0.34, 0]}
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
            {/* Grounded architectural plinth */}
            <mesh position={[0, -0.95, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.5, 0.56, 1.8]} />
              <meshStandardMaterial
                color={highlight ? "#e8f1ff" : "#dce6f5"}
                roughness={0.3}
                metalness={0.25}
              />
            </mesh>
            {/* Glowing perimeter strip */}
            <mesh position={[0, -0.66, 0]}>
              <boxGeometry args={[2.54, 0.04, 1.84]} />
              <meshBasicMaterial
                color={highlight ? "#a8d2ff" : "#5a9cf5"}
                transparent
                opacity={highlight ? 0.95 : 0.45}
              />
            </mesh>

            {/* Bespoke monument sculpture per career milestone */}
            <group
              ref={(el) => {
                floatRefs.current[idx] = el;
              }}
            >
              {idx === 0 && (
                /* 2022 STEG — Grounded white monolith + translucent prism */
                <group position={[0, 1.0, 0]}>
                  <mesh castShadow>
                    <boxGeometry args={[1.15, 2.5, 0.68]} />
                    <meshStandardMaterial color="#eef3fa" roughness={0.32} metalness={0.14} />
                  </mesh>
                  <mesh position={[0.42, 0.35, 0.42]} rotation={[0.1, 0.4, 0.1]}>
                    <octahedronGeometry args={[0.52, 0]} />
                    <meshPhysicalMaterial
                      color="#90c2ff"
                      roughness={0.1}
                      transparent
                      opacity={highlight ? 0.8 : 0.55}
                      clearcoat={1}
                    />
                  </mesh>
                </group>
              )}

              {idx === 1 && (
                /* 2024 Karriery — Interlocking dual glass frames (full stack frontend/backend) */
                <group position={[0, 1.25, 0]}>
                  <mesh position={[-0.35, 0, -0.18]} castShadow>
                    <boxGeometry args={[1.55, 2.6, 0.14]} />
                    <meshPhysicalMaterial
                      color="#dceaff"
                      roughness={0.1}
                      transparent
                      opacity={highlight ? 0.58 : 0.38}
                      clearcoat={1}
                      depthWrite={false}
                    />
                  </mesh>
                  <mesh position={[0.35, 0.25, 0.22]} castShadow>
                    <boxGeometry args={[1.45, 2.35, 0.16]} />
                    <meshStandardMaterial
                      color="#f0f5fc"
                      roughness={0.28}
                      metalness={0.35}
                    />
                  </mesh>
                  <mesh position={[0, 0.1, 0]}>
                    <cylinderGeometry args={[0.04, 0.04, 3.1, 16]} />
                    <meshBasicMaterial color="#7db8ff" />
                  </mesh>
                </group>
              )}

              {idx === 2 && (
                /* 2025 Tunisair Handling — Sweeping aerodynamic arc & vector sphere */
                <group position={[0, 1.2, 0]}>
                  <mesh rotation={[0, 0, -0.25]} castShadow>
                    <torusGeometry args={[1.38, 0.14, 20, 64, Math.PI * 1.1]} />
                    <meshStandardMaterial
                      color="#f2f6fd"
                      roughness={0.24}
                      metalness={0.42}
                    />
                  </mesh>
                  <mesh position={[0.2, 0.65, 0.15]}>
                    <sphereGeometry args={[0.36, 24, 24]} />
                    <meshStandardMaterial
                      color="#7ab8ff"
                      emissive="#2563c9"
                      emissiveIntensity={highlight ? 0.7 : 0.32}
                      roughness={0.18}
                      metalness={0.6}
                    />
                  </mesh>
                  <mesh rotation={[Math.PI / 2, 0.3, 0]}>
                    <torusGeometry args={[1.55, 0.025, 12, 64]} />
                    <meshBasicMaterial color="#b8b0f0" transparent opacity={0.65} />
                  </mesh>
                </group>
              )}

              {idx === 3 && (
                /* 2026 LittleBig Connection — Monumental twin-column AI + Lakehouse arch */
                <group position={[0, 1.65, 0]}>
                  <mesh position={[-0.78, 0, 0]} castShadow>
                    <boxGeometry args={[0.42, 3.7, 0.58]} />
                    <meshStandardMaterial color="#f2f6fd" roughness={0.24} metalness={0.22} />
                  </mesh>
                  <mesh position={[0.78, 0, 0]} castShadow>
                    <boxGeometry args={[0.42, 3.7, 0.58]} />
                    <meshStandardMaterial color="#f2f6fd" roughness={0.24} metalness={0.22} />
                  </mesh>
                  {/* Floating glass lintel */}
                  <mesh position={[0, 1.75, 0]} castShadow>
                    <boxGeometry args={[2.25, 0.34, 0.78]} />
                    <meshStandardMaterial color="#cdddf5" roughness={0.18} metalness={0.78} />
                  </mesh>
                  {/* Dual floating cores: AI sapphire + Data layered slabs */}
                  <mesh position={[0, 0.55, 0.05]}>
                    <icosahedronGeometry args={[0.46, 0]} />
                    <meshPhysicalMaterial
                      color="#89c1ff"
                      emissive="#2a6fd8"
                      emissiveIntensity={highlight ? 0.8 : 0.45}
                      roughness={0.08}
                      clearcoat={1}
                    />
                  </mesh>
                  {[-0.45, -0.7, -0.95].map((y, sIdx) => (
                    <mesh key={sIdx} position={[0, y, 0.05]}>
                      <boxGeometry args={[0.92 - sIdx * 0.12, 0.09, 0.72]} />
                      <meshStandardMaterial
                        color={sIdx === 0 ? "#c7e0ff" : sIdx === 1 ? "#7ab4ff" : "#b8b0f0"}
                        roughness={0.2}
                        metalness={0.62}
                      />
                    </mesh>
                  ))}
                </group>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}
