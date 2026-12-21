"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LAB_DOMAINS, type LabDomainId } from "@/data/portfolio";
import { CONSTELLATION_POSITIONS } from "@/components/world/sceneConfig";

interface ExploreConstellationProps {
  activeDomainId: LabDomainId;
  onSelectDomain: (id: LabDomainId) => void;
}

const EDGES: [LabDomainId, LabDomainId][] = [
  ["ai-llms", "data-engineering"],
  ["ai-llms", "machine-learning"],
  ["data-engineering", "cloud-mlops"],
  ["machine-learning", "cloud-mlops"],
  ["ai-llms", "cloud-mlops"],
  ["data-engineering", "machine-learning"],
];

export function ExploreConstellation({
  activeDomainId,
  onSelectDomain,
}: ExploreConstellationProps) {
  const [hoveredId, setHoveredId] = useState<LabDomainId | null>(null);
  const clusterRefs = useRef<Record<string, THREE.Group | null>>({});
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const lineGeometries = useMemo(() => {
    return EDGES.map(([a, b]) => {
      const pa = new THREE.Vector3(...CONSTELLATION_POSITIONS[a]);
      const pb = new THREE.Vector3(...CONSTELLATION_POSITIONS[b]);
      return {
        a,
        b,
        pa,
        pb,
        geo: new THREE.BufferGeometry().setFromPoints([pa, pb]),
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      lineGeometries.forEach((l) => l.geo.dispose());
    };
  }, [lineGeometries]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    LAB_DOMAINS.forEach((d, idx) => {
      const grp = clusterRefs.current[d.id];
      if (!grp) return;
      grp.rotation.y += dt * (d.id === activeDomainId ? 0.36 : 0.16);
      grp.position.y =
        CONSTELLATION_POSITIONS[d.id][1] + Math.sin(t * 0.8 + idx * 1.2) * 0.12;
      const targetScale = d.id === activeDomainId ? 1.22 : hoveredId === d.id ? 1.1 : 0.94;
      grp.scale.setScalar(
        THREE.MathUtils.lerp(grp.scale.x, targetScale, 1 - Math.exp(-dt * 5))
      );
    });

    // Traveling light pulses along synaptic spline edges
    lineGeometries.forEach((edge, idx) => {
      const mesh = pulseRefs.current[idx];
      if (!mesh) return;
      const u = (t * 0.22 + idx * 0.19) % 1;
      mesh.position.lerpVectors(edge.pa, edge.pb, u);
    });
  });

  return (
    <group>
      {/* Central quiet nexus core anchoring the four domains */}
      <mesh position={[0, 2.25, -60.6]}>
        <sphereGeometry args={[0.26, 24, 24]} />
        <meshBasicMaterial color="#e8f3ff" />
      </mesh>
      <mesh position={[0, 2.25, -60.6]}>
        <torusGeometry args={[1.15, 0.015, 12, 64]} />
        <meshBasicMaterial color="#8bc0ff" transparent opacity={0.38} />
      </mesh>

      {/* Connecting constellation filaments + traveling impulse nodes */}
      {lineGeometries.map((edge, idx) => {
        const isConnected =
          edge.a === activeDomainId || edge.b === activeDomainId;
        return (
          <group key={`${edge.a}-${edge.b}`}>
            <lineSegments geometry={edge.geo}>
              <lineBasicMaterial
                color={isConnected ? "#b8d9ff" : "#5e83b8"}
                transparent
                opacity={isConnected ? 0.78 : 0.22}
              />
            </lineSegments>
            <mesh
              ref={(el) => {
                pulseRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[isConnected ? 0.065 : 0.04, 12, 12]} />
              <meshBasicMaterial
                color={isConnected ? "#ffffff" : "#8bc0ff"}
                transparent
                opacity={isConnected ? 0.95 : 0.45}
              />
            </mesh>
          </group>
        );
      })}

      {/* Four interactive sculpted domain clusters */}
      {LAB_DOMAINS.map((domain) => {
        const pos = CONSTELLATION_POSITIONS[domain.id];
        const isActive = domain.id === activeDomainId;
        const isHovered = domain.id === hoveredId;

        return (
          <group
            key={domain.id}
            ref={(el) => {
              clusterRefs.current[domain.id] = el;
            }}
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
            {/* Outer delicate halo ring */}
            <mesh rotation={[1.2, 0.4, 0]}>
              <torusGeometry args={[1.08, 0.018, 12, 64]} />
              <meshBasicMaterial
                color={isActive ? "#c7e0ff" : "#6c99d6"}
                transparent
                opacity={isActive ? 0.85 : isHovered ? 0.55 : 0.25}
              />
            </mesh>

            {/* Bespoke geometry per domain */}
            {domain.id === "ai-llms" && (
              <>
                <mesh castShadow>
                  <octahedronGeometry args={[0.68, 0]} />
                  <meshPhysicalMaterial
                    color="#7ab4ff"
                    emissive="#1e4fa0"
                    emissiveIntensity={isActive ? 0.65 : 0.25}
                    roughness={0.08}
                    metalness={0.22}
                    clearcoat={1}
                    transparent
                    opacity={0.78}
                  />
                </mesh>
                <mesh rotation={[0.5, 0.5, 0]}>
                  <torusGeometry args={[0.82, 0.025, 10, 48]} />
                  <meshStandardMaterial color="#e8f1ff" metalness={0.8} roughness={0.2} />
                </mesh>
              </>
            )}

            {domain.id === "data-engineering" && (
              <group>
                {[-0.28, 0, 0.28].map((y, sIdx) => (
                  <mesh key={sIdx} position={[0, y, 0]} castShadow>
                    <boxGeometry args={[0.92 - sIdx * 0.1, 0.12, 0.92 - sIdx * 0.1]} />
                    <meshStandardMaterial
                      color={sIdx === 2 ? "#e4efff" : sIdx === 1 ? "#8bc0ff" : "#255099"}
                      emissive="#1d4485"
                      emissiveIntensity={isActive ? 0.35 : 0.12}
                      roughness={0.22}
                      metalness={0.62}
                    />
                  </mesh>
                ))}
              </group>
            )}

            {domain.id === "machine-learning" && (
              <mesh castShadow>
                <icosahedronGeometry args={[0.64, 1]} />
                <meshPhysicalMaterial
                  color="#c2baf5"
                  emissive="#4a3f9c"
                  emissiveIntensity={isActive ? 0.55 : 0.2}
                  roughness={0.14}
                  metalness={0.28}
                  wireframe={false}
                  transparent
                  opacity={0.82}
                  clearcoat={1}
                />
              </mesh>
            )}

            {domain.id === "cloud-mlops" && (
              <group>
                <mesh castShadow>
                  <boxGeometry args={[0.74, 0.74, 0.74]} />
                  <meshStandardMaterial
                    color="#eef3fa"
                    roughness={0.24}
                    metalness={0.76}
                    emissive="#254c8a"
                    emissiveIntensity={isActive ? 0.3 : 0.1}
                  />
                </mesh>
                <mesh>
                  <boxGeometry args={[0.96, 0.96, 0.96]} />
                  <meshBasicMaterial
                    color="#8bc0ff"
                    wireframe
                    transparent
                    opacity={isActive ? 0.65 : 0.3}
                  />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
