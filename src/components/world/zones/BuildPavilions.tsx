"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PAVILION_POSITIONS } from "@/components/world/sceneConfig";

interface BuildPavilionsProps {
  activeProjectId: string | null;
  onOpenProject: (id: string) => void;
}

export function BuildPavilions({
  activeProjectId,
  onOpenProject,
}: BuildPavilionsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const sculptureRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    sculptureRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      grp.rotation.y += dt * 0.12;
      grp.position.y = 1.65 + Math.sin(t * 0.65 + idx * 1.1) * 0.1;
    });
  });

  return (
    <group>
      {PAVILION_POSITIONS.map((item, idx) => {
        const isActive = activeProjectId === item.id;
        const isHovered = hoveredId === item.id;
        const lit = isActive || isHovered;
        const faceSign = item.pos[0] < 0 ? 1 : -1;

        return (
          <group
            key={item.id}
            position={item.pos}
            rotation={[0, faceSign * 0.25, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onOpenProject(item.id);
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
            {/* Gallery exhibition dais */}
            <mesh position={[0, -0.95, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[2.1, 2.35, 0.56, 48]} />
              <meshStandardMaterial
                color={lit ? "#e8f1ff" : "#cfdceb"}
                roughness={0.28}
                metalness={0.28}
              />
            </mesh>
            <mesh position={[0, -0.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.9, 2.08, 48]} />
              <meshBasicMaterial
                color={lit ? "#c7e0ff" : "#6ca8f5"}
                transparent
                opacity={lit ? 0.9 : 0.42}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Bespoke architectural sculpture per real engineering system */}
            <group
              ref={(el) => {
                sculptureRefs.current[idx] = el;
              }}
              position={[0, 1.65, 0]}
            >
              {idx === 0 && (
                /* 01 AI Sourcing Hub Copilot — Dual optical lenses aligning onto a deterministic beam */
                <group>
                  <mesh position={[-0.78, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <cylinderGeometry args={[0.92, 0.92, 0.14, 48]} />
                    <meshPhysicalMaterial
                      color="#d8e9ff"
                      roughness={0.08}
                      transparent
                      opacity={0.48}
                      clearcoat={1}
                    />
                  </mesh>
                  <mesh position={[0.78, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <cylinderGeometry args={[0.92, 0.92, 0.14, 48]} />
                    <meshPhysicalMaterial
                      color="#c7c0f6"
                      roughness={0.08}
                      transparent
                      opacity={0.48}
                      clearcoat={1}
                    />
                  </mesh>
                  {/* Deterministic luminous axis beam */}
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.045, 0.045, 2.8, 16]} />
                    <meshBasicMaterial color="#e8f3ff" />
                  </mesh>
                  <mesh>
                    <octahedronGeometry args={[0.42, 0]} />
                    <meshStandardMaterial
                      color="#7ab4ff"
                      emissive="#2b6fd8"
                      emissiveIntensity={lit ? 0.95 : 0.5}
                      roughness={0.14}
                      metalness={0.68}
                    />
                  </mesh>
                </group>
              )}

              {idx === 1 && (
                /* 02 Unified Data Lakehouse — Three medallion strata + relational & doc satellites */
                <group>
                  {[
                    { y: -0.58, s: 1.55, col: "#254987" },
                    { y: 0.02, s: 1.28, col: "#7ab4ff" },
                    { y: 0.62, s: 1.0, col: "#eef4ff" },
                  ].map((slab, sIdx) => (
                    <mesh key={sIdx} position={[0, slab.y, 0]} castShadow>
                      <boxGeometry args={[slab.s, 0.16, slab.s]} />
                      <meshStandardMaterial
                        color={slab.col}
                        emissive={sIdx === 1 ? "#2457aa" : "#000000"}
                        emissiveIntensity={lit ? 0.45 : 0.18}
                        roughness={0.2}
                        metalness={0.58}
                      />
                    </mesh>
                  ))}
                  {/* MySQL relational cylinder & MongoDB document polyhedron */}
                  <mesh position={[-1.32, 0.2, 0.45]}>
                    <cylinderGeometry args={[0.24, 0.24, 0.52, 24]} />
                    <meshStandardMaterial color="#c7e0ff" roughness={0.22} metalness={0.6} />
                  </mesh>
                  <mesh position={[1.32, 0.15, -0.4]} rotation={[0.4, 0.5, 0.2]}>
                    <dodecahedronGeometry args={[0.28, 0]} />
                    <meshStandardMaterial color="#b8b0f0" roughness={0.22} metalness={0.55} />
                  </mesh>
                </group>
              )}

              {idx === 2 && (
                /* 03 AI Recruitment Platform — Glass document planes → vector lattice → Llama 3 core */
                <group>
                  {[-0.85, -0.45, -0.05].map((x, sIdx) => (
                    <mesh key={sIdx} position={[x, (sIdx - 1) * 0.15, 0]} rotation={[0, 0.22, 0]}>
                      <boxGeometry args={[0.07, 1.45, 1.05]} />
                      <meshPhysicalMaterial
                        color="#dceaff"
                        roughness={0.12}
                        transparent
                        opacity={0.42}
                        clearcoat={1}
                      />
                    </mesh>
                  ))}
                  <mesh position={[0.75, 0, 0]}>
                    <boxGeometry args={[0.92, 0.92, 0.92]} />
                    <meshStandardMaterial
                      color="#89c1ff"
                      emissive="#1e4fa0"
                      emissiveIntensity={lit ? 0.72 : 0.35}
                      roughness={0.18}
                      metalness={0.65}
                    />
                  </mesh>
                  <mesh position={[0.75, 0, 0]}>
                    <boxGeometry args={[1.28, 1.28, 1.28]} />
                    <meshBasicMaterial color="#e8f3ff" wireframe transparent opacity={0.35} />
                  </mesh>
                </group>
              )}

              {idx === 3 && (
                /* 04 TacTicSense — Architectural frame aperture tracking luminous trajectory ring */
                <group>
                  <mesh>
                    <torusGeometry args={[1.18, 0.08, 16, 4]} />
                    <meshStandardMaterial color="#eef4ff" roughness={0.26} metalness={0.42} />
                  </mesh>
                  <mesh rotation={[0.55, 0.4, 0]}>
                    <torusGeometry args={[0.92, 0.032, 12, 64]} />
                    <meshBasicMaterial color="#7ab4ff" />
                  </mesh>
                  <mesh position={[0.52, 0.42, 0.2]}>
                    <sphereGeometry args={[0.16, 16, 16]} />
                    <meshBasicMaterial color="#79d2b0" />
                  </mesh>
                  <mesh position={[-0.45, -0.35, -0.15]}>
                    <sphereGeometry args={[0.13, 16, 16]} />
                    <meshBasicMaterial color="#c0b8f5" />
                  </mesh>
                </group>
              )}

              {idx === 4 && (
                /* 05 Flight Delay Prediction — Sweeping aerodynamic ribbon over tilted reference plane */
                <group>
                  <mesh rotation={[-Math.PI / 2.2, 0, 0]} position={[0, -0.35, 0]}>
                    <planeGeometry args={[2.1, 1.4]} />
                    <meshPhysicalMaterial
                      color="#90c2ff"
                      roughness={0.15}
                      transparent
                      opacity={0.25}
                      side={THREE.DoubleSide}
                      depthWrite={false}
                    />
                  </mesh>
                  <mesh rotation={[0.25, 0.4, -0.3]}>
                    <torusKnotGeometry args={[0.68, 0.095, 72, 12, 2, 3]} />
                    <meshStandardMaterial
                      color="#e8f1ff"
                      emissive="#3b82e8"
                      emissiveIntensity={lit ? 0.52 : 0.22}
                      roughness={0.2}
                      metalness={0.68}
                    />
                  </mesh>
                </group>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}
