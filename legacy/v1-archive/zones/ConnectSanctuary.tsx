"use client";

import React from "react";

/**
 * 05 — BEYOND THE INTERFACE (Final Sanctuary)
 * Luminous sunlit alabaster colonnade opening to a monumental serene horizon portal,
 * visually bookending the Entrance foyer with quiet architectural grace.
 */
export function ConnectSanctuary() {
  return (
    <group position={[0, 0, -155]}>
      {/* Monumental sunlit portal frame mirroring Entrance */}
      <mesh position={[-5.4, 3.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 7.7, 1.8]} />
        <meshStandardMaterial color="#f4f6fa" roughness={0.58} metalness={0.05} />
      </mesh>
      <mesh position={[5.4, 3.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 7.7, 1.8]} />
        <meshStandardMaterial color="#f4f6fa" roughness={0.58} metalness={0.05} />
      </mesh>
      <mesh position={[0, 7.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[13.2, 1.45, 2.2]} />
        <meshStandardMaterial color="#eef1f6" roughness={0.55} metalness={0.06} />
      </mesh>

      {/* Open luminous horizon back wall aperture */}
      <mesh position={[0, 3.3, -1.8]}>
        <planeGeometry args={[8.8, 6.6]} />
        <meshBasicMaterial color="#f4f8ff" />
      </mesh>

      {/* Subtle brushed-silver perimeter inlay */}
      <mesh position={[0, 6.45, 0.92]}>
        <boxGeometry args={[8.6, 0.06, 0.06]} />
        <meshStandardMaterial color="#9fc2eb" metalness={0.82} roughness={0.22} />
      </mesh>

      {/* Shallow reflecting basin anchoring the calm sanctuary */}
      <mesh position={[0, 0.02, 5.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11.4, 7.4]} />
        <meshStandardMaterial color="#cad9eb" roughness={0.14} metalness={0.65} />
      </mesh>
    </group>
  );
}
