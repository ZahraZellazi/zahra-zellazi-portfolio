"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PAVILION_POSITIONS } from "@/components/world/sceneConfig";

interface BuildPavilionsProps {
  activeProjectId: string | null;
  onOpenProject: (id: string) => void;
  reducedMotion?: boolean;
}

/**
 * 04 — SELECTED WORK (Exhibition Gallery)
 * Five architectural museum alcoves housing bespoke scale models representing
 * the real engineering problem and architecture of each case study.
 */
export function BuildPavilions({
  activeProjectId,
  onOpenProject,
  reducedMotion = false,
}: BuildPavilionsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const pulseBeamRef = useRef<THREE.Mesh>(null);
  const tagMarkerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (pulseBeamRef.current) {
      const mat = pulseBeamRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.65 + Math.sin(t * 1.4) * 0.25;
    }

    if (tagMarkerRef.current) {
      tagMarkerRef.current.position.x = -0.75 + ((t * 0.35) % 1) * 1.5;
    }
  });

  return (
    <group>
      {PAVILION_POSITIONS.map((item, idx) => {
        const isActive = activeProjectId === item.id;
        const isHovered = hoveredId === item.id;
        const highlight = isActive || isHovered;
        const side = item.pos[0] < 0 ? -1 : 1;

        return (
          <group
            key={item.id}
            position={item.pos}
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
            {/* Gallery alcove backdrop wall & overhead linear light bar */}
            <mesh position={[side * 2.2, 3.0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.38, 6.0, 5.6]} />
              <meshStandardMaterial
                color={highlight ? "#2b4264" : "#1c2b43"}
                roughness={0.65}
                metalness={0.14}
              />
            </mesh>
            <mesh position={[side * 1.9, 5.85, 0]}>
              <boxGeometry args={[0.12, 0.08, 4.6]} />
              <meshBasicMaterial color={highlight ? "#e3f0ff" : "#89bef5"} />
            </mesh>

            {/* Gallery museum exhibition plinth */}
            <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.2, 1.04, 2.8]} />
              <meshStandardMaterial
                color={highlight ? "#ecf2fa" : "#d0dae7"}
                roughness={0.34}
                metalness={0.18}
              />
            </mesh>
            <mesh position={[0, 1.06, 0]}>
              <boxGeometry args={[3.26, 0.04, 2.86]} />
              <meshStandardMaterial
                color={highlight ? "#a5cfff" : "#8fa4be"}
                emissive={highlight ? "#3b82e0" : "#000000"}
                emissiveIntensity={highlight ? 0.65 : 0}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>

            {/* Exhibit 01 — AI Sourcing Hub Copilot / CV Matcher */}
            {idx === 0 && (
              <group position={[0, 1.1, 0]}>
                {/* Dual aligned optical glass extraction planes */}
                <mesh position={[-0.75, 1.25, 0]} castShadow>
                  <boxGeometry args={[0.1, 2.15, 1.65]} />
                  <meshPhysicalMaterial
                    color="#dceaff"
                    roughness={0.08}
                    transparent
                    opacity={0.44}
                    clearcoat={1}
                  />
                </mesh>
                <mesh position={[0.0, 1.25, 0]}>
                  <boxGeometry args={[0.16, 2.3, 1.8]} />
                  <meshStandardMaterial color="#274775" roughness={0.28} metalness={0.58} />
                </mesh>
                <mesh position={[0.75, 1.25, 0]} castShadow>
                  <boxGeometry args={[0.1, 2.15, 1.65]} />
                  <meshPhysicalMaterial
                    color="#c7c0f4"
                    roughness={0.08}
                    transparent
                    opacity={0.44}
                    clearcoat={1}
                  />
                </mesh>
                {/* Calibrated deterministic alignment beam */}
                <mesh ref={pulseBeamRef} position={[0, 1.25, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.06, 0.06, 2.35, 16]} />
                  <meshBasicMaterial color="#e8f4ff" transparent opacity={0.85} />
                </mesh>
              </group>
            )}

            {/* Exhibit 02 — Unified Data Lakehouse */}
            {idx === 1 && (
              <group position={[0, 1.1, 0]}>
                {/* Stepped Bronze / Silver / Gold monumental architectural terraces */}
                {[
                  { y: 0.35, w: 2.55, d: 2.05, col: "#243e66" },
                  { y: 0.92, w: 2.0, d: 1.6, col: "#5e9ae0" },
                  { y: 1.49, w: 1.45, d: 1.15, col: "#eef4fb" },
                ].map((slab, sIdx) => (
                  <mesh key={sIdx} position={[0, slab.y, 0]} castShadow>
                    <boxGeometry args={[slab.w, 0.32, slab.d]} />
                    <meshStandardMaterial
                      color={slab.col}
                      roughness={0.26}
                      metalness={sIdx === 0 ? 0.38 : 0.62}
                    />
                  </mesh>
                ))}
                {/* MySQL & MongoDB inflow columns */}
                <mesh position={[-1.08, 0.72, 0.78]}>
                  <cylinderGeometry args={[0.18, 0.18, 1.1, 20]} />
                  <meshStandardMaterial color="#b9d5f5" metalness={0.68} roughness={0.22} />
                </mesh>
                <mesh position={[1.08, 0.72, -0.72]}>
                  <boxGeometry args={[0.36, 1.1, 0.36]} />
                  <meshStandardMaterial color="#bab4ea" metalness={0.62} roughness={0.24} />
                </mesh>
              </group>
            )}

            {/* Exhibit 03 — AI Recruitment Platform */}
            {idx === 2 && (
              <group position={[0, 1.1, 0]}>
                {/* Standing OCR document folios */}
                {[-0.95, -0.62, -0.29].map((x, sIdx) => (
                  <mesh key={sIdx} position={[x, 1.05, 0]} castShadow>
                    <boxGeometry args={[0.08, 1.78, 1.25]} />
                    <meshPhysicalMaterial
                      color="#e3eefc"
                      roughness={0.1}
                      transparent
                      opacity={0.5}
                      clearcoat={1}
                    />
                  </mesh>
                ))}
                {/* FAISS dense vector rack */}
                <mesh position={[0.28, 1.05, 0]} castShadow>
                  <boxGeometry args={[0.42, 1.9, 1.38]} />
                  <meshStandardMaterial color="#4a82c9" roughness={0.28} metalness={0.6} />
                </mesh>
                {/* Grounded Llama 3 RAG output monolith */}
                <mesh position={[0.98, 1.15, 0]} castShadow>
                  <boxGeometry args={[0.52, 2.05, 1.15]} />
                  <meshStandardMaterial color="#f2f6fc" roughness={0.32} metalness={0.18} />
                </mesh>
              </group>
            )}

            {/* Exhibit 04 — TacTicSense */}
            {idx === 3 && (
              <group position={[0, 1.1, 0]}>
                {/* Architectural video frame gate */}
                <mesh position={[-0.95, 1.15, 0]} castShadow>
                  <boxGeometry args={[0.18, 2.1, 1.8]} />
                  <meshStandardMaterial color="#e8eff8" roughness={0.35} />
                </mesh>
                <mesh position={[0.95, 1.15, 0]} castShadow>
                  <boxGeometry args={[0.18, 2.1, 1.8]} />
                  <meshStandardMaterial color="#e8eff8" roughness={0.35} />
                </mesh>
                <mesh position={[0, 2.12, 0]}>
                  <boxGeometry args={[2.1, 0.18, 1.8]} />
                  <meshStandardMaterial color="#dce6f2" roughness={0.35} />
                </mesh>
                {/* Tactical pitch datum plate & timeline marker bars */}
                <mesh position={[0, 0.16, 0]}>
                  <boxGeometry args={[1.9, 0.08, 1.65]} />
                  <meshStandardMaterial color="#274166" roughness={0.4} metalness={0.3} />
                </mesh>
                <mesh ref={tagMarkerRef} position={[0, 0.45, 0]}>
                  <boxGeometry args={[0.08, 0.52, 1.4]} />
                  <meshBasicMaterial color="#79d2b0" />
                </mesh>
              </group>
            )}

            {/* Exhibit 05 — Flight Delay Prediction */}
            {idx === 4 && (
              <group position={[0, 1.1, 0]}>
                {/* Stepped runway datum base */}
                <mesh position={[0, 0.14, 0]}>
                  <boxGeometry args={[2.6, 0.16, 1.75]} />
                  <meshStandardMaterial color="#273e5e" roughness={0.42} metalness={0.32} />
                </mesh>
                {/* Dual classification & regression sculptural arches */}
                <mesh position={[0, 0.25, -0.32]} castShadow>
                  <torusGeometry args={[0.95, 0.075, 14, 56, Math.PI]} />
                  <meshStandardMaterial color="#e8f1fb" roughness={0.28} metalness={0.42} />
                </mesh>
                <mesh position={[0, 0.25, 0.34]} castShadow>
                  <torusGeometry args={[1.18, 0.065, 14, 56, Math.PI]} />
                  <meshStandardMaterial color="#7cb5f2" roughness={0.24} metalness={0.62} />
                </mesh>
                {/* Classification threshold beam */}
                <mesh position={[0, 1.18, 0]}>
                  <boxGeometry args={[2.4, 0.035, 0.035]} />
                  <meshBasicMaterial color="#c0b8f5" />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
