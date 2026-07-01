'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useUiStore, useCameraStore } from '@/store';
import { vehicleService } from '@/services/vehicleService';
import { Vehicle } from '@/types';

interface AnimatedVehicleProps {
  vehicle: Vehicle;
  isFilteredOut?: boolean;
}

// Define a looped path around the RoRo area (coordinates local to RoRoArea group)
// Path starts near slot R1-01, goes down the aisle, turns around, and comes back.
const PATH = [
  new THREE.Vector3(-2, 0, -2),
  new THREE.Vector3(16, 0, -2),
  new THREE.Vector3(16, 0, 12),
  new THREE.Vector3(-2, 0, 12),
];

export function AnimatedVehicle({ vehicle, isFilteredOut }: AnimatedVehicleProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const selectVehicle = useUiStore((s) => s.selectVehicle);
  const selectedVehicle = useUiStore((s) => s.selectedVehicle);
  
  const isSelected = selectedVehicle?.id === vehicle.id;
  const color = vehicleService.getStatusColor(vehicle.status);
  const { flyTo } = useCameraStore();
  const worldPos = useRef(new THREE.Vector3());

  // Animation state
  const progress = useRef(0); // Start at random point along path
  useEffect(() => {
    progress.current = Math.random();
  }, []);
  const speed = 0.0015; // Animation speed

  useFrame(() => {
    if (groupRef.current) {
      // Advance progress
      progress.current += speed;
      if (progress.current >= 1) progress.current = 0;

      // Calculate position on path
      const totalSegments = PATH.length;
      const scaledProgress = progress.current * totalSegments;
      const segmentIndex = Math.floor(scaledProgress);
      const segmentProgress = scaledProgress - segmentIndex;

      const p1 = PATH[segmentIndex];
      const p2 = PATH[(segmentIndex + 1) % totalSegments];

      // Interpolate position
      groupRef.current.position.lerpVectors(p1, p2, segmentProgress);

      // Calculate direction and update rotation
      const direction = new THREE.Vector3().subVectors(p2, p1).normalize();
      const targetRotation = Math.atan2(direction.x, direction.z);
      
      // Smoothly interpolate rotation (handling the -PI/PI wrap-around)
      let currentRotation = groupRef.current.rotation.y;
      const diff = targetRotation - currentRotation;
      
      // Ensure we rotate the shortest way around
      if (diff > Math.PI) currentRotation += Math.PI * 2;
      else if (diff < -Math.PI) currentRotation -= Math.PI * 2;
      
      groupRef.current.rotation.y = THREE.MathUtils.lerp(currentRotation, targetRotation, 0.1);
    }

    if (meshRef.current) {
      meshRef.current.scale.y = THREE.MathUtils.lerp(
        meshRef.current.scale.y,
        hovered || isSelected ? 1.1 : 1,
        0.15
      );
    }

    if (materialRef.current) {
      materialRef.current.emissiveIntensity = hovered || isSelected ? 0.6 : 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Vehicle body */}
      <mesh
        ref={meshRef}
        position={[0, 0.5, 0]}
        castShadow
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
        onClick={(e) => {
          e.stopPropagation();
          selectVehicle(vehicle);
          meshRef.current?.getWorldPosition(worldPos.current);
          flyTo(
            [worldPos.current.x + 8, worldPos.current.y + 10, worldPos.current.z + 12],
            [worldPos.current.x, worldPos.current.y, worldPos.current.z]
          );
        }}
      >
        <boxGeometry args={[1.8, 0.8, 3.5]} />
        <meshStandardMaterial
          ref={materialRef}
          color={color}
          roughness={0.4}
          metalness={0.6}
          emissive={color}
          transparent={isFilteredOut}
          opacity={isFilteredOut ? 0.15 : 1}
        />
      </mesh>

      {/* Vehicle roof / cabin */}
      <mesh position={[0, 1.0, -0.3]} castShadow>
        <boxGeometry args={[1.6, 0.5, 1.8]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.7}
          transparent
          opacity={0.85}
        />
      </mesh>
      
      {/* Headlights (only visible if not filtered out) */}
      {!isFilteredOut && (
        <group position={[0, 0.5, 1.76]}>
          <pointLight color="#fbbf24" intensity={2} distance={5} position={[-0.6, 0, 0]} />
          <pointLight color="#fbbf24" intensity={2} distance={5} position={[0.6, 0, 0]} />
          <mesh position={[-0.6, 0, 0]}>
            <circleGeometry args={[0.2, 8]} />
            <meshBasicMaterial color="#fef3c7" />
          </mesh>
          <mesh position={[0.6, 0, 0]}>
            <circleGeometry args={[0.2, 8]} />
            <meshBasicMaterial color="#fef3c7" />
          </mesh>
        </group>
      )}
    </group>
  );
}
