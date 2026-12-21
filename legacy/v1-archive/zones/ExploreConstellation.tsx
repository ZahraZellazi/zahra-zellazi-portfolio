"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LAB_DOMAINS, type LabDomainId } from "@/data/portfolio";
import { LAB_TABLE_POSITIONS } from "@/components/world/sceneConfig";

interface ExploreConstellationProps {
  activeDomainId: LabDomainId;
  onSelectDomain: (id: LabDomainId) => void;
  reducedMotion?: boolean;
}

/**
 * 03 — THE ENGINEERING LAB
 * Four symmetrical architectural research tables representing real engineering
 * systems (LLM retrieval pipeline, Medallion lakehouse, ML evaluation curves,
 * Cloud/MLOps server racks) — zero arbitrary floating spheres.
 */
export function ExploreConstellation({
  activeDomainId,
  onSelectDomain,
  reducedMotion = false,
}: ExploreConstellationProps) {
  const [hoveredId, setHoveredId] = useState<LabDomainId | null>(null);
  const packetRef = useRef<THREE.Mesh>(null);
  const dataFlowRef = useRef<THREE.Mesh>(null);
  const mlBarsRef = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    // Animated signal packet traversing the AI Retrieval Pipeline table
    if (packetRef.current) {
      const u = (t * 0.35) % 1;
      packetRef.current.position.x = -1.25 + u * 2.5;
    }

    // Animated ingestion pulse traversing the Data Engineering Lakehouse table
    if (dataFlowRef.current) {
      const u = (t * 0.28) % 1;
      dataFlowRef.current.position.y = 1.05 + u * 1.1;
    }

    // Subtle breathing calibration across ML evaluation bars
    mlBarsRef.current.forEach((bar, idx) => {
      if (!bar) return;
      const baseScale = 0.7 + ((idx * 0.37) % 1) * 1.15;
      bar.scale.y = baseScale + Math.sin(t * 1.1 + idx * 0.8) * 0.08;
    });
  });

  return (
    <group>
      {/* Floor connecting architectural bus cross linking all 4 research tables */}
      <mesh position={[0, 0.015, -80]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8.8, 0.08]} />
        <meshBasicMaterial color="#6ca8f0" transparent opacity={0.45} />
      </mesh>
      <mesh position={[-4.4, 0.015, -80]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 8.2]} />
        <meshBasicMaterial color="#6ca8f0" transparent opacity={0.35} />
      </mesh>
      <mesh position={[4.4, 0.015, -80]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 8.2]} />
        <meshBasicMaterial color="#6ca8f0" transparent opacity={0.35} />
      </mesh>

      {LAB_DOMAINS.map((domain) => {
        const pos = LAB_TABLE_POSITIONS[domain.id];
        const isActive = domain.id === activeDomainId;
        const isHovered = domain.id === hoveredId;
        const highlight = isActive || isHovered;

        return (
          <group
            key={domain.id}
            position={pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectDomain(domain.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(domain.id);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = "auto";
            }}
          >
            {/* Architectural research table */}
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.6, 0.9, 2.4]} />
              <meshStandardMaterial
                color={highlight ? "#2a3e5c" : "#18263b"}
                roughness={0.45}
                metalness={0.28}
              />
            </mesh>
            {/* Honed brushed-silver tabletop */}
            <mesh position={[0, 0.92, 0]} receiveShadow>
              <boxGeometry args={[3.7, 0.06, 2.5]} />
              <meshStandardMaterial
                color={highlight ? "#dbe9fa" : "#a9b9ce"}
                roughness={0.26}
                metalness={0.58}
              />
            </mesh>
            {/* Active floor halo strip */}
            {isActive && (
              <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[2.35, 2.45, 48]} />
                <meshBasicMaterial color="#8fc4ff" />
              </mesh>
            )}

            {/* 1. AI ENGINEERING & LLMs — Schema-bound Retrieval & Reasoning Pipeline */}
            {domain.id === "ai-llms" && (
              <group position={[0, 0.95, 0]}>
                {/* Linear guide rail */}
                <mesh position={[0, 0.45, 0]}>
                  <boxGeometry args={[2.9, 0.05, 0.14]} />
                  <meshStandardMaterial color="#89b7ee" metalness={0.82} roughness={0.22} />
                </mesh>
                {/* Stage 1: Input document stack */}
                <mesh position={[-1.15, 0.55, 0]} castShadow>
                  <boxGeometry args={[0.42, 0.95, 0.85]} />
                  <meshStandardMaterial color="#e6edf5" roughness={0.42} />
                </mesh>
                {/* Stage 2: Translucent Schema Frame */}
                <mesh position={[-0.35, 0.7, 0]}>
                  <boxGeometry args={[0.12, 1.25, 1.15]} />
                  <meshPhysicalMaterial
                    color="#a8d1ff"
                    transparent
                    opacity={0.42}
                    roughness={0.08}
                    clearcoat={1}
                  />
                </mesh>
                {/* Stage 3: Dense Retrieval Rack */}
                {[-0.3, 0, 0.3].map((zOff, rIdx) => (
                  <mesh key={rIdx} position={[0.42, 0.58, zOff]} castShadow>
                    <boxGeometry args={[0.38, 0.98, 0.16]} />
                    <meshStandardMaterial color="#4e8bd4" roughness={0.28} metalness={0.62} />
                  </mesh>
                ))}
                {/* Stage 4: Grounded Output Monolith */}
                <mesh position={[1.18, 0.65, 0]} castShadow>
                  <boxGeometry args={[0.42, 1.15, 0.82]} />
                  <meshStandardMaterial
                    color="#f2f6fb"
                    emissive={highlight ? "#5fa2f0" : "#000000"}
                    emissiveIntensity={highlight ? 0.3 : 0}
                    roughness={0.28}
                  />
                </mesh>
                {/* Traveling context packet */}
                <mesh ref={packetRef} position={[0, 0.45, 0]}>
                  <boxGeometry args={[0.18, 0.18, 0.18]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
            )}

            {/* 2. DATA ENGINEERING — Physical Bronze / Silver / Gold Lakehouse Model */}
            {domain.id === "data-engineering" && (
              <group position={[0, 0, 0]}>
                {[
                  { y: 1.12, w: 2.35, d: 1.55, col: "#25426b" },
                  { y: 1.56, w: 1.9, d: 1.25, col: "#5b96de" },
                  { y: 2.0, w: 1.45, d: 0.95, col: "#e9f1fb" },
                ].map((slab, sIdx) => (
                  <mesh key={sIdx} position={[0, slab.y, 0]} castShadow>
                    <boxGeometry args={[slab.w, 0.22, slab.d]} />
                    <meshStandardMaterial
                      color={slab.col}
                      roughness={0.28}
                      metalness={sIdx === 0 ? 0.42 : 0.62}
                    />
                  </mesh>
                ))}
                {/* Relational & document inflow conduits */}
                <mesh position={[-1.35, 1.32, 0]} castShadow>
                  <cylinderGeometry args={[0.16, 0.16, 0.72, 20]} />
                  <meshStandardMaterial color="#c8dcf5" metalness={0.7} roughness={0.24} />
                </mesh>
                <mesh position={[1.35, 1.32, 0]} castShadow>
                  <boxGeometry args={[0.32, 0.72, 0.32]} />
                  <meshStandardMaterial color="#b5b0ea" metalness={0.62} roughness={0.26} />
                </mesh>
                {/* Animated vertical medallion flow ring */}
                <mesh ref={dataFlowRef} position={[0, 1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[1.28, 1.34, 4]} />
                  <meshBasicMaterial color="#cde6ff" side={THREE.DoubleSide} />
                </mesh>
              </group>
            )}

            {/* 3. MACHINE LEARNING — Evaluation Matrix & Response Surface Bars */}
            {domain.id === "machine-learning" && (
              <group position={[0, 0.95, 0]}>
                {[0, 1, 2, 3, 4].map((col) =>
                  [0, 1, 2].map((row) => {
                    const idx = col * 3 + row;
                    const x = -1.1 + col * 0.55;
                    const z = -0.52 + row * 0.52;
                    return (
                      <mesh
                        key={idx}
                        ref={(el) => {
                          mlBarsRef.current[idx] = el;
                        }}
                        position={[x, 0.42, z]}
                        castShadow
                      >
                        <boxGeometry args={[0.28, 0.78, 0.28]} />
                        <meshStandardMaterial
                          color={
                            col >= 3 ? "#91c3fa" : row === 1 ? "#b6b0ee" : "#dfe8f4"
                          }
                          roughness={0.32}
                          metalness={0.38}
                        />
                      </mesh>
                    );
                  })
                )}
              </group>
            )}

            {/* 4. CLOUD & MLOps — Modular Infrastructure Server Blades & Bus Rails */}
            {domain.id === "cloud-mlops" && (
              <group position={[0, 0.95, 0]}>
                {[-0.96, -0.48, 0, 0.48, 0.96].map((x, idx) => (
                  <group key={idx} position={[x, 0.78, 0]}>
                    <mesh castShadow>
                      <boxGeometry args={[0.28, 1.48, 1.35]} />
                      <meshStandardMaterial
                        color={idx % 2 === 0 ? "#e6edf6" : "#cfdbe9"}
                        roughness={0.28}
                        metalness={0.72}
                      />
                    </mesh>
                    {/* Subtle status LED bar */}
                    <mesh position={[0, 0.52, 0.69]}>
                      <boxGeometry args={[0.16, 0.04, 0.02]} />
                      <meshBasicMaterial
                        color={highlight ? "#79d2b0" : "#6baef5"}
                      />
                    </mesh>
                  </group>
                ))}
                {/* Horizontal orchestration rail */}
                <mesh position={[0, 1.62, -0.45]}>
                  <boxGeometry args={[2.5, 0.06, 0.14]} />
                  <meshStandardMaterial color="#8bbdf5" metalness={0.85} roughness={0.2} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
