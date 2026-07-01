'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';

/**
 * Ground plane for the shipping yard.
 * Asphalt-like surface with subtle grid.
 */
export function Ground() {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* Main ground */}
      <mesh
        ref={meshRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#1a1c20" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Grid overlay */}
      <gridHelper
        args={[200, 40, '#2a2d35', '#222530']}
        position={[0, 0.01, 0]}
      />
    </group>
  );
}
