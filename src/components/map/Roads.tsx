'use client';

import React from 'react';

/**
 * Road network within the shipping yard.
 * Creates main roads and connecting paths.
 */
export function Roads() {
  const roadColor = '#2a2d35';
  const lineColor = '#3d4150';
  const roadHeight = 0.02;

  return (
    <group>
      {/* Main horizontal road */}
      <mesh position={[0, roadHeight, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 8]} />
        <meshStandardMaterial color={roadColor} roughness={0.8} />
      </mesh>

      {/* Center line — main road */}
      <mesh position={[0, roadHeight + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[115, 0.15]} />
        <meshStandardMaterial color={lineColor} emissive={lineColor} emissiveIntensity={0.3} />
      </mesh>

      {/* Vertical road — left */}
      <mesh position={[-30, roadHeight, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} receiveShadow>
        <planeGeometry args={[80, 6]} />
        <meshStandardMaterial color={roadColor} roughness={0.8} />
      </mesh>

      {/* Center line — left vertical */}
      <mesh position={[-30, roadHeight + 0.01, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[75, 0.12]} />
        <meshStandardMaterial color={lineColor} emissive={lineColor} emissiveIntensity={0.3} />
      </mesh>

      {/* Vertical road — right */}
      <mesh position={[30, roadHeight, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} receiveShadow>
        <planeGeometry args={[80, 6]} />
        <meshStandardMaterial color={roadColor} roughness={0.8} />
      </mesh>

      {/* Center line — right vertical */}
      <mesh position={[30, roadHeight + 0.01, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[75, 0.12]} />
        <meshStandardMaterial color={lineColor} emissive={lineColor} emissiveIntensity={0.3} />
      </mesh>

      {/* Dashed edge markers — main road */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={`dash-top-${i}`}
          position={[-50 + i * 5.5, roadHeight + 0.01, -3.5]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[2.5, 0.1]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.4} />
        </mesh>
      ))}

      {Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={`dash-bottom-${i}`}
          position={[-50 + i * 5.5, roadHeight + 0.01, 3.5]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[2.5, 0.1]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}
